let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const sliderTrack = document.querySelector('.slider-track');
const currentSlideEl = document.querySelector('.current-slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

function updateSlider() {
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    currentSlideEl.textContent = currentSlide + 1;
    
    // 슬라이드 활성화 상태 업데이트
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// 자동 슬라이드 (옵션)
let autoSlideInterval = setInterval(nextSlide, 5000);

// 마우스 호버시 자동 슬라이드 멈춤
const sliderContainer = document.querySelector('.product-slider');
sliderContainer.addEventListener('mouseenter', () => {
    clearInterval(autoSlideInterval);
});

sliderContainer.addEventListener('mouseleave', () => {
    autoSlideInterval = setInterval(nextSlide, 5000);
});

// 탭 메뉴
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        // 모든 탭 버튼과 컨텐츠 비활성화
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // 클릭한 탭 활성화
        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
        
        // 탭 변경시 스크롤 위치 조정 (옵션)
        const tabMenu = document.querySelector('.tab-menu');
        const offsetTop = tabMenu.offsetTop - 60;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });
});

// 찜하기 버튼
const wishlistBtn = document.querySelector('.wishlist-btn');
let isWishlisted = false;

wishlistBtn.addEventListener('click', () => {
    isWishlisted = !isWishlisted;
    
    if (isWishlisted) {
        wishlistBtn.querySelector('path').setAttribute('fill', '#ff4757');
        wishlistBtn.querySelector('path').setAttribute('stroke', '#ff4757');
    } else {
        wishlistBtn.querySelector('path').setAttribute('fill', 'none');
        wishlistBtn.querySelector('path').setAttribute('stroke', 'currentColor');
    }
});

// 공유하기 버튼
const shareBtn = document.querySelector('.share-btn');

shareBtn.addEventListener('click', () => {
    if (navigator.share) {
        navigator.share({
            title: document.querySelector('.product-title').textContent,
            text: '이 상품을 확인해보세요!',
            url: window.location.href
        }).catch(err => console.log('공유 취소:', err));
    } else {
        // Web Share API를 지원하지 않는 경우
        alert('이 브라우저는 공유 기능을 지원하지 않습니다.');
    }
});

// 뒤로가기 버튼
document.querySelector('.back-btn').addEventListener('click', () => {
    window.history.back();
});

// 홈 버튼
document.querySelector('.home-btn').addEventListener('click', () => {
    window.location.href = '/';
});

// 검색 버튼
document.querySelector('.search-btn').addEventListener('click', () => {
    alert('검색 기능');
});

// 장바구니 버튼
document.querySelector('.cart-btn').addEventListener('click', () => {
    alert('장바구니로 이동');
});

const sectionHeaders = document.querySelectorAll('.section-header');

sectionHeaders.forEach(header => {
    header.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const targetContent = document.getElementById(targetId);
        
        // 헤더 상태 토글
        this.classList.toggle('collapsed');
        
        // 컨텐츠 상태 토글
        targetContent.classList.toggle('active');
    });
});

const moreButtons = document.querySelectorAll('.btn-more');

moreButtons.forEach(button => {
    button.addEventListener('click', function() {
        const reviewContent = this.previousElementSibling;
        const isExpanded = this.classList.contains('expanded');
        
        if (isExpanded) {
            this.classList.remove('expanded');
            this.innerHTML = `
                더보기
                <svg width="16" height="16" viewBox="0 0 16 16">
                    <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" fill="none"/>
                </svg>
            `;
            // 실제로는 내용을 축약해야 함
        } else {
            this.classList.add('expanded');
            this.innerHTML = `
                접기
                <svg width="16" height="16" viewBox="0 0 16 16">
                    <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" fill="none"/>
                </svg>
            `;
            // 실제로는 전체 내용을 보여줘야 함
        }
    });
});

// 필터 탭 기능
const filterTabs = document.querySelectorAll('.filter-tab');

filterTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        filterTabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        // 여기에 정렬 로직 추가
        console.log('필터 변경:', this.textContent);
    });
});

// 추천 버튼 기능
const helpfulButtons = document.querySelectorAll('.btn-helpful');

helpfulButtons.forEach(button => {
    button.addEventListener('click', function() {
        const isActive = this.classList.contains('active');
        
        if (!isActive) {
            this.classList.add('active');
            this.style.borderColor = '#6b5ce7';
            this.style.color = '#6b5ce7';
            // 실제로는 서버에 추천 요청을 보내야 함
        } else {
            this.classList.remove('active');
            this.style.borderColor = '#e5e5e5';
            this.style.color = '#666';
        }
    });
});

// 신고 버튼 기능
const reportButtons = document.querySelectorAll('.btn-report');

reportButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (confirm('이 리뷰를 신고하시겠습니까?')) {
            alert('신고가 접수되었습니다.');
            // 실제로는 서버에 신고 요청을 보내야 함
        }
    });
});

// 페이지네이션 기능
const pageNumbers = document.querySelectorAll('.page-number');

pageNumbers.forEach(page => {
    page.addEventListener('click', function() {
        pageNumbers.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        
        // 여기에 페이지 이동 로직 추가
        console.log('페이지 이동:', this.textContent);
        
        // 페이지 상단으로 스크롤
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// 포토상품평 모아보기 버튼
const showPhotosBtn = document.querySelector('.show-photos-btn');

showPhotosBtn.addEventListener('click', function() {
    const isActive = this.classList.contains('active');
    
    if (!isActive) {
        this.classList.add('active');
        this.style.backgroundColor = '#6b5ce7';
        this.style.color = '#ffffff';
        this.style.borderColor = '#6b5ce7';
        // 사진이 있는 리뷰만 필터링
        console.log('포토 리뷰만 표시');
    } else {
        this.classList.remove('active');
        this.style.backgroundColor = '#ffffff';
        this.style.color = '#666';
        this.style.borderColor = '#e5e5e5';
        // 모든 리뷰 표시
        console.log('모든 리뷰 표시');
    }
});

// 리뷰 이미지 클릭 시 확대 보기 (옵션)
const reviewImages = document.querySelectorAll('.review-images img');

reviewImages.forEach(img => {
    img.addEventListener('click', function() {
        // 이미지 확대 모달을 여는 로직
        console.log('이미지 확대:', this.src);
        // 실제로는 모달 팝업을 구현해야 함
    });
});