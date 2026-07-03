/**
 * Animated Counters
 * Handles the statistics counter animations
 */

(() => {
    'use strict';

    const counterElements = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target')) || 0;
        const duration = 2000;
        const startTime = performance.now();
        const isPercentage = element.getAttribute('data-target') === '98';

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            if (isPercentage) {
                element.textContent = current + '%';
            } else {
                element.textContent = current + '+';
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (isPercentage) {
                    element.textContent = target + '%';
                } else {
                    element.textContent = target + '+';
                }
            }
        };

        requestAnimationFrame(update);
    };

    // Use Intersection Observer to trigger animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counterElements.forEach(animateCounter);
            }
        });
    }, { threshold: 0.3 });

    if (counterElements.length) {
        const section = counterElements[0].closest('.statistics');
        if (section) {
            observer.observe(section);
        }
    }

    // Reset animation if user navigates away and comes back
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            // Reset flag to allow re-animation if needed
            // But only if counters are not visible
            const stats = document.querySelector('.statistics');
            if (stats && !stats.getBoundingClientRect().top < window.innerHeight) {
                hasAnimated = false;
            }
        }
    });

})();