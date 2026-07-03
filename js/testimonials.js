/**
 * Testimonials
 * Dynamic testimonial carousel with auto-rotation
 */

(() => {
    'use strict';

    // ===== TESTIMONIAL DATA =====
    const testimonials = [
        {
            id: 1,
            name: 'John Mensah',
            role: 'CEO, TechGhana',
            content: 'PIN-P ENTERPRISE delivered exceptional quality printing for our company. Their attention to detail and fast turnaround time made them our go-to printing partner.',
            rating: 5,
            image: '👨‍💼'
        },
        {
            id: 2,
            name: 'Ama Serwaa',
            role: 'Event Planner',
            content: 'The banners and posters for our event were absolutely stunning! PIN-P ENTERPRISE exceeded our expectations. Highly recommended!',
            rating: 5,
            image: '👩‍💼'
        },
        {
            id: 3,
            name: 'Kwame Asare',
            role: 'Student, University of Ghana',
            content: 'I used their CV generator service and it helped me land my dream job. The professional template and quality of service is unmatched.',
            rating: 5,
            image: '👨‍🎓'
        },
        {
            id: 4,
            name: 'Esi Amoah',
            role: 'Small Business Owner',
            content: 'From business cards to flyers, PIN-P ENTERPRISE has been my trusted printing partner for years. Quality is always top-notch.',
            rating: 4,
            image: '👩‍💻'
        }
    ];

    // ===== DOM ELEMENTS =====
    const track = document.getElementById('testimonialsTrack');
    const dotsContainer = document.getElementById('testimonialDots');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');

    let currentIndex = 0;
    let autoPlayInterval = null;
    const AUTO_PLAY_DELAY = 5000;

    // ===== RENDER TESTIMONIALS =====
    const renderTestimonials = () => {
        if (!track) return;

        track.innerHTML = testimonials.map((t, index) => {
            const stars = '⭐'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
            return `
                <div class="testimonial-item" data-index="${index}">
                    <div class="testimonial-card">
                        <div class="testimonial-stars">${stars}</div>
                        <p class="testimonial-text">"${t.content}"</p>
                        <div class="testimonial-author">
                            <div class="testimonial-avatar">${t.image || '👤'}</div>
                            <div>
                                <div class="testimonial-name">${t.name}</div>
                                <div class="testimonial-role">${t.role}</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Create dots
        if (dotsContainer) {
            dotsContainer.innerHTML = testimonials.map((_, i) => `
                <button class="testimonial-dot ${i === 0 ? 'active' : ''}" 
                        data-index="${i}" 
                        aria-label="Go to testimonial ${i + 1}">
                </button>
            `).join('');

            // Dot click handlers
            dotsContainer.querySelectorAll('.testimonial-dot').forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.getAttribute('data-index'));
                    goToSlide(index);
                });
            });
        }
    };

    // ===== SLIDE NAVIGATION =====
    const goToSlide = (index) => {
        const items = track.querySelectorAll('.testimonial-item');
        if (!items.length) return;

        if (index < 0) index = items.length - 1;
        if (index >= items.length) index = 0;

        currentIndex = index;
        track.style.transform = `translateX(-${index * 100}%)`;

        // Update dots
        if (dotsContainer) {
            dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        // Reset auto-play timer
        resetAutoPlay();
    };

    const nextSlide = () => {
        const items = track.querySelectorAll('.testimonial-item');
        goToSlide((currentIndex + 1) % items.length);
    };

    const prevSlide = () => {
        const items = track.querySelectorAll('.testimonial-item');
        goToSlide((currentIndex - 1 + items.length) % items.length);
    };

    // ===== AUTO-PLAY =====
    const startAutoPlay = () => {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, AUTO_PLAY_DELAY);
    };

    const resetAutoPlay = () => {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        }
    };

    const stopAutoPlay = () => {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    };

    // ===== KEYBOARD SUPPORT =====
    const handleKeydown = (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSlide();
        }
    };

    // ===== INIT =====
    const init = () => {
        renderTestimonials();

        // Event listeners
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        document.addEventListener('keydown', handleKeydown);

        // Pause on hover
        const container = document.querySelector('.testimonials-container');
        if (container) {
            container.addEventListener('mouseenter', stopAutoPlay);
            container.addEventListener('mouseleave', startAutoPlay);
        }

        // Start auto-play
        startAutoPlay();

        // Handle visibility change (pause when tab hidden)
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                stopAutoPlay();
            } else {
                startAutoPlay();
            }
        });
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose API
    window.testimonialsAPI = {
        goToSlide,
        nextSlide,
        prevSlide,
        stopAutoPlay,
        startAutoPlay
    };

})();