document.documentElement.classList.add('js');
// Header đổi nền khi cuộn + menu mobile + hiệu ứng hiện dần khi cuộn
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger) hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.04, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
// Dự phòng: nếu IntersectionObserver không chạy, vẫn hiện nội dung sau 2,5 giây
setTimeout(() => document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible')), 2500);

// Chuỗi chi nhánh: nhân đôi thẻ để lướt vòng, tự lướt phải 3s, nút trái/phải
const branchGrid = document.getElementById('branchGrid');
if (branchGrid) {
  branchGrid.innerHTML += branchGrid.innerHTML;
  branchGrid.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  const step = () => branchGrid.querySelector(':scope > *').offsetWidth + 22;
  const half = () => branchGrid.scrollWidth / 2;
  function slideBranch(dir) {
    branchGrid.scrollBy({ left: dir * step(), behavior: 'smooth' });
    setTimeout(() => {
      if (branchGrid.scrollLeft >= half()) branchGrid.scrollLeft -= half();
      if (branchGrid.scrollLeft < 0) branchGrid.scrollLeft += half();
    }, 650);
  }
  let branchTimer = setInterval(() => slideBranch(1), 3000);
  const restart = () => { clearInterval(branchTimer); branchTimer = setInterval(() => slideBranch(1), 3000); };
  const prev = document.getElementById('branchPrev');
  const next = document.getElementById('branchNext');
  if (prev) prev.addEventListener('click', () => { slideBranch(-1); restart(); });
  if (next) next.addEventListener('click', () => { slideBranch(1); restart(); });
  ['pointerdown','touchstart','mouseenter'].forEach(ev => branchGrid.addEventListener(ev, () => clearInterval(branchTimer), { passive: true }));
  branchGrid.addEventListener('mouseleave', restart);
}
