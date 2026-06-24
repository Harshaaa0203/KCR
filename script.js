/**
 * KCR VALIDATIONS - Dynamic Interactive Script
 * Features: Lerp Custom Cursor, 3D Tilt Effect, Intersection Observers, Form Handling
 * Author: Antigravity Code Assistant
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Touch Device Detection
       ========================================================================== */
    const isTouchDevice = () => {
        return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0));
    };

    /* ==========================================================================
       2. Hero Image 3D Parallax Tilt Effect
       ========================================================================== */
    const heroImageContainer = document.getElementById('hero-image-container');
    const heroImage = document.getElementById('hero-img');
    
    if (heroImageContainer && heroImage && !isTouchDevice()) {
        heroImageContainer.addEventListener('mousemove', (e) => {
            const rect = heroImageContainer.getBoundingClientRect();
            
            // Mouse position relative to container
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Convert to values between -10 and 10 degrees
            const rotateX = ((rect.height / 2) - y) / 12;
            const rotateY = -( ((rect.width / 2) - x) / 12 );
            
            heroImageContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            heroImage.style.transform = `scale(1.04) translateZ(20px)`;
        });
        
        heroImageContainer.addEventListener('mouseleave', () => {
            heroImageContainer.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
            heroImage.style.transform = 'scale(1) translateZ(0)';
        });
    }

    /* ==========================================================================
       3. Header Scroll Effect & Active States (Scrollspy)
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scrollspy navigation highlight
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger near middle of screen
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    /* ==========================================================================
       4. Mobile Navigation Menu Toggle
       ========================================================================== */
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburgerMenu && navMenu) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       5. Stats Incremental Counter Animation
       ========================================================================== */
    const statsBar = document.getElementById('stats-bar');
    const statValues = document.querySelectorAll('.stat-value');
    let countersAnimated = false;
    
    const animateCounters = () => {
        statValues.forEach(stat => {
            const targetStr = stat.getAttribute('data-target');
            const target = parseInt(targetStr, 10);
            const duration = 2000; // Animation duration in milliseconds
            const startTime = performance.now();
            const plusSuffix = targetStr.includes('+') || stat.innerText.includes('+') ? '+' : '';
            
            const count = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic progression
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(easeProgress * target);
                
                stat.innerText = currentValue + plusSuffix;
                
                if (progress < 1) {
                    requestAnimationFrame(count);
                } else {
                    stat.innerText = target + plusSuffix;
                }
            };
            requestAnimationFrame(count);
        });
    };
    
    if (statsBar) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                    statsObserver.unobserve(statsBar);
                }
            });
        }, { threshold: 0.2 });
        
        statsObserver.observe(statsBar);
    }

    /* ==========================================================================
       6. Technical Calibration Dial Idle Wobble
       ========================================================================== */
    const needle = document.querySelector('.needle-anim');
    if (needle) {
        // Minor dynamic mouse interactions with calibration needle if mouse is near
        document.addEventListener('mousemove', (e) => {
            const dial = document.querySelector('.calibration-svg');
            if (dial) {
                const rect = dial.getBoundingClientRect();
                const dialX = rect.left + rect.width / 2;
                const dialY = rect.top + rect.height / 2;
                
                const distance = Math.hypot(e.clientX - dialX, e.clientY - dialY);
                
                // If cursor is within 200px of calibration dial, wobble needle based on proximity
                if (distance < 200) {
                    const ratio = (200 - distance) / 200;
                    const wobble = Math.sin(Date.now() / 150) * 20 * ratio;
                    needle.style.transform = `rotate(${wobble}deg)`;
                } else {
                    needle.style.transform = '';
                }
            }
        });
    }

    /* ==========================================================================
       7. Inquiry Form Handling (FormSubmit AJAX Integration)
       ========================================================================== */
    const inquiryForm = document.getElementById('inquiry-form');
    const successMsg = document.getElementById('form-success-msg');
    const errorMsg = document.getElementById('form-error-msg');
    const submitBtn = document.getElementById('btn-submit-inquiry');
    
    if (inquiryForm && submitBtn) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Hide previous messages
            successMsg.style.display = 'none';
            errorMsg.style.display = 'none';
            
            // Show loading state
            const originalBtnText = submitBtn.innerText;
            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending Inquiry...';
            
            // Fetch inputs
            const formData = {
                name: document.getElementById('form-name').value,
                company: document.getElementById('form-company').value || 'N/A',
                email: document.getElementById('form-email').value,
                phone: document.getElementById('form-phone').value,
                service: document.getElementById('form-service').value,
                message: document.getElementById('form-message').value,
                _subject: `New KCR Validations Inquiry: ${document.getElementById('form-service').value} from ${document.getElementById('form-name').value}`,
                _captcha: "false" // Disables recaptcha for direct AJAX submissions
            };
            
            // Post data to FormSubmit API endpoint
            fetch('https://formsubmit.co/ajax/kcrvalidations@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            .then(response => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error('Network response was not ok.');
            })
            .then(data => {
                submitBtn.disabled = false;
                submitBtn.innerText = originalBtnText;
                
                // Show success feedback with activation reminder
                successMsg.innerText = "Inquiry sent! If this is your first time, check your inbox (kcrvalidations@gmail.com) and click the FormSubmit activation link.";
                successMsg.style.display = 'block';
                inquiryForm.reset();
                
                // Auto scroll to success message
                successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Hide message after 10 seconds and restore original text
                setTimeout(() => {
                    successMsg.style.opacity = '0';
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                        successMsg.style.opacity = '1';
                        successMsg.innerText = "Thank you! Your message has been sent successfully. We will get back to you shortly.";
                    }, 500);
                }, 10000);
            })
            .catch(error => {
                console.error('Submission Error:', error);
                submitBtn.disabled = false;
                submitBtn.innerText = originalBtnText;
                
                errorMsg.innerText = 'Oops! Something went wrong. Please try again.';
                errorMsg.style.display = 'block';
                errorMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
        });
    }

    /* ==========================================================================
       8. Interactive Email Options Modal
       ========================================================================== */
    const emailModal = document.getElementById('email-modal');
    const emailModalClose = document.getElementById('email-modal-close');
    const gmailBtn = document.getElementById('email-opt-gmail');
    const defaultBtn = document.getElementById('email-opt-default');
    const copyBtn = document.getElementById('email-opt-copy');
    const copyText = document.getElementById('email-copy-text');

    const emailAddress = "kcrvalidations@gmail.com";

    const openEmailModal = (subject) => {
        if (!emailModal) return;

        // Build URLs
        const subjectParam = subject ? encodeURIComponent(subject) : '';
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}${subjectParam ? '&su=' + subjectParam : ''}`;
        const defaultMailto = `mailto:${emailAddress}${subjectParam ? '?subject=' + subjectParam : ''}`;

        // Set attributes
        if (gmailBtn) gmailBtn.href = gmailUrl;
        if (defaultBtn) defaultBtn.href = defaultMailto;

        // Open modal
        emailModal.classList.add('active');
        emailModal.setAttribute('aria-hidden', 'false');
    };

    const closeEmailModal = () => {
        if (!emailModal) return;
        emailModal.classList.remove('active');
        emailModal.setAttribute('aria-hidden', 'true');
        
        // Reset copy button text
        if (copyText) {
            copyText.innerText = "Copy Email Address";
        }
    };

    // Dynamically intercept all mailto links on the page except the modal's default app button
    document.addEventListener('click', (e) => {
        const mailLink = e.target.closest('a[href^="mailto:"]');
        if (mailLink) {
            // Let the modal's mail button execute normally to open the default mail client
            if (mailLink.id === 'email-opt-default') {
                return;
            }
            
            e.preventDefault();
            
            let subject = '';
            const href = mailLink.getAttribute('href') || '';
            const subjectMatch = href.match(/[?&]subject=([^&]+)/);
            if (subjectMatch && subjectMatch[1]) {
                subject = decodeURIComponent(subjectMatch[1]);
            }
            
            openEmailModal(subject);
        }
    });

    // Close modal triggers
    if (emailModalClose) {
        emailModalClose.addEventListener('click', closeEmailModal);
    }

    if (emailModal) {
        emailModal.addEventListener('click', (e) => {
            if (e.target === emailModal) {
                closeEmailModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && emailModal && emailModal.classList.contains('active')) {
            closeEmailModal();
        }
    });

    // Copy to clipboard
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(emailAddress).then(() => {
                if (copyText) {
                    copyText.innerText = "Copied to Clipboard! ✓";
                    setTimeout(() => {
                        copyText.innerText = "Copy Email Address";
                    }, 2000);
                }
            }).catch(err => {
                console.error('Could not copy email: ', err);
                if (copyText) {
                    copyText.innerText = "Error Copying!";
                    setTimeout(() => {
                        copyText.innerText = "Copy Email Address";
                    }, 2000);
                }
            });
        });
    }

    /* ==========================================================================
       8b. Interactive Contact Options Modal (Call / WhatsApp)
       ========================================================================== */
    const contactModal = document.getElementById('contact-modal');
    const contactModalClose = document.getElementById('contact-modal-close');
    const contactOptCopy = document.getElementById('contact-opt-copy');
    const contactCopyText = document.getElementById('contact-copy-text');
    const contactPhoneRaw = "+919964183456";

    const openContactModal = () => {
        if (!contactModal) return;
        contactModal.classList.add('active');
        contactModal.setAttribute('aria-hidden', 'false');
    };

    const closeContactModal = () => {
        if (!contactModal) return;
        contactModal.classList.remove('active');
        contactModal.setAttribute('aria-hidden', 'true');
        
        // Reset copy button text
        if (contactCopyText) {
            contactCopyText.innerText = "Copy Phone Number";
        }
    };

    // Intercept clicks on specific WhatsApp & Contact links
    const contactWhatsappLink = document.getElementById('contact-whatsapp-link');
    const footerWaClick = document.getElementById('footer-wa-click');

    if (contactWhatsappLink) {
        contactWhatsappLink.addEventListener('click', (e) => {
            e.preventDefault();
            openContactModal();
        });
    }

    if (footerWaClick) {
        footerWaClick.addEventListener('click', (e) => {
            e.preventDefault();
            openContactModal();
        });
    }

    // Close modal triggers
    if (contactModalClose) {
        contactModalClose.addEventListener('click', closeContactModal);
    }

    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                closeContactModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contactModal && contactModal.classList.contains('active')) {
            closeContactModal();
        }
    });

    // Copy phone to clipboard
    if (contactOptCopy) {
        contactOptCopy.addEventListener('click', () => {
            navigator.clipboard.writeText(contactPhoneRaw).then(() => {
                if (contactCopyText) {
                    contactCopyText.innerText = "Copied to Clipboard! ✓";
                    setTimeout(() => {
                        contactCopyText.innerText = "Copy Phone Number";
                    }, 2000);
                }
            }).catch(err => {
                console.error('Could not copy phone number: ', err);
                if (contactCopyText) {
                    contactCopyText.innerText = "Error Copying!";
                    setTimeout(() => {
                        contactCopyText.innerText = "Copy Phone Number";
                    }, 2000);
                }
            });
        });
    }

    /* ==========================================================================
       9. Floating Theme Selector & Dark/Light Mode
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themePopupMenu = document.getElementById('theme-popup-menu');
    const themeMenuItems = document.querySelectorAll('.theme-menu-item');
    
    if (themeToggleBtn && themePopupMenu && themeMenuItems.length) {
        const themeIcons = {
            light: `<svg class="theme-icon-current" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="5"></circle>
                        <line x1="12" y1="1" x2="12" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="23"></line>
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                        <line x1="1" y1="12" x2="3" y2="12"></line>
                        <line x1="21" y1="12" x2="23" y2="12"></line>
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                    </svg>`,
            dark: `<svg class="theme-icon-current" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                       <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                   </svg>`,
            system: `<svg class="theme-icon-current" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                        <line x1="8" y1="21" x2="16" y2="21"></line>
                        <line x1="12" y1="17" x2="12" y2="21"></line>
                     </svg>`
        };

        const getSystemTheme = () => {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        };

        const updateThemeUI = (themeVal, actualTheme) => {
            // Update active state in menu items
            themeMenuItems.forEach(item => {
                if (item.getAttribute('data-theme-value') === themeVal) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
            
            // Update main button icon based on selection
            themeToggleBtn.innerHTML = themeIcons[themeVal];
        };

        const applyTheme = (themeVal) => {
            let targetTheme = themeVal;
            if (themeVal === 'system') {
                targetTheme = getSystemTheme();
            }
            
            document.documentElement.setAttribute('data-theme', targetTheme);
            updateThemeUI(themeVal, targetTheme);
        };

        // Initialize theme UI states
        const savedTheme = localStorage.getItem('theme') || 'system';
        applyTheme(savedTheme);

        // Toggle popup menu
        themeToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = themePopupMenu.classList.toggle('active');
            themeToggleBtn.setAttribute('aria-expanded', isOpen);
        });

        // Menu item selection
        themeMenuItems.forEach(item => {
            item.addEventListener('click', () => {
                const themeVal = item.getAttribute('data-theme-value');
                localStorage.setItem('theme', themeVal);
                applyTheme(themeVal);
                themePopupMenu.classList.remove('active');
                themeToggleBtn.setAttribute('aria-expanded', 'false');
            });
        });

        // Close popup when clicking outside
        document.addEventListener('click', (e) => {
            if (!themeToggleBtn.contains(e.target) && !themePopupMenu.contains(e.target)) {
                themePopupMenu.classList.remove('active');
                themeToggleBtn.setAttribute('aria-expanded', 'false');
            }
        });

        // Listen for system preference changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
            const currentPref = localStorage.getItem('theme') || 'system';
            if (currentPref === 'system') {
                applyTheme('system');
            }
        });
    }
});
