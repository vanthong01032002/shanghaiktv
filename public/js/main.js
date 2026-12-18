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

// Chi nhánh tự lướt qua phải mỗi 3 giây, hết vòng quay lại đầu
const branchGrid = document.querySelector('.branch-grid');
if (branchGrid) {
  let branchTimer = setInterval(slideBranch, 3000);
  function slideBranch() {
    const card = branchGrid.querySelector(':scope > *');
    if (!card) return;
    const step = card.offsetWidth + 22;
    if (branchGrid.scrollLeft + branchGrid.clientWidth >= branchGrid.scrollWidth - 8) {
      branchGrid.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      branchGrid.scrollBy({ left: step, behavior: 'smooth' });
    }
  }
  ['pointerdown','touchstart','mouseenter'].forEach(ev => branchGrid.addEventListener(ev, () => clearInterval(branchTimer), { passive: true }));
  branchGrid.addEventListener('mouseleave', () => { clearInterval(branchTimer); branchTimer = setInterval(slideBranch, 3000); });
}
