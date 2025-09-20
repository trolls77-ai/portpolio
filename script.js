// DOM 요소들
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

// 모바일 네비게이션 토글
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 네비게이션 링크 클릭 시 모바일 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 스크롤 시 네비게이션 바 스타일 변경
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 25, 47, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 25, 47, 0.85)';
        navbar.style.boxShadow = 'none';
    }
});

// 스무스 스크롤링
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // 네비게이션 바 높이 고려
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Experience 탭 기능
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // 모든 탭 버튼에서 active 클래스 제거
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // 클릭된 버튼에 active 클래스 추가
        button.classList.add('active');
        
        // 모든 탭 콘텐츠 숨기기
        tabContents.forEach(content => content.classList.remove('active'));
        // 해당하는 탭 콘텐츠 보이기
        const targetTab = button.getAttribute('data-tab');
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});

// 스크롤 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// 애니메이션을 적용할 요소들
const animateElements = document.querySelectorAll('.about-content, .experience-content, .project-item, .contact-content');
animateElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// 프로젝트 아이템에 좌우 슬라이드 애니메이션 적용
const projectItems = document.querySelectorAll('.project-item');
projectItems.forEach((item, index) => {
    if (index % 2 === 0) {
        item.classList.add('slide-in-left');
    } else {
        item.classList.add('slide-in-right');
    }
    observer.observe(item);
});

// 타이핑 애니메이션 효과
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 페이지 로드 시 타이핑 애니메이션 시작
window.addEventListener('load', () => {
    const heroName = document.querySelector('.hero-name');
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroName) {
        const originalName = heroName.textContent;
        setTimeout(() => {
            typeWriter(heroName, originalName, 100);
        }, 500);
    }
    
    if (heroTitle) {
        const originalTitle = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalTitle, 100);
        }, 1500);
    }
});

// 프로필 이미지 호버 효과
const profileImage = document.querySelector('.profile-image');
if (profileImage) {
    profileImage.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    profileImage.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
}

// 프로젝트 이미지 호버 효과
const projectImages = document.querySelectorAll('.project-image .image-placeholder');
projectImages.forEach(image => {
    image.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    image.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// 스킬 리스트 애니메이션
const skillItems = document.querySelectorAll('.skills-list li');
skillItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'all 0.3s ease';
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillObserver.observe(item);
});

// Experience 탭 콘텐츠 애니메이션
const experienceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const activeContent = entry.target.querySelector('.tab-content.active');
            if (activeContent) {
                const listItems = activeContent.querySelectorAll('li');
                listItems.forEach((item, index) => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    item.style.transition = 'all 0.3s ease';
                    
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
            experienceObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const experienceSection = document.querySelector('.experience');
if (experienceSection) {
    experienceObserver.observe(experienceSection);
}

// 프로젝트 기술 스택 애니메이션
const projectTechItems = document.querySelectorAll('.project-tech li');
projectTechItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(10px)';
    item.style.transition = 'all 0.3s ease';
    
    const techObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
                techObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    techObserver.observe(item);
});

// 마우스 커서 효과 (선택적)
function createCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: #64ffda;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: difference;
        transition: transform 0.1s ease;
    `;
    
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // 호버 효과
    const hoverElements = document.querySelectorAll('a, button, .project-image');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}

// 커스텀 커서 활성화 (선택사항)
// createCustomCursor();

// 스크롤 진행률 표시
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 2px;
        background: #64ffda;
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// 스크롤 진행률 바 생성
createScrollProgress();

// 성능 최적화: 디바운스 함수
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 스크롤 이벤트 최적화
const optimizedScrollHandler = debounce(() => {
    // 스크롤 관련 로직들
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// 키보드 접근성 개선
document.addEventListener('keydown', (e) => {
    // ESC 키로 모바일 메뉴 닫기
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Tab 키로 Experience 탭 전환
    if (e.key === 'Tab' && e.ctrlKey) {
        e.preventDefault();
        const activeTab = document.querySelector('.tab-button.active');
        const activeIndex = Array.from(tabButtons).indexOf(activeTab);
        const nextIndex = (activeIndex + 1) % tabButtons.length;
        tabButtons[nextIndex].click();
    }
});

// 페이지 가시성 API를 사용한 성능 최적화
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 페이지가 숨겨졌을 때 애니메이션 일시정지
        document.body.style.animationPlayState = 'paused';
    } else {
        // 페이지가 다시 보일 때 애니메이션 재개
        document.body.style.animationPlayState = 'running';
    }
});

// 에러 처리
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // 프로덕션 환경에서는 에러 리포팅 서비스로 전송
});

// 섹션별 스크롤 스파이
function createScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { 
        threshold: 0.3,
        rootMargin: '-70px 0px -70px 0px'
    });
    
    sections.forEach(section => spyObserver.observe(section));
}

// 스크롤 스파이 활성화
createScrollSpy();

// 콘솔에 환영 메시지
console.log(`
%c안녕하세요! 김민수의 포트폴리오 페이지에 오신 것을 환영합니다! 🚀
%c
이 페이지는 Brittany Chiang의 디자인을 참고하여 HTML, CSS, JavaScript로만 제작되었습니다.
소스 코드를 확인해보시고, 궁금한 점이 있으시면 언제든 연락주세요!

📧 minsu.kim@email.com
💼 github.com/minsukim
🔗 https://brittanychiang.com (참고 사이트)
`, 
'color: #64ffda; font-size: 16px; font-weight: bold;',
'color: #8892b0; font-size: 14px;'
);

// 테마 토글 기능 (추가 기능)
function createThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border: 1px solid #64ffda;
        background: transparent;
        color: #64ffda;
        border-radius: 50%;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
    `;
    
    document.body.appendChild(themeToggle);
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
    
    // 테마 상태 복원
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// 테마 토글 활성화 (선택사항)
// createThemeToggle();

// 페이지 로드 완료 후 초기화
document.addEventListener('DOMContentLoaded', () => {
    // 초기 애니메이션 설정
    const heroElements = document.querySelectorAll('.hero-greeting, .hero-name, .hero-title, .hero-description');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // 프로필 이미지 로딩 애니메이션
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.style.opacity = '0';
        profileImage.style.transform = 'scale(0.8)';
        profileImage.style.transition = 'all 0.8s ease';
        
        profileImage.addEventListener('load', () => {
            setTimeout(() => {
                profileImage.style.opacity = '1';
                profileImage.style.transform = 'scale(1)';
            }, 500);
        });
        
        // 이미지가 이미 로드된 경우를 대비
        if (profileImage.complete) {
            setTimeout(() => {
                profileImage.style.opacity = '1';
                profileImage.style.transform = 'scale(1)';
            }, 500);
        }
    }
    
    // 네비게이션 링크에 번호 추가
    navLinks.forEach((link, index) => {
        const number = String(index + 1).padStart(2, '0');
        if (!link.querySelector('.nav-number')) {
            const span = document.createElement('span');
            span.className = 'nav-number';
            span.textContent = `${number}.`;
            span.style.cssText = `
                color: #64ffda;
                margin-right: 0.5rem;
                font-size: 0.8rem;
                font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
            `;
            link.insertBefore(span, link.firstChild);
        }
    });
});