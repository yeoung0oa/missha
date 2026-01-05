// 슬라이드 (자동 넘김 & 바 애니메이션)
const slides = document.querySelectorAll('.slide');
const progress = document.querySelector('.slide-progress-active');
const slideBarWrap = document.querySelector('.slide-progress-bar-wrap');
let current = 0;
const slideCount = slides.length;

function updateSlideBar(idx) {
  // 바 너비와 위치 조절
  const barPercent = 100 / slideCount;
  progress.style.width = (barPercent+3) + '%'; // active때 살짝 더 굵게
  progress.style.marginLeft = (barPercent * idx) + '%';
}
function showSlide(idx) {
  slides.forEach((s,i)=>s.classList.toggle('active',i===idx));
  updateSlideBar(idx);
  current = idx;
}
function nextSlide() { showSlide((current+1) % slideCount); }
let slideInterval = setInterval(nextSlide, 2900);
// 바 클릭시 이동, 마우스 위치에 따라 인덱스 계산
slideBarWrap.addEventListener('click', function(e){
  const bar = this.querySelector('.slide-progress-bar');
  const rect = bar.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const i = Math.floor(x * slideCount);
  if (i >= 0 && i < slideCount) {
    showSlide(i);
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 2900);
  }
});
// 초기화
showSlide(0);

// 스크롤 메뉴 클릭 active
const menuLis = document.querySelectorAll('.scroll-menu li');
menuLis.forEach(li=>{
  li.addEventListener('click',()=>{
    menuLis.forEach(m=>m.classList.remove('active'));
    li.classList.add('active');
  });
});

// 아이콘 active
const iconBubbles = document.querySelectorAll('.icon-bubble');
iconBubbles.forEach(icon=>{
  icon.addEventListener('click',()=>{
    iconBubbles.forEach(i=>i.classList.remove('active'));
    icon.classList.add('active');
  });
});

// BEST, NEWS 슬라이더 터치/드래그 기능
function setupSlider(slider) {
  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.style.cursor = 'grabbing';
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
    e.preventDefault();
  });

  slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.style.cursor = 'grab';
  });

  slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.style.cursor = 'grab';
  });

  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
  });

  // 터치 이벤트
  let touchStartX = 0;
  let touchScrollLeft = 0;

  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].pageX - slider.offsetLeft;
    touchScrollLeft = slider.scrollLeft;
  });

  slider.addEventListener('touchmove', (e) => {
    const x = e.touches[0].pageX - slider.offsetLeft;
    const walk = (x - touchStartX) * 2;
    slider.scrollLeft = touchScrollLeft - walk;
  });
}

// BEST 슬라이더
const bestSlider = document.querySelector('.best-slider');
if (bestSlider) {
  setupSlider(bestSlider);
}

// NEWS 슬라이더
const newsSlider = document.querySelector('.news-slider');
if (newsSlider) {
  setupSlider(newsSlider);
}

// 사이드 메뉴 토글
const menuBtn = document.querySelector('.scroll-menu .menu-btn');
const sideMenu = document.getElementById('sideMenu');
const sideMenuOverlay = document.getElementById('sideMenuOverlay');
const sideMenuClose = document.getElementById('sideMenuClose');

function openSideMenu() {
  sideMenu.classList.add('active');
  sideMenuOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSideMenu() {
  sideMenu.classList.remove('active');
  sideMenuOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (menuBtn && sideMenu && sideMenuOverlay && sideMenuClose) {
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openSideMenu();
  });
  sideMenuClose.addEventListener('click', closeSideMenu);
  sideMenuOverlay.addEventListener('click', closeSideMenu);
}

// 메뉴 스크롤 드래그 기능
const scrollMenu = document.querySelector('.scroll-menu');
if (scrollMenu) {
  let isDown = false;
  let startX;
  let scrollLeft;

  scrollMenu.addEventListener('mousedown', (e) => {
    // 메뉴 버튼 클릭이 아닌 경우에만 드래그 시작
    if (e.target.closest('.menu-btn')) return;
    isDown = true;
    scrollMenu.style.cursor = 'grabbing';
    startX = e.pageX - scrollMenu.offsetLeft;
    scrollLeft = scrollMenu.scrollLeft;
    e.preventDefault();
  });

  scrollMenu.addEventListener('mouseleave', () => {
    isDown = false;
    scrollMenu.style.cursor = 'default';
  });

  scrollMenu.addEventListener('mouseup', () => {
    isDown = false;
    scrollMenu.style.cursor = 'default';
  });

  scrollMenu.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollMenu.offsetLeft;
    const walk = (x - startX) * 2;
    scrollMenu.scrollLeft = scrollLeft - walk;
  });

  // 터치 이벤트
  let touchStartX = 0;
  let touchScrollLeft = 0;

  scrollMenu.addEventListener('touchstart', (e) => {
    if (e.target.closest('.menu-btn')) return;
    touchStartX = e.touches[0].pageX - scrollMenu.offsetLeft;
    touchScrollLeft = scrollMenu.scrollLeft;
  });

  scrollMenu.addEventListener('touchmove', (e) => {
    if (e.target.closest('.menu-btn')) return;
    const x = e.touches[0].pageX - scrollMenu.offsetLeft;
    const walk = (x - touchStartX) * 2;
    scrollMenu.scrollLeft = touchScrollLeft - walk;
  });
}

document.getElementById('familySite').addEventListener('change', function() {
  const value = this.value;
  const urls = {
      'nunc': 'https://nunc.com',
      'apieu': 'https://apieu.com',
      'ablecnc': 'https://ablecnc.com'
  };
  
  if (value && urls[value]) {
      window.open(urls[value], '_blank');
      this.value = '';
  }
});
