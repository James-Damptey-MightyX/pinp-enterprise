/**
 * About Page - Complete Functionality
 */

(() => {
    'use strict';

    // ===== HEADER SCROLL =====
    const header = document.querySelector('.about-header');
    let lastScroll = 0;

    const handleScroll = () => {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ===== ACTIVE NAVIGATION =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.about-nav a[data-section]');

    const updateActiveNav = () => {
        let current = 'home';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === current);
        });
    };

    window.addEventListener('scroll', updateActiveNav);
    window.addEventListener('load', updateActiveNav);

    // ===== MOBILE MENU =====
    const mobileToggle = document.getElementById('mobileToggle');
    const nav = document.querySelector('.about-nav');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            nav.classList.toggle('open');
            document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                nav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }


    // ===== FAQ ACCORDION - FIXED =====
    const initFAQ = () => {
        const faqItems = document.querySelectorAll('.faq-item-about');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question-about');
            const answer = item.querySelector('.faq-answer-about');
            
            if (question && answer) {
                // Set initial state
                answer.style.maxHeight = '0';
                answer.style.overflow = 'hidden';
                answer.style.transition = 'max-height 0.4s ease, padding 0.3s ease';
                
                question.addEventListener('click', function() {
                    const isActive = item.classList.contains('active');
                    
                    // Close all items
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                            const otherAnswer = otherItem.querySelector('.faq-answer-about');
                            if (otherAnswer) {
                                otherAnswer.style.maxHeight = '0';
                                otherAnswer.style.padding = '0 24px';
                            }
                        }
                    });
                    
                    // Toggle current item
                    if (!isActive) {
                        item.classList.add('active');
                        answer.style.maxHeight = answer.scrollHeight + 50 + 'px';
                        answer.style.padding = '0 24px 18px';
                    } else {
                        item.classList.remove('active');
                        answer.style.maxHeight = '0';
                        answer.style.padding = '0 24px';
                    }
                });
            }
        });
    };
    

    // ===== EXECUTIVE SHOWCASE =====
    const initExecutiveShowcase = () => {
        const track = document.getElementById('executiveTrack');
        const dots = document.getElementById('executiveDots');
        const prevBtn = document.getElementById('executivePrev');
        const nextBtn = document.getElementById('executiveNext');
        
        if (!track) return;
        
        const slides = track.querySelectorAll('.executive-slide');
        const totalSlides = slides.length;
        let currentIndex = 0;
        let autoPlayInterval;

        // Create dots
        if (dots) {
            dots.innerHTML = '';
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('button');
                dot.className = `executive-dot ${i === 0 ? 'active' : ''}`;
                dot.dataset.index = i;
                dot.addEventListener('click', () => goToSlide(i));
                dots.appendChild(dot);
            }
        }

        const goToSlide = (index) => {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;
            
            currentIndex = index;
            const slideWidth = slides[0].offsetWidth + 20; // Including gap
            const offset = -(currentIndex * slideWidth - (track.parentElement.offsetWidth - slideWidth) / 2);
            track.style.transform = `translateX(${offset}px)`;
            
            // Update active states
            slides.forEach((slide, i) => {
                slide.classList.remove('active', 'prev', 'next');
                if (i === currentIndex) {
                    slide.classList.add('active');
                } else if (i === currentIndex - 1 || (currentIndex === 0 && i === totalSlides - 1)) {
                    slide.classList.add('prev');
                } else if (i === currentIndex + 1 || (currentIndex === totalSlides - 1 && i === 0)) {
                    slide.classList.add('next');
                }
            });
            
            // Update dots
            if (dots) {
                dots.querySelectorAll('.executive-dot').forEach((dot, i) => {
                    dot.classList.toggle('active', i === currentIndex);
                });
            }
            
            resetAutoPlay();
        };

        const nextSlide = () => goToSlide(currentIndex + 1);
        const prevSlide = () => goToSlide(currentIndex - 1);

        const startAutoPlay = () => {
            if (autoPlayInterval) clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(nextSlide, 4000);
        };

        const resetAutoPlay = () => {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        };

        // Event listeners
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        // Pause on hover
        const container = document.querySelector('.executive-carousel');
        if (container) {
            container.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
            container.addEventListener('mouseleave', startAutoPlay);
        }

        // Handle resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                goToSlide(currentIndex);
            }, 250);
        });

        // Initial setup
        setTimeout(() => {
            goToSlide(0);
            startAutoPlay();
        }, 500);
    };

    // Add to init function
    const init = () => {
        addNotificationStyles();
        createParticles();
        setupStaffCards();
        initFAQ();
        initExecutiveShowcase(); // Add this line
        console.log('✅ About page initialized');
    };


    // Call initFAQ in the init function
    const init = () => {
        addNotificationStyles();
        createParticles();
        setupStaffCards();
        initFAQ(); // Add this line
        console.log('✅ About page initialized');
    };

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('aboutContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !email || !message) {
                showAboutNotification('Please fill in all required fields.', 'error');
                return;
            }

            showAboutNotification('Message sent successfully! We will get back to you shortly.', 'success');
            this.reset();
        });
    }

    // ===== DOWNLOAD CARDS =====
    document.querySelectorAll('.download-card').forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const doc = this.dataset.doc;
            const titles = {
                ethics: 'Code of Ethics',
                privacy: 'Privacy Policy',
                terms: 'Terms & Conditions'
            };
            showAboutNotification(`Downloading ${titles[doc] || 'document'}...`, 'info');
            
            // Simulate download
            setTimeout(() => {
                showAboutNotification('Download ready!', 'success');
            }, 1500);
        });
    });

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                history.pushState(null, null, href);
            }
        });
    });

    // ===== NOTIFICATION SYSTEM =====
    const showAboutNotification = (message, type = 'info') => {
        const existing = document.querySelector('.about-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `about-notification about-notification-${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <div class="about-notification-content">
                <i class="fas ${icons[type] || icons.info}"></i>
                <span>${message}</span>
                <button class="about-notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);

        notification.querySelector('.about-notification-close').addEventListener('click', () => {
            notification.remove();
        });

        setTimeout(() => {
            notification.classList.add('about-notification-hide');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    };

    // ===== ADD NOTIFICATION STYLES =====
    const addNotificationStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            .about-notification {
                position: fixed;
                bottom: 24px;
                right: 24px;
                z-index: 9999;
                padding: 16px 20px;
                border-radius: 14px;
                background: var(--bg-card);
                border: 1px solid var(--border-color);
                box-shadow: var(--shadow-lg);
                animation: aboutSlideUp 0.4s ease;
                max-width: 420px;
                min-width: 280px;
            }
            .about-notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
                font-weight: 500;
                font-size: 0.95rem;
            }
            .about-notification-content i:first-child {
                font-size: 20px;
            }
            .about-notification-content span {
                flex: 1;
                color: var(--text-primary);
            }
            .about-notification-close {
                background: none;
                border: none;
                color: var(--text-muted);
                cursor: pointer;
                padding: 4px 8px;
                border-radius: 6px;
                transition: all 0.3s ease;
                font-size: 16px;
            }
            .about-notification-close:hover {
                background: var(--bg-secondary);
                color: var(--text-primary);
            }
            .about-notification-success .about-notification-content i:first-child {
                color: var(--success);
            }
            .about-notification-error .about-notification-content i:first-child {
                color: var(--error);
            }
            .about-notification-info .about-notification-content i:first-child {
                color: var(--info);
            }
            .about-notification-hide {
                animation: aboutSlideDown 0.3s ease forwards;
            }
            @keyframes aboutSlideUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes aboutSlideDown {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(20px); }
            }
            @media (max-width: 480px) {
                .about-notification {
                    left: 16px;
                    right: 16px;
                    bottom: 16px;
                    min-width: auto;
                }
            }
        `;
        document.head.appendChild(style);
    };

    // ===== HERO PARTICLES =====
    const createParticles = () => {
        const container = document.getElementById('heroParticles');
        if (!container) return;

        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: var(--primary-color);
                border-radius: 50%;
                opacity: ${Math.random() * 0.3 + 0.1};
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: particleFloat ${Math.random() * 10 + 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            container.appendChild(particle);
        }

        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                    opacity: ${Math.random() * 0.3 + 0.1};
                }
                25% {
                    transform: translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px) scale(1.5);
                }
                50% {
                    transform: translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px) scale(0.8);
                    opacity: ${Math.random() * 0.2 + 0.05};
                }
                75% {
                    transform: translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px) scale(1.3);
                }
            }
        `;
        document.head.appendChild(style);
    };

    // ===== STAFF CARD HOVER =====
    const setupStaffCards = () => {
        document.querySelectorAll('.staff-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                const avatar = this.querySelector('.staff-avatar');
                if (avatar) {
                    avatar.style.transform = 'scale(1.05)';
                }
            });
            card.addEventListener('mouseleave', function() {
                const avatar = this.querySelector('.staff-avatar');
                if (avatar) {
                    avatar.style.transform = 'scale(1)';
                }
            });
        });
    };

    // ===== SMOOTH TRANSITION BACK TO MAIN =====
