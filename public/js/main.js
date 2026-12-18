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
  const originalCount = branchGrid.children.length;
  branchGrid.innerHTML += branchGrid.innerHTML;
  branchGrid.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  const step = () => branchGrid.children[0].offsetWidth + 22;
  // Chiều rộng đúng một vòng thẻ gốc (tính theo vị trí thẻ, không chia đôi scrollWidth)
  const loopWidth = () => branchGrid.children[originalCount].offsetLeft - branchGrid.children[0].offsetLeft;
  function slideBranch(dir) {
    // Đang ở đầu mà bấm trái: nhảy sang vòng thẻ nhân đôi rồi mới lướt trái,
    // nếu không trình duyệt kẹp scrollLeft ở 0 và nút trái không nhúc nhích.
    if (dir < 0 && branchGrid.scrollLeft <= 2) branchGrid.scrollLeft += loopWidth();
    branchGrid.scrollBy({ left: dir * step(), behavior: 'smooth' });
    setTimeout(() => {
      // Ngưỡng phải thấp hơn loopWidth: scrollLeft tối đa nhỏ hơn loopWidth
      // (vì 4 thẻ đang hiện trong khung) nên chờ >= loopWidth sẽ kẹt ở cuối.
      if (branchGrid.scrollLeft >= loopWidth() - step() / 2) branchGrid.scrollLeft -= loopWidth();
    }, 650);
  }
  let branchTimer = setInterval(() => slideBranch(1), 3000);
  const restart = () => { clearInterval(branchTimer); branchTimer = setInterval(() => slideBranch(1), 3000); };
  const prev = document.getElementById('branchPrev');
  const next = document.getElementById('branchNext');
  if (prev) prev.addEventListener('click', () => { slideBranch(-1); restart(); });
  if (next) next.addEventListener('click', () => { slideBranch(1); restart(); });
  ['pointerdown','touchstart','mouseenter'].forEach(ev => branchGrid.addEventListener(ev, () => clearInterval(branchTimer), { passive: true }));
  ['mouseleave','pointerup','touchend'].forEach(ev => branchGrid.addEventListener(ev, restart, { passive: true }));
}

// Video TikTok tự chạy tắt tiếng, bấm loa để bật tiếng
document.querySelectorAll('.tiktok-card').forEach((card) => {
  const video = card.querySelector('.tiktok-video');
  const btn = card.querySelector('.tiktok-sound');
  if (!video) return;
  video.play().catch(() => {});
  if (btn) btn.addEventListener('click', () => {
    video.muted = !video.muted;
    btn.textContent = video.muted ? '🔇' : '🔊';
    if (!video.muted) video.play().catch(() => {});
  });
});
