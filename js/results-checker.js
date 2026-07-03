/**
 * Results Checker - UI Interactions
 * No backend functionality yet - only UI/UX
 */

(() => {
    'use strict';

    // ===== BUTTON CLICK HANDLERS (UI Only) =====
    const setupResultsButtons = () => {
        // Buy Checkers
        document.querySelectorAll('.results-btn[data-type]').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const type = this.dataset.type;
                const label = type === 'bece' ? 'BECE Checker' : 'WASSCE Checker';
                
                // Show feedback (UI only)
                showResultsNotification(`Processing purchase for ${label}...`, 'info');
                
                // Simulate purchase flow
                setTimeout(() => {
                    showResultsNotification(
                        `${label} purchase initiated. You'll receive a voucher via SMS/Email.`, 
                        'success'
                    );
                }, 1500);
            });
        });

        // Check Results
        document.querySelectorAll('.results-btn-small[data-type]').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const type = this.dataset.type;
                const labels = {
                    'bece-result': 'BECE Result',
                    'wassce-school': 'WASSCE (School) Result',
                    'wassce-private': 'WASSCE (Private) Result',
                    'placement': 'SHS Placement'
                };
                const label = labels[type] || 'Result';
                
                showResultsNotification(`Checking ${label}...`, 'info');
                
                setTimeout(() => {
                    showResultsNotification(
                        `Please enter your details to check ${label}.`, 
                        'success'
                    );
                }, 1000);
            });
        });

        // Retrieve Checker
        const retrieveBtn = document.querySelector('.results-btn-support[data-type="retrieve"]');
        if (retrieveBtn) {
            retrieveBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showResultsNotification('Retrieving your purchased checker...', 'info');
                
                setTimeout(() => {
                    showResultsNotification(
                        'Please check your SMS/Email for your checker details.', 
                        'success'
                    );
                }, 1500);
            });
        }

        // Contact Icons
        document.querySelectorAll('.contact-icon').forEach(icon => {
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                const isWhatsApp = this.classList.contains('whatsapp-icon');
                const message = isWhatsApp ? 
                    'Opening WhatsApp...' : 
                    'Calling support...';
                showResultsNotification(message, 'info');
            });
        });

        // ===== EXTERNAL LINKS =====
        const setupExternalLinks = () => {
            document.querySelectorAll('.external-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    const href = this.getAttribute('href');
                    
                    // If it's a valid external URL, show feedback and let it open
                    if (href && href.startsWith('http')) {
                        const title = this.querySelector('.external-link-title')?.textContent || 'Link';
                        showResultsNotification(`Opening ${title}...`, 'info');
                        // The link will open in new tab due to target="_blank"
                        return true;
                    }
                    
                    // Prevent default if no valid href
                    e.preventDefault();
                    showResultsNotification('Link not available yet.', 'error');
                });
            });
        };

    // ===== NOTIFICATION SYSTEM =====
    const showResultsNotification = (message, type = 'info') => {
        // Remove existing notifications
        const existing = document.querySelector('.results-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `results-notification results-notification-${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <div class="results-notification-content">
                <i class="fas ${icons[type] || icons.info}"></i>
                <span>${message}</span>
                <button class="results-notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);

        // Close button
        notification.querySelector('.results-notification-close').addEventListener('click', () => {
            notification.remove();
        });

        // Auto-remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('results-notification-hide');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    };

    // ===== ADD NOTIFICATION STYLES =====
    const addNotificationStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            .results-notification {
                position: fixed;
                bottom: 24px;
                right: 24px;
                z-index: 9999;
                padding: 16px 20px;
                border-radius: 14px;
                background: var(--bg-card);
                border: 1px solid var(--border-color);
                box-shadow: var(--shadow-lg);
                animation: resultsSlideUp 0.4s ease;
                max-width: 420px;
                min-width: 280px;
            }
            .results-notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
                font-weight: 500;
                font-size: 0.95rem;
            }
            .results-notification-content i:first-child {
                font-size: 20px;
            }
            .results-notification-content span {
                flex: 1;
                color: var(--text-primary);
            }
            .results-notification-close {
                background: none;
                border: none;
                color: var(--text-muted);
                cursor: pointer;
                padding: 4px 8px;
                border-radius: 6px;
                transition: all 0.3s ease;
                font-size: 16px;
            }
            .results-notification-close:hover {
                background: var(--bg-secondary);
                color: var(--text-primary);
            }
            .results-notification-success .results-notification-content i:first-child {
                color: var(--success);
            }
            .results-notification-error .results-notification-content i:first-child {
                color: var(--error);
            }
            .results-notification-info .results-notification-content i:first-child {
                color: var(--info);
            }
            .results-notification-hide {
                animation: resultsSlideDown 0.3s ease forwards;
            }
            @keyframes resultsSlideUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes resultsSlideDown {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(20px); }
            }
            @media (max-width: 480px) {
                .results-notification {
                    left: 16px;
                    right: 16px;
                    bottom: 16px;
                    min-width: auto;
                }
            }
        `;
        document.head.appendChild(style);
    };

    // ===== SCROLL REVEAL =====
    const setupScrollReveal = () => {
        const revealElements = document.querySelectorAll('.reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(el => observer.observe(el));
    };

    // ===== CARD HOVER ENHANCEMENTS =====
    const setupCardEffects = () => {
        document.querySelectorAll('.glass-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                // Add subtle glow
                this.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
        });
    };

    // ===== INIT =====
    const init = () => {
        addNotificationStyles();
        setupScrollReveal();
        setupCardEffects();
        setupResultsButtons();
        
        console.log('✅ Results Checker UI initialized');
        console.log('ℹ️ All buttons are UI-only. Backend functionality will be added later.');
    };

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();