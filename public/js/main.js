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
