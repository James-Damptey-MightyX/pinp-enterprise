/**
 * Mobile Navigation - Reusable Component
 * Handles slide-out navigation for all pages
 */

(() => {
    'use strict';

    class MobileNav {
        constructor(options = {}) {
            this.menuId = options.menuId || 'mobileMenu';
            this.overlayId = options.overlayId || 'mobileOverlay';
            this.toggleId = options.toggleId || 'mobileToggle';
            this.closeId = options.closeId || 'mobileClose';
            this.navSelector = options.navSelector || '.nav';
            this.navListSelector = options.navListSelector || '.nav-list';
            this.isOpen = false;
            this.init();
        }

        init() {
            this.createMenu();
            this.setupEventListeners();
            this.setupResizeHandler();
        }

        createMenu() {
            // Check if menu already exists
            if (document.getElementById(this.menuId)) return;

            // Get existing nav items
            const nav = document.querySelector(this.navSelector);
            const navList = nav ? nav.querySelector(this.navListSelector) : null;
            
            if (!navList) {
                console.warn('Navigation not found for mobile menu');
                return;
            }

            // Clone nav items
            const navItems = navList.cloneNode(true);

            // Create overlay
            const overlay = document.createElement('div');
            overlay.id = this.overlayId;
            overlay.className = 'mobile-overlay';
            overlay.style.cssText = `
                position: fixed;
                inset: 0;
                z-index: 999;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
                -webkit-backdrop-filter: blur(4px);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            `;

            // Create menu
            const menu = document.createElement('div');
            menu.id = this.menuId;
            menu.className = 'mobile-menu';
            menu.style.cssText = `
                position: fixed;
                top: 0;
                right: -320px;
                width: 320px;
                max-width: 85vw;
                height: 100vh;
                z-index: 1000;
                background: var(--glass-bg);
                backdrop-filter: blur(20px);
                -webkit-backdrop-filter: blur(20px);
                border-left: 1px solid var(--glass-border);
                box-shadow: var(--shadow-lg);
                transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                padding: 80px 24px 32px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
            `;

            // Close button
            const closeBtn = document.createElement('button');
            closeBtn.id = this.closeId;
            closeBtn.className = 'mobile-close';
            closeBtn.setAttribute('aria-label', 'Close menu');
            closeBtn.innerHTML = '<i class="fas fa-times"></i>';
            closeBtn.style.cssText = `
                position: absolute;
                top: 20px;
                right: 20px;
                width: 44px;
                height: 44px;
                border: none;
                border-radius: 50%;
                background: var(--bg-secondary);
                color: var(--text-primary);
                font-size: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            `;

            // Menu header
            const header = document.createElement('div');
            header.className = 'mobile-menu-header';
            header.style.cssText = `
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 32px;
                padding-bottom: 16px;
                border-bottom: 1px solid var(--border-color);
            `;
            header.innerHTML = `
                <img src="assets/images/pinp-logo.png" alt="PIN-P ENTERPRISE" style="width: 40px; height: 40px; object-fit: contain;"/>
                <span style="font-weight: 800; font-size: 18px; color: var(--text-primary);">PIN-P <span style="color: var(--primary-color);">Enterprise</span></span>
            `;

            // Navigation items
            const items = document.createElement('ul');
            items.className = 'mobile-nav-list';
            items.style.cssText = `
                list-style: none;
                padding: 0;
                margin: 0;
                display: flex;
                flex-direction: column;
                gap: 4px;
                flex: 1;
            `;

            // Clone nav items and style them
            const clonedItems = navItems.querySelectorAll('li');
            clonedItems.forEach((item, index) => {
                const link = item.querySelector('a');
                if (link) {
                    const newLink = link.cloneNode(true);
                    const li = document.createElement('li');
                    li.style.cssText = `
                        opacity: 0;
                        transform: translateX(20px);
                        transition: all 0.3s ease;
                        transition-delay: ${(index + 1) * 0.05}s;
                    `;
                    newLink.style.cssText = `
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        padding: 14px 18px;
                        border-radius: 12px;
                        font-weight: 500;
                        font-size: 16px;
                        color: var(--text-secondary);
                        transition: all 0.3s ease;
                        text-decoration: none;
                        font-family: var(--font-primary);
                    `;
                    newLink.addEventListener('mouseenter', function() {
                        this.style.background = 'var(--bg-secondary)';
                        this.style.color = 'var(--text-primary)';
                    });
                    newLink.addEventListener('mouseleave', function() {
                        this.style.background = 'transparent';
                        this.style.color = 'var(--text-secondary)';
                    });
                    // Add icon based on link text
                    const iconMap = {
                        'Home': 'fa-home',
                        'Print Order': 'fa-print',
                        'CV Generator': 'fa-file-alt',
                        'Results Checker': 'fa-search',
                        'Book Appointment': 'fa-calendar-check',
                        'About': 'fa-info-circle'
                    };
                    const text = link.textContent.trim();
                    const icon = iconMap[text] || 'fa-link';
                    newLink.innerHTML = `<i class="fas ${icon}" style="width: 20px;"></i> ${text}`;
                    li.appendChild(newLink);
                    items.appendChild(li);

                    // Close menu on link click
                    newLink.addEventListener('click', () => this.close());
                }
            });

            // Footer with theme toggle
            const footer = document.createElement('div');
            footer.className = 'mobile-menu-footer';
            footer.style.cssText = `
                padding-top: 16px;
                border-top: 1px solid var(--border-color);
                display: flex;
                align-items: center;
                justify-content: space-between;
            `;
            footer.innerHTML = `
                <span style="color: var(--text-secondary); font-size: 14px;">Theme</span>
                <button class="theme-toggle-mobile" style="
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    border: none;
                    background: var(--bg-secondary);
                    color: var(--text-primary);
                    font-size: 18px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">
                    <i class="fas fa-moon"></i>
                </button>
            `;

            // Assemble menu
            menu.appendChild(closeBtn);
            menu.appendChild(header);
            menu.appendChild(items);
            menu.appendChild(footer);

            // Append to body
            document.body.appendChild(overlay);
            document.body.appendChild(menu);

            // Store references
            this.overlay = overlay;
            this.menu = menu;
            this.closeBtn = closeBtn;
            this.footerThemeBtn = footer.querySelector('.theme-toggle-mobile');

            // Theme toggle in mobile menu
            if (this.footerThemeBtn) {
                this.footerThemeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.themeManager?.toggleTheme();
                    const theme = document.documentElement.getAttribute('data-theme');
                    this.footerThemeBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
                });
            }

            // Update theme icon on load
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (this.footerThemeBtn) {
                this.footerThemeBtn.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            }

            // Listen for theme changes
            document.addEventListener('themeChanged', (e) => {
                if (this.footerThemeBtn) {
                    this.footerThemeBtn.innerHTML = e.detail.theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
                }
            });
        }

        setupEventListeners() {
            // Toggle button
            const toggleBtn = document.getElementById(this.toggleId);
            if (toggleBtn) {
                toggleBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.toggle();
                });
            }

            // Close button
            if (this.closeBtn) {
                this.closeBtn.addEventListener('click', () => this.close());
            }

            // Overlay click
            if (this.overlay) {
                this.overlay.addEventListener('click', () => this.close());
            }

            // Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            });
        }

        setupResizeHandler() {
            // Close menu on resize to desktop
            let resizeTimer;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => {
                    if (window.innerWidth > 768 && this.isOpen) {
                        this.close();
                    }
                }, 250);
            });
        }

        toggle() {
            if (this.isOpen) {
                this.close();
            } else {
                this.open();
            }
        }

        open() {
            if (!this.menu || !this.overlay) return;
            
            this.isOpen = true;
            this.menu.style.right = '0';
            this.overlay.style.opacity = '1';
            this.overlay.style.visibility = 'visible';
            document.body.style.overflow = 'hidden';

            // Animate items
            const items = this.menu.querySelectorAll('.mobile-nav-list li');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, 50 + (index * 50));
            });

            // Update toggle button
            const toggleBtn = document.getElementById(this.toggleId);
            if (toggleBtn) {
                toggleBtn.classList.add('active');
            }
        }

        close() {
            if (!this.menu || !this.overlay) return;
            
            this.isOpen = false;
            this.menu.style.right = '-320px';
            this.overlay.style.opacity = '0';
            this.overlay.style.visibility = 'hidden';
            document.body.style.overflow = '';

            // Reset items
            const items = this.menu.querySelectorAll('.mobile-nav-list li');
            items.forEach((item) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(20px)';
            });

            // Update toggle button
            const toggleBtn = document.getElementById(this.toggleId);
            if (toggleBtn) {
                toggleBtn.classList.remove('active');
            }
        }
    }

    // Initialize mobile navigation
    document.addEventListener('DOMContentLoaded', () => {
        // Check if mobile menu should be initialized
        const hasMobileToggle = document.getElementById('mobileToggle');
        if (hasMobileToggle) {
            window.mobileNav = new MobileNav({
                toggleId: 'mobileToggle'
            });
        }
    });

    // Add to main.js
    document.querySelectorAll('.service-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.getElementById('print-order');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            // Prevent default for all forms unless handled specifically
            if (!this.dataset.noPrevent) {
                e.preventDefault();
            }
        });
    });

})();