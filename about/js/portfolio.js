/**
 * Portfolio Page - Complete Functionality
 */

(() => {
    'use strict';

    // ===== DOM REFS =====
    const grid = document.getElementById('portfolioGrid');
    const searchInput = document.getElementById('portfolioSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('portfolioLightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxVideo = document.getElementById('lightboxVideo');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const loadMoreBtn = document.getElementById('loadMoreBtn');

    let currentFilter = 'all';
    let currentSearch = '';
    let currentItems = [];
    let visibleItems = 12;
    let lightboxIndex = 0;

    // ===== PORTFOLIO DATA =====
    // This would come from the admin dashboard in production
    const portfolioData = [
        { id: 1, title: 'Business Card Design', category: 'business-cards', description: 'Premium business card printing', type: 'image' },
        { id: 2, title: 'Event Posters', category: 'posters', description: 'Professional poster design', type: 'image' },
        { id: 3, title: 'Promotional Flyers', category: 'flyers', description: 'Eye-catching flyer design', type: 'image' },
        { id: 4, title: 'Book Printing', category: 'books', description: 'High-quality book production', type: 'image' },
        { id: 5, title: 'Event Banners', category: 'banners', description: 'Professional banner printing', type: 'image' },
        { id: 6, title: 'Custom T-Shirts', category: 'tshirts', description: 'Branded merchandise', type: 'image' },
        { id: 7, title: 'Custom Mugs', category: 'mugs', description: 'Branded coffee mugs', type: 'image' },
        { id: 8, title: 'Custom Caps', category: 'caps', description: 'Branded headwear', type: 'image' },
        { id: 9, title: 'Certificate Printing', category: 'certificates', description: 'Professional certificates', type: 'image' },
        { id: 10, title: 'Academic Printing', category: 'academic', description: 'University projects and materials', type: 'image' },
        { id: 11, title: 'Corporate Branding', category: 'corporate', description: 'Complete branding solutions', type: 'image' },
        { id: 12, title: 'Branded Merchandise', category: 'merchandise', description: 'Custom promotional items', type: 'image' },
        { id: 13, title: 'Brand Video', category: 'corporate', description: 'Corporate branding showcase', type: 'video' },
    ];

    const categoryLabels = {
        'business-cards': 'Business Cards',
        'posters': 'Posters',
        'flyers': 'Flyers',
        'books': 'Books',
        'banners': 'Banners',
        'merchandise': 'Merchandise',
        'tshirts': 'T-Shirts',
        'mugs': 'Mugs',
        'caps': 'Caps',
        'certificates': 'Certificates',
        'academic': 'Academic',
        'corporate': 'Corporate Branding'
    };

    // ===== FILTER ITEMS =====
    const filterItems = () => {
        const items = grid.querySelectorAll('.portfolio-item');
        let visibleCount = 0;

        items.forEach((item, index) => {
            const category = item.dataset.category;
            const title = item.querySelector('.portfolio-overlay h3')?.textContent || '';
            const desc = item.querySelector('.portfolio-overlay p')?.textContent || '';
            const searchText = (title + ' ' + desc).toLowerCase();

            const matchesFilter = currentFilter === 'all' || category === currentFilter;
            const matchesSearch = searchText.includes(currentSearch.toLowerCase());

            if (matchesFilter && matchesSearch && visibleCount < visibleItems) {
                item.style.display = 'block';
                visibleCount++;
                // Add animation delay
                item.style.animationDelay = `${(index % 6) * 0.1}s`;
                item.classList.add('portfolio-item-visible');
            } else {
                item.style.display = 'none';
                item.classList.remove('portfolio-item-visible');
            }
        });

        // Show/hide load more button
        const totalVisible = grid.querySelectorAll('.portfolio-item[style*="display: block"]').length;
        const totalItems = grid.querySelectorAll('.portfolio-item').length;
        if (loadMoreBtn) {
            loadMoreBtn.style.display = totalVisible < totalItems ? 'inline-flex' : 'none';
        }
    };

    // ===== SEARCH =====
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearch = this.value;
            visibleItems = 12;
            filterItems();
        });
    }

    // ===== FILTERS =====
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            visibleItems = 12;
            filterItems();
        });
    });

    // ===== LOAD MORE =====
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            visibleItems += 12;
            filterItems();
        });
    }

    // ===== LIGHTBOX =====
    const openLightbox = (index) => {
        const items = grid.querySelectorAll('.portfolio-item[style*="display: block"]');
        const visibleItemsList = Array.from(items);
        
        if (visibleItemsList.length === 0) return;
        
        lightboxIndex = index;
        const item = visibleItemsList[index];
        if (!item) return;

        const data = portfolioData.find(d => d.id === parseInt(item.dataset.id)) || portfolioData[0];
        const type = item.querySelector('.portfolio-view')?.dataset.type || 'image';

        // Reset visibility
        lightboxImage.style.display = 'none';
        lightboxVideo.style.display = 'none';
        lightboxVideo.pause();

        if (type === 'video') {
            lightboxVideo.style.display = 'block';
            lightboxVideo.querySelector('source').src = '#';
            lightboxVideo.load();
        } else {
            lightboxImage.style.display = 'block';
            lightboxImage.src = '#';
            lightboxImage.alt = data.title;
        }

        lightboxTitle.textContent = data.title;
        lightboxDescription.textContent = data.description;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Update navigation
        updateLightboxNav();
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        lightboxVideo.pause();
    };

    const navigateLightbox = (direction) => {
        const items = grid.querySelectorAll('.portfolio-item[style*="display: block"]');
        const visibleItemsList = Array.from(items);
        
        if (visibleItemsList.length === 0) return;
        
        lightboxIndex = (lightboxIndex + direction + visibleItemsList.length) % visibleItemsList.length;
        openLightbox(lightboxIndex);
    };

    const updateLightboxNav = () => {
        const items = grid.querySelectorAll('.portfolio-item[style*="display: block"]');
        const visibleItemsList = Array.from(items);
        
        if (lightboxPrev) {
            lightboxPrev.style.display = visibleItemsList.length > 1 ? 'flex' : 'none';
        }
        if (lightboxNext) {
            lightboxNext.style.display = visibleItemsList.length > 1 ? 'flex' : 'none';
        }
    };

    // ===== LIGHTBOX EVENT LISTENERS =====
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => navigateLightbox(1));
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    });

    // Click outside to close
    lightbox.addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });

    // ===== PORTFOLIO ITEM CLICKS =====
    document.querySelectorAll('.portfolio-view').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const item = this.closest('.portfolio-item');
            const items = grid.querySelectorAll('.portfolio-item[style*="display: block"]');
            const index = Array.from(items).indexOf(item);
            if (index !== -1) {
                openLightbox(index);
            }
        });
    });

    // ===== INIT =====
    const init = () => {
        // Set IDs on items for data lookup
        grid.querySelectorAll('.portfolio-item').forEach((item, index) => {
            item.dataset.id = index + 1;
        });

        // Initial filter
        filterItems();

        // Video autoplay
        document.querySelectorAll('.portfolio-video-element').forEach(video => {
            video.play().catch(() => {});
        });

        console.log('✅ Portfolio page initialized');
        console.log('ℹ️ Portfolio data is dynamic and ready for admin management');
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();