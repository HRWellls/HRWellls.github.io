// 平滑滚动
function smoothScroll() {
    const links = document.querySelectorAll('nav ul li a');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
}

// 导航高亮
function highlightNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = '#00bcd4';
            }
        });
    });
}

// 项目卡片悬停效果
function projectCardEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// 技能卡片动画
function skillCardAnimation() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    skillCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// 页面加载动画
function pageLoadAnimation() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
}

// 语言切换功能
function initLanguageSwitch() {
    const zhBtn = document.getElementById('zh-btn');
    const enBtn = document.getElementById('en-btn');
    const elements = document.querySelectorAll('[data-zh]');
    
    zhBtn.addEventListener('click', function() {
        setLanguage('zh');
        zhBtn.classList.add('active');
        enBtn.classList.remove('active');
    });
    
    enBtn.addEventListener('click', function() {
        setLanguage('en');
        enBtn.classList.add('active');
        zhBtn.classList.remove('active');
    });
    
    function setLanguage(lang) {
        elements.forEach(element => {
            if (lang === 'zh') {
                element.innerHTML = element.getAttribute('data-zh');
            } else {
                element.innerHTML = element.getAttribute('data-en');
            }
        });
    }
}

// 抖音图片模态框功能
function initDouyinImage() {
    const douyinLink = document.getElementById('douyin-link');
    const douyinImage = document.getElementById('douyin-image');
    const closeBtn = document.querySelector('.close');
    
    if (douyinLink && douyinImage && closeBtn) {
        douyinLink.addEventListener('click', function() {
            douyinImage.style.display = 'block';
        });
        
        closeBtn.addEventListener('click', function() {
            douyinImage.style.display = 'none';
        });
        
        window.addEventListener('click', function(event) {
            if (event.target == douyinImage) {
                douyinImage.style.display = 'none';
            }
        });
    }
}

// 初始化所有功能
function init() {
    smoothScroll();
    highlightNav();
    projectCardEffects();
    skillCardAnimation();
    pageLoadAnimation();
    initLanguageSwitch();
    initDouyinImage();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);