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
  if (!video) return;
  video.play().catch(() => {});
});

// Google Dịch: Việt / Trung / Hàn / Nhật / Anh
window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement({ pageLanguage: 'vi', includedLanguages: 'vi,zh-CN,ko,ja,en', autoDisplay: false }, 'google_translate_element');
};
(function () {
  const btn = document.getElementById('langBtn');
  const menu = document.getElementById('langMenu');
  if (!btn || !menu) return;
  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.body.appendChild(script);
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const r = btn.getBoundingClientRect();
    menu.style.top = (r.bottom + 10) + 'px';
    menu.style.left = Math.max(10, r.right - 170) + 'px';
    menu.classList.toggle('open');
  });
  document.addEventListener('click', () => menu.classList.remove('open'));
  menu.querySelectorAll('button[data-lang]').forEach((item) => {
    item.addEventListener('click', () => {
      const lang = item.dataset.lang;
      menu.classList.remove('open');
      if (lang === 'vi') {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
        location.reload();
        return;
      }
      const combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
      } else {
        document.cookie = 'googtrans=/vi/' + lang + '; path=/';
        location.reload();
      }
    });
  });
})();

// Ẩn hẳn thanh Google Dịch
(function () {
  const hideBar = () => {
    document.querySelectorAll('.goog-te-banner-frame,.VIpgJd-ZVi9od-ORHb').forEach((el) => el.remove());
    document.body.style.top = '0px';
    document.documentElement.style.marginTop = '0px';
  };
  new MutationObserver(hideBar).observe(document.body, { childList: true });
  setInterval(hideBar, 800);
})();

(function(){var r=document.getElementById('qrRow');if(!r)return;
function step(d){var c=r.querySelector('.qr-card');var w=c?c.offsetWidth+14:220;
 if(d>0&&r.scrollLeft+r.clientWidth>=r.scrollWidth-10){r.scrollTo({left:0,behavior:'smooth'});}
 else if(d<0&&r.scrollLeft<=10){r.scrollTo({left:r.scrollWidth,behavior:'smooth'});}
 else r.scrollBy({left:d*w,behavior:'smooth'});}
var p=document.getElementById('qrPrev'),n=document.getElementById('qrNext');
if(p)p.addEventListener('click',function(){step(-1)});
if(n)n.addEventListener('click',function(){step(1)});})();

(function(){var r=document.querySelector('.room-thumbs');if(!r)return;var paused=false,timer;
function go(){if(paused||window.innerWidth>900)return;var c=r.querySelector('.room-thumb');var w=c?c.offsetWidth+14:200;
 if(r.scrollLeft+r.clientWidth>=r.scrollWidth-10)r.scrollTo({left:0,behavior:'smooth'});
 else r.scrollBy({left:w,behavior:'smooth'});}
timer=setInterval(go,3000);
['pointerdown','touchstart','mouseenter'].forEach(function(e){r.addEventListener(e,function(){paused=true},{passive:true})});
['pointerup','touchend','mouseleave'].forEach(function(e){r.addEventListener(e,function(){setTimeout(function(){paused=false},2500)},{passive:true})});})();

(function(){var r=document.querySelector('.news-list');if(!r)return;var paused=false;
setInterval(function(){if(paused||window.innerWidth>900)return;var c=r.querySelector('.news-item');var w=c?c.offsetWidth+16:300;
 if(r.scrollLeft+r.clientWidth>=r.scrollWidth-10)r.scrollTo({left:0,behavior:'smooth'});
 else r.scrollBy({left:w,behavior:'smooth'});},3000);
['pointerdown','touchstart'].forEach(function(e){r.addEventListener(e,function(){paused=true},{passive:true})});
['pointerup','touchend'].forEach(function(e){r.addEventListener(e,function(){setTimeout(function(){paused=false},2500)},{passive:true})});})();

(function(){var r=document.querySelector('.tiktok-row');if(!r)return;var paused=false;
setInterval(function(){if(paused||window.innerWidth>900)return;var c=r.children[0];var w=c?c.offsetWidth+22:320;
 if(r.scrollLeft+r.clientWidth>=r.scrollWidth-10)r.scrollTo({left:0,behavior:'smooth'});
 else r.scrollBy({left:w,behavior:'smooth'});},3500);
['pointerdown','touchstart','mouseenter'].forEach(function(e){r.addEventListener(e,function(){paused=true},{passive:true})});
['pointerup','touchend','mouseleave'].forEach(function(e){r.addEventListener(e,function(){setTimeout(function(){paused=false},2500)},{passive:true})});})();

(function(){var r=document.getElementById('qrRow');if(!r)return;var paused=false;
setInterval(function(){if(paused)return;var c=r.querySelector('.qr-card');var w=c?c.offsetWidth+14:180;
 if(r.scrollLeft+r.clientWidth>=r.scrollWidth-10)r.scrollTo({left:0,behavior:'smooth'});
 else r.scrollBy({left:w,behavior:'smooth'});},3000);
['pointerdown','touchstart','mouseenter'].forEach(function(e){r.addEventListener(e,function(){paused=true},{passive:true})});
['pointerup','touchend','mouseleave'].forEach(function(e){r.addEventListener(e,function(){setTimeout(function(){paused=false},2500)},{passive:true})});})();

(function(){var b=document.getElementById('contactFab'),p=document.getElementById('contactPopup'),x=document.getElementById('contactClose');
if(!b||!p)return;b.addEventListener('click',function(){p.classList.toggle('open')});
if(x)x.addEventListener('click',function(){p.classList.remove('open')});})();

(function(){var p=document.getElementById('promoPopup'),x=document.getElementById('promoClose');
if(!p)return;if(sessionStorage.getItem('promoClosed')){p.remove();return}function close(){sessionStorage.setItem('promoClosed','1');p.remove()}
if(x)x.addEventListener('click',close);
p.addEventListener('click',function(e){if(e.target===p)close()});})();
