/* =====================================================
   Agricultural Waste Management Website JavaScript
   Interactive Features, Animations & Functionality
   ===================================================== */

// ========== DOM Elements ==========
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const themeToggle = document.getElementById('themeToggle');
const scrollProgress = document.getElementById('scrollProgress');
const loadingScreen = document.getElementById('loadingScreen');
const contactForm = document.getElementById('contactForm');
const languageSelect = document.getElementById('languageSelect');

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize language
    initializeLanguage();
    
    // Initialize theme
    initializeTheme();
    
    // Hide loading screen
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }, 2500);
    
    // Add scroll event listeners
    addScrollListeners();
    
    // Initialize animations
    initializeScrollAnimations();
    
    // Initialize form
    initializeContactForm();
    
    // Initialize counters
    initializeCounters();
    
    // Initialize 3D effects
    initialize3DEffects();
});

// ========== Theme Toggle (Dark/Light/Navy Mode) ==========
function initializeTheme() {
    // Check localStorage for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleIcon(savedTheme);
    
    // Theme toggle click event - cycles through dark, light, navy
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme;
            
            if (currentTheme === 'dark') {
                newTheme = 'light';
            } else if (currentTheme === 'light') {
                newTheme = 'navy';
            } else {
                newTheme = 'dark';
            }
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleIcon(newTheme);
        });
    }
}

function updateThemeToggleIcon(theme) {
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (icon) {
            if (theme === 'light') {
                icon.className = 'fas fa-moon';
            } else if (theme === 'navy') {
                icon.className = 'fas fa-star';
            } else {
                icon.className = 'fas fa-sun';
            }
        }
    }
}

// ========== Language Initialization ==========
function initializeLanguage() {
    if (languageSelect) {
        // Set current language in selector
        const currentLang = getCurrentLanguage();
        languageSelect.value = currentLang;
        
        // Change language event listener
        languageSelect.addEventListener('change', (e) => {
            const selectedLang = e.target.value;
            setLanguage(selectedLang);
            translatePage(selectedLang);
        });
    }
    
    // Translate on page load
    translatePage(getCurrentLanguage());
}

// Translate all elements with data-translate attribute
function translatePage(lang) {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        const translatedText = t(key, lang);
        
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = translatedText;
        } else {
            element.textContent = translatedText;
        }
    });
}

// ========== 3D Effects Initialization ==========
function initialize3DEffects() {
    // Add 3D hover effect to cards
    const cards = document.querySelectorAll('.intro-card, .waste-card, .util-card, .tech-card, .team-member, .initiative-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', handle3DCardHover);
        card.addEventListener('mouseleave', reset3DCard);
    });
    
    // Add parallax effect to background elements
    addParallaxEffect();
}

// 3D Card Hover Handler
function handle3DCardHover(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    card.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.3)`;
}

// Reset 3D Card
function reset3DCard(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    card.style.boxShadow = '';
}

// Add parallax effect
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Parallax background
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Parallax particles
        const particles = document.querySelector('.particles');
        if (particles) {
            particles.style.transform = `translateY(${scrolled * 0.3}px) translateX(${Math.sin(scrolled * 0.01) * 20}px)`;
        }
    });
}

// ========== Hamburger Menu ==========
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when a link is clicked
if (navMenu) {
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ========== Scroll Progress Bar ==========
function addScrollListeners() {
    window.addEventListener('scroll', () => {
        // Update scroll progress
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }
        
        // Update navbar on scroll
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// ========== Scroll Reveal Animations ==========
function initializeScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-animate');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `slideInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
                entry.target.style.animationDelay = entry.target.style.getPropertyValue('--delay') || '0s';
            }
        });
    }, observerOptions);
    
    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// ========== Animated Counters ==========
function initializeCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element, target) {
    const increment = target / 100;
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// ========== Read More / Show More Functionality ==========
function toggleDetails(button) {
    const card = button.closest('.waste-card');
    card.classList.toggle('expanded');
    
    if (card.classList.contains('expanded')) {
        button.innerHTML = 'Show Less <i class="fas fa-chevron-down"></i>';
    } else {
        button.innerHTML = 'Read More <i class="fas fa-chevron-down"></i>';
    }
}

// Gallery / lightbox removed per user request

// ========== Contact Form ==========
function initializeContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Validate
            if (name && email && message) {
                // Show success message
                const button = this.querySelector('button');
                const originalText = button.innerHTML;
                button.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                button.style.pointerEvents = 'none';
                
                // Reset form
                this.reset();
                
                // Restore button after 3 seconds
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.style.pointerEvents = 'auto';
                }, 3000);
                
                // Log data (in production, send to server)
                console.log('Form Data:', { name, email, message });
            }
        });
    }
}

// ========== Smooth Scroll Enhancement ==========
// This ensures smooth scrolling with proper behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ========== Typing Animation (Optional feature) ==========
function typeText(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';
    
    const type = () => {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    };
    
    type();
}

// ========== Floating Particles Animation ==========
function createParticles() {
    const particleContainer = document.querySelector('.particles');
    
    if (particleContainer) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 5 + 2}px;
                height: ${Math.random() * 5 + 2}px;
                background: rgba(241, 226, 209, ${Math.random() * 0.5 + 0.2});
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float ${Math.random() * 4 + 3}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            particleContainer.appendChild(particle);
        }
    }
}

// Call on page load
window.addEventListener('load', createParticles);

// ========== Parallax Effect on Hero ==========
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-background');
    if (hero) {
        const scrolled = window.scrollY;
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ========== Mobile Responsive Menu Close on Click Outside ==========
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});

// ========== Prevent Body Scroll on Mobile Menu Open ==========
function updateBodyScroll() {
    if (navMenu && navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

if (navToggle) {
    navToggle.addEventListener('click', updateBodyScroll);
}

// ========== Print Current Year in Footer ==========
window.addEventListener('load', () => {
    const year = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p:last-child');
    if (footerText) {
        footerText.innerHTML = `&copy; ${year} AdityaWeb. All rights reserved. | Transforming Agricultural Waste into Sustainable Future`;
    }
});

// ========== Utility: Debounce Function ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== Window Resize Handler ==========
const handleResize = debounce(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}, 250);

window.addEventListener('resize', handleResize);

// ========== Add Animation for Circular Progress ==========
document.addEventListener('DOMContentLoaded', () => {
    const progressFills = document.querySelectorAll('.progress-fill');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'none';
                setTimeout(() => {
                    entry.target.style.animation = 'progress 2s ease forwards';
                }, 100);
            }
        });
    }, observerOptions);
    
    progressFills.forEach(fill => observer.observe(fill));
});

// ========== Log Page Load Performance ==========
window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page loaded in: ' + pageLoadTime + 'ms');
});

// ========== Intersection Observer for Lazy Loading ==========
// This can be used for lazy loading images in the future
const lazyLoadObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.classList.add('loaded');
                lazyLoadObserver.unobserve(img);
            }
        }
    });
});

// Observe all lazy images
document.querySelectorAll('img[data-src]').forEach(img => {
    lazyLoadObserver.observe(img);
});

// ========== Add Event Listeners for All Buttons ==========
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Add ripple animation
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            left: ${x}px;
            top: ${y}px;
        `;
        this.appendChild(ripple);
        
        // Add 3D press effect
        this.style.transform = 'perspective(600px) rotateX(5deg) scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        setTimeout(() => ripple.remove(), 600);
    });
    
    // Add hover effect
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) perspective(600px) rotateX(-5deg)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Add ripple animation to stylesheet dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== Sticky Navigation Enhancement ==========
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY;
    
    if (scrollTop > lastScrollTop) {
        // Scroll down
        navbar.style.transform = 'translateY(0)';
    } else {
        // Scroll up
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

// ========== Export Functions for Global Access ==========
window.toggleDetails = toggleDetails;


// ========== Page Visibility Handler ==========
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page is hidden');
    } else {
        console.log('Page is visible');
    }
});

// ========== Console Messages ==========
console.log('%cWelcome to AdityaWeb!', 'color: #F1E2D1; font-size: 20px; font-weight: bold;');
console.log('%cTransforming Agricultural Waste into Sustainable Resources for a Greener Future.', 'color: #CFAFA0; font-size: 14px;');
console.log('%cVersion 1.0 | Created for B.Tech Students', 'color: #810B38; font-size: 12px;');
