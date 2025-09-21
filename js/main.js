/**
 * DenziCare - Main JavaScript
 * Modern, Accessible, Vanilla JavaScript
 */

(function() {
    'use strict';

    // Utility functions
    const utils = {
        // Smooth scroll to element
        scrollTo(element, offset = 0) {
            const elementTop = element.offsetTop - offset;
            window.scrollTo({
                top: elementTop,
                behavior: 'smooth'
            });
        },

        // Throttle function for performance
        throttle(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        // Debounce function for performance
        debounce(func, wait, immediate) {
            let timeout;
            return function() {
                const context = this, args = arguments;
                const later = function() {
                    timeout = null;
                    if (!immediate) func.apply(context, args);
                };
                const callNow = immediate && !timeout;
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
                if (callNow) func.apply(context, args);
            };
        },

        // Check if element is in viewport
        isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        },

        // Animate counter numbers
        animateCounter(element, target, duration = 2000) {
            const start = parseInt(element.textContent) || 0;
            const increment = (target - start) / (duration / 16);
            let current = start;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current).toLocaleString();
                }
            }, 16);
        },

        // Format phone number
        formatPhone(phone) {
            const cleaned = phone.replace(/\D/g, '');
            const match = cleaned.match(/^(\d{3})(\d{3})(\d{3})(\d{3})$/);
            if (match) {
                return `+${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
            }
            return phone;
        },

        // Validate email
        validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        },

        // Show notification
        showNotification(message, type = 'info', duration = 5000) {
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.innerHTML = `
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            `;

            document.body.appendChild(notification);

            // Add styles if not already added
            if (!document.querySelector('#notification-styles')) {
                const styles = document.createElement('style');
                styles.id = 'notification-styles';
                styles.textContent = `
                    .notification {
                        position: fixed;
                        top: 20px;
                        right: 20px;
                        background: white;
                        padding: 1rem 1.5rem;
                        border-radius: 0.75rem;
                        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                        z-index: 1000;
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        max-width: 400px;
                        animation: slideInRight 0.3s ease-out;
                    }
                    .notification-success { border-left: 4px solid #10b981; }
                    .notification-error { border-left: 4px solid #ef4444; }
                    .notification-warning { border-left: 4px solid #f59e0b; }
                    .notification-info { border-left: 4px solid #2563eb; }
                    .notification-close {
                        background: none;
                        border: none;
                        font-size: 1.5rem;
                        cursor: pointer;
                        color: #6b7280;
                    }
                    @keyframes slideInRight {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                `;
                document.head.appendChild(styles);
            }

            // Close button functionality
            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.addEventListener('click', () => {
                notification.remove();
            });

            // Auto remove
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, duration);
        }
    };

    // Header functionality
    const header = {
        element: document.getElementById('header'),
        
        init() {
            this.handleScroll();
            this.initMobileMenu();
            this.initDropdowns();
        },

        handleScroll() {
            const scrollHandler = utils.throttle(() => {
                if (window.scrollY > 100) {
                    this.element.classList.add('scrolled');
                } else {
                    this.element.classList.remove('scrolled');
                }
            }, 16);

            window.addEventListener('scroll', scrollHandler);
        },

        initMobileMenu() {
            const toggle = document.getElementById('mobileMenuToggle');
            const menu = document.getElementById('headerMenu');

            if (toggle && menu) {
                toggle.addEventListener('click', () => {
                    toggle.classList.toggle('active');
                    menu.classList.toggle('active');
                });

                // Close menu when clicking outside
                document.addEventListener('click', (e) => {
                    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
                        toggle.classList.remove('active');
                        menu.classList.remove('active');
                    }
                });

                // Close menu when pressing escape
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        toggle.classList.remove('active');
                        menu.classList.remove('active');
                    }
                });
            }
        },

        initDropdowns() {
            const dropdowns = document.querySelectorAll('.nav-dropdown');
            
            dropdowns.forEach(dropdown => {
                const toggle = dropdown.querySelector('.dropdown-toggle');
                const menu = dropdown.querySelector('.dropdown-menu');

                if (toggle && menu) {
                    // Handle keyboard navigation
                    toggle.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            dropdown.classList.toggle('active');
                        }
                    });

                    // Handle escape key
                    menu.addEventListener('keydown', (e) => {
                        if (e.key === 'Escape') {
                            dropdown.classList.remove('active');
                            toggle.focus();
                        }
                    });
                }
            });
        }
    };

    // Hero section functionality
    const hero = {
        init() {
            this.animateStats();
            this.initScrollIndicator();
        },

        animateStats() {
            const stats = document.querySelectorAll('.stat-number');
            let animated = false;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !animated) {
                        animated = true;
                        stats.forEach(stat => {
                            const text = stat.textContent;
                            const number = parseInt(text.replace(/\D/g, ''));
                            if (number) {
                                stat.textContent = '0';
                                utils.animateCounter(stat, number);
                            }
                        });
                    }
                });
            });

            stats.forEach(stat => observer.observe(stat));
        },

        initScrollIndicator() {
            const indicator = document.querySelector('.hero-scroll-indicator');
            if (indicator) {
                indicator.addEventListener('click', () => {
                    const servicesSection = document.getElementById('services');
                    if (servicesSection) {
                        utils.scrollTo(servicesSection, 100);
                    }
                });
            }
        }
    };

    // Form handling
    const forms = {
        init() {
            this.initQuickBooking();
            this.initNewsletter();
            this.initFormValidation();
        },

        initQuickBooking() {
            const form = document.getElementById('quickBookingForm');
            if (form) {
                form.addEventListener('submit', this.handleQuickBooking.bind(this));

                // Set minimum date to today
                const dateInput = form.querySelector('#date');
                if (dateInput) {
                    const today = new Date().toISOString().split('T')[0];
                    dateInput.min = today;
                }

                // Format phone input
                const phoneInput = form.querySelector('#phone');
                if (phoneInput) {
                    phoneInput.addEventListener('input', (e) => {
                        e.target.value = utils.formatPhone(e.target.value);
                    });
                }
            }
        },

        initNewsletter() {
            const form = document.getElementById('newsletterForm');
            if (form) {
                form.addEventListener('submit', this.handleNewsletter.bind(this));
            }
        },

        async handleQuickBooking(e) {
            e.preventDefault();
            const form = e.target;
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // Basic validation
            if (!data.service || !data.date || !data.name || !data.phone) {
                utils.showNotification('Prosím vyplňte všechna povinná pole.', 'error');
                return;
            }

            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Odesílám...</span>';
            submitBtn.disabled = true;

            try {
                // Here you would normally send data to your backend
                await this.simulateBookingSubmission(data);
                
                utils.showNotification('Objednávka byla úspěšně odeslána! Brzy vás budeme kontaktovat.', 'success');
                form.reset();
                
                // Redirect to booking page for full process
                setTimeout(() => {
                    window.location.href = 'objednani.html';
                }, 2000);
                
            } catch (error) {
                utils.showNotification('Došlo k chybě při odesílání. Zkuste to prosím znovu.', 'error');
                console.error('Booking error:', error);
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        },

        async handleNewsletter(e) {
            e.preventDefault();
            const form = e.target;
            const email = form.querySelector('input[type="email"]').value;

            if (!utils.validateEmail(email)) {
                utils.showNotification('Prosím zadejte platnou emailovou adresu.', 'error');
                return;
            }

            try {
                await this.simulateNewsletterSubscription(email);
                utils.showNotification('Děkujeme za přihlášení k odběru novinek!', 'success');
                form.reset();
            } catch (error) {
                utils.showNotification('Došlo k chybě při přihlašování. Zkuste to prosím znovu.', 'error');
            }
        },

        simulateBookingSubmission(data) {
            return new Promise((resolve) => {
                // Simulate API call
                setTimeout(() => {
                    console.log('Booking data:', data);
                    resolve();
                }, 1500);
            });
        },

        simulateNewsletterSubscription(email) {
            return new Promise((resolve) => {
                // Simulate API call
                setTimeout(() => {
                    console.log('Newsletter subscription:', email);
                    resolve();
                }, 1000);
            });
        },

        initFormValidation() {
            const inputs = document.querySelectorAll('input, select, textarea');
            
            inputs.forEach(input => {
                input.addEventListener('blur', this.validateField);
                input.addEventListener('input', this.clearFieldError);
            });
        },

        validateField(e) {
            const field = e.target;
            const value = field.value.trim();
            
            // Remove existing error state
            field.classList.remove('error');
            
            let isValid = true;
            let errorMessage = '';

            // Required field validation
            if (field.hasAttribute('required') && !value) {
                isValid = false;
                errorMessage = 'Toto pole je povinné.';
            }

            // Email validation
            if (field.type === 'email' && value && !utils.validateEmail(value)) {
                isValid = false;
                errorMessage = 'Prosím zadejte platnou emailovou adresu.';
            }

            // Phone validation
            if (field.type === 'tel' && value && !/^\+420\s\d{3}\s\d{3}\s\d{3}$/.test(value)) {
                isValid = false;
                errorMessage = 'Prosím zadejte platné telefonní číslo.';
            }

            if (!isValid) {
                field.classList.add('error');
                this.showFieldError(field, errorMessage);
            }

            return isValid;
        },

        clearFieldError(e) {
            const field = e.target;
            field.classList.remove('error');
            const errorElement = field.parentNode.querySelector('.field-error');
            if (errorElement) {
                errorElement.remove();
            }
        },

        showFieldError(field, message) {
            const existingError = field.parentNode.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }

            const errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.textContent = message;
            errorElement.style.cssText = `
                color: #ef4444;
                font-size: 0.875rem;
                margin-top: 0.25rem;
                display: block;
            `;

            field.parentNode.appendChild(errorElement);
        }
    };

    // Testimonials slider
    const testimonials = {
        currentSlide: 0,
        slides: [],
        dots: [],

        init() {
            this.slides = document.querySelectorAll('.testimonial-card');
            this.dots = document.querySelectorAll('.dot');
            
            if (this.slides.length === 0) return;

            this.initControls();
            this.autoPlay();
        },

        initControls() {
            const prevBtn = document.getElementById('testimonialPrev');
            const nextBtn = document.getElementById('testimonialNext');

            if (prevBtn) prevBtn.addEventListener('click', () => this.prevSlide());
            if (nextBtn) nextBtn.addEventListener('click', () => this.nextSlide());

            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') this.prevSlide();
                if (e.key === 'ArrowRight') this.nextSlide();
            });
        },

        goToSlide(index) {
            this.currentSlide = index;
            this.updateSlider();
        },

        nextSlide() {
            this.currentSlide = (this.currentSlide + 1) % this.slides.length;
            this.updateSlider();
        },

        prevSlide() {
            this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
            this.updateSlider();
        },

        updateSlider() {
            // Update dots
            this.dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === this.currentSlide);
            });

            // For mobile, you might want to add transform logic here
            // This is a simplified version assuming CSS Grid handles the display
        },

        autoPlay() {
            setInterval(() => {
                if (!document.hidden) { // Don't auto-play when tab is hidden
                    this.nextSlide();
                }
            }, 5000);
        }
    };

    // Smooth scroll for anchor links
    const smoothScroll = {
        init() {
            document.addEventListener('click', (e) => {
                if (e.target.matches('a[href^="#"]')) {
                    e.preventDefault();
                    const href = e.target.getAttribute('href');
                    const target = document.querySelector(href);
                    
                    if (target) {
                        utils.scrollTo(target, 100);
                    }
                }
            });
        }
    };

    // Lazy loading for images
    const lazyLoading = {
        init() {
            const images = document.querySelectorAll('img[data-src]');
            
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    };

    // Performance monitoring
    const performance = {
        init() {
            // Monitor Core Web Vitals
            this.measureCLS();
            this.measureFID();
            this.measureLCP();
        },

        measureCLS() {
            let clsValue = 0;
            let clsEntries = [];

            const observer = new PerformanceObserver((entryList) => {
                for (const entry of entryList.getEntries()) {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                        clsEntries.push(entry);
                    }
                }
            });

            observer.observe({ type: 'layout-shift', buffered: true });
        },

        measureFID() {
            const observer = new PerformanceObserver((entryList) => {
                for (const entry of entryList.getEntries()) {
                    console.log('FID:', entry.processingStart - entry.startTime);
                }
            });

            observer.observe({ type: 'first-input', buffered: true });
        },

        measureLCP() {
            const observer = new PerformanceObserver((entryList) => {
                const entries = entryList.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP:', lastEntry.startTime);
            });

            observer.observe({ type: 'largest-contentful-paint', buffered: true });
        }
    };

    // Accessibility enhancements
    const accessibility = {
        init() {
            this.initFocusManagement();
            this.initScreenReader();
            this.initKeyboardNavigation();
        },

        initFocusManagement() {
            // Add focus indicators for keyboard users
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    document.body.classList.add('using-keyboard');
                }
            });

            document.addEventListener('mousedown', () => {
                document.body.classList.remove('using-keyboard');
            });
        },

        initScreenReader() {
            // Add screen reader announcements for dynamic content
            const announceToScreenReader = (message) => {
                const announcement = document.createElement('div');
                announcement.setAttribute('aria-live', 'polite');
                announcement.setAttribute('aria-atomic', 'true');
                announcement.className = 'sr-only';
                announcement.textContent = message;
                
                document.body.appendChild(announcement);
                
                setTimeout(() => {
                    document.body.removeChild(announcement);
                }, 1000);
            };

            // Export for use in other modules
            window.announceToScreenReader = announceToScreenReader;
        },

        initKeyboardNavigation() {
            // Ensure all interactive elements are keyboard accessible
            const interactiveElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]');
            
            interactiveElements.forEach(element => {
                if (!element.hasAttribute('tabindex') && element.tagName !== 'INPUT' && element.tagName !== 'SELECT' && element.tagName !== 'TEXTAREA') {
                    element.setAttribute('tabindex', '0');
                }
            });
        }
    };

    // Initialize everything when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        header.init();
        hero.init();
        forms.init();
        testimonials.init();
        smoothScroll.init();
        lazyLoading.init();
        performance.init();
        accessibility.init();

        // Add loading complete class to body
        document.body.classList.add('loaded');
        
        console.log('DenziCare website initialized successfully');
    });

    // Handle page visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            console.log('Page hidden - pausing animations');
        } else {
            console.log('Page visible - resuming animations');
        }
    });

    // Service worker registration for offline functionality
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful');
                })
                .catch(error => {
                    console.log('ServiceWorker registration failed');
                });
        });
    }

    // Export utilities for use in other scripts
    window.DenziCareUtils = utils;

})();