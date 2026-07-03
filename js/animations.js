/**
 * Animations
 * Handles scroll-based animations, reveal effects, and micro-interactions
 */

(() => {
    'use strict';

    // ===== INTERSECTION OBSERVER FOR REVEALS =====
    const revealElements = document.querySelectorAll('.reveal, .card-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // If it's a stagger container, add class to parent
                if (entry.target.classList.contains('stagger-children')) {
                    entry.target.classList.add('visible');
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== STAGGER CHILDREN =====
    document.querySelectorAll('.stagger-children').forEach(container => {
        revealObserver.observe(container);
    });

    // ===== PARALLAX EFFECT ON HERO =====
    const hero = document.querySelector('.hero');
    if (hero) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            const floatingCards = hero.querySelectorAll('.floating-card');
            floatingCards.forEach((card, i) => {
                const speed = 0.5 + i * 0.1;
                card.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }

    // ===== NUMBER ANIMATION ON SCROLL =====
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statNumbers.forEach(animateNumber);
            }
        });
    }, { threshold: 0.3 });

    if (statNumbers.length) {
        numberObserver.observe(statNumbers[0].closest('.statistics') || document.body);
    }

    function animateNumber(el) {
        const target = parseInt(el.getAttribute('data-target')) || 0;
        const duration = 2000;
        const startTime = performance.now();
        const isPercentage = el.getAttribute('data-target') === '98';

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            if (isPercentage) {
                el.textContent = current + '%';
            } else {
                el.textContent = current + '+';
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (isPercentage) {
                    el.textContent = target + '%';
                } else {
                    el.textContent = target + '+';
                }
            }
        };

        requestAnimationFrame(update);
    }

    // ===== MICRO-INTERACTIONS =====
    // Button ripple effect
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousedown', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ===== CARD HOVER EFFECTS =====
    document.querySelectorAll('.service-card, .why-card, .stat-item').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
    });

    // ===== INACTIVITY DETECTION =====
    let inactivityTimer;

    const resetInactivity = () => {
        clearTimeout(inactivityTimer);
        document.body.classList.remove('inactive');
        inactivityTimer = setTimeout(() => {
            document.body.classList.add('inactive');
        }, 60000);
    };

    ['mousemove', 'keydown', 'click', 'scroll'].forEach(event => {
        document.addEventListener(event, resetInactivity);
    });

    // ===== PAGE TRANSITIONS =====
    document.querySelectorAll('a:not([target="_blank"]):not([href^="#"])').forEach(link => {
        link.addEventListener('click', (e) => {
            // Add subtle page transition effect
            document.body.style.opacity = '0.8';
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 300);
        });
    });

})();