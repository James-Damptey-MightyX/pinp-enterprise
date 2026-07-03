/**
 * Theme Management
 * Handles light/dark mode switching with professional Font Awesome icon
 */

(() => {
    'use strict';

    const THEME_KEY = 'pinp-theme';
    const html = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');

    // Get stored theme or system preference
    const getPreferredTheme = () => {
        const stored = localStorage.getItem(THEME_KEY);
        if (stored) return stored;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    // Apply theme with animation
    const applyTheme = (theme, animate = true) => {
        const currentTheme = html.getAttribute('data-theme');
        
        if (animate && toggleBtn) {
            // Animate icon rotation
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(180deg)';
                icon.style.opacity = '0.5';
                
                setTimeout(() => {
                    html.setAttribute('data-theme', theme);
                    localStorage.setItem(THEME_KEY, theme);
                    updateIcon(theme);
                    
                    icon.style.transform = 'rotate(0deg)';
                    icon.style.opacity = '1';
                }, 200);
            } else {
                html.setAttribute('data-theme', theme);
                localStorage.setItem(THEME_KEY, theme);
                updateIcon(theme);
            }
        } else {
            html.setAttribute('data-theme', theme);
            localStorage.setItem(THEME_KEY, theme);
            updateIcon(theme);
        }

        // Dispatch event for other scripts
        document.dispatchEvent(new CustomEvent('themeChanged', { 
            detail: { theme: theme } 
        }));
    };

    // Update icon appearance
    const updateIcon = (theme) => {
        if (!toggleBtn) return;
        const icon = toggleBtn.querySelector('i');
        if (!icon) return;

        // The icon itself doesn't change, but we can add a class
        // for additional styling if needed
        if (theme === 'dark') {
            toggleBtn.setAttribute('data-theme-state', 'dark');
        } else {
            toggleBtn.setAttribute('data-theme-state', 'light');
        }
    };

    // Toggle theme with animation
    const toggleTheme = () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        
        // Add ripple effect
        if (toggleBtn) {
            createRipple(toggleBtn);
        }
        
        applyTheme(next, true);
    };

    // Create ripple effect on button
    const createRipple = (button) => {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (rect.width / 2 - size / 2) + 'px';
        ripple.style.top = (rect.height / 2 - size / 2) + 'px';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    };

    // Initialize
    const init = () => {
        const theme = getPreferredTheme();
        applyTheme(theme, false);

        if (toggleBtn) {
            // Remove any existing listeners by cloning
            const newBtn = toggleBtn.cloneNode(true);
            toggleBtn.parentNode.replaceChild(newBtn, toggleBtn);
            
            // Add click listener
            newBtn.addEventListener('click', toggleTheme);
            
            // Update global reference
            window.themeToggle = newBtn;
        }

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem(THEME_KEY)) {
                applyTheme(e.matches ? 'dark' : 'light', true);
            }
        });

        console.log('✅ Theme system initialized with Font Awesome icon');
    };

    // Expose for other scripts
    window.themeManager = {
        applyTheme,
        toggleTheme,
        getPreferredTheme,
        current: () => html.getAttribute('data-theme')
    };

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();