const setupBackButton = () => {
    const backBtn = document.querySelector('.back-to-main');
    if (!backBtn) return;

    backBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        
        // Fade out effect
        document.body.style.opacity = '0.8';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            window.location.href = href;
        }, 300);
    });
};

    // ===== BREADCRUMB CLICK HANDLER =====
    const setupBreadcrumb = () => {
        document.querySelectorAll('.breadcrumb-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const href = this.getAttribute('href');
                
                // If it's an external link (starts with ../)
                if (href && href.includes('..')) {
                    document.body.style.opacity = '0.8';
                    document.body.style.transition = 'opacity 0.3s ease';
                    
                    setTimeout(() => {
                        window.location.href = href;
                    }, 300);
                } else {
                    // Internal scroll
                    const target = document.querySelector(href);
                    if (target) {
                        const offset = 80;
                        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    };

    // Add to init function
    const init = () => {
        addNotificationStyles();
        createParticles();
        setupStaffCards();
        setupBackButton();
        setupBreadcrumb();
        
        console.log('✅ About page initialized');
        console.log('ℹ️ Navigation includes Back to Main Site button and breadcrumb');
    };
    // ===== INIT =====
    const init = () => {
        addNotificationStyles();
        createParticles();
        setupStaffCards();
        
        console.log('✅ About page initialized');
        console.log('ℹ️ All content is designed to be dynamic for future admin management');
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();