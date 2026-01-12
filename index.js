// JavaScript - main.js
document.addEventListener('DOMContentLoaded', function() {
    // Menu toggle
    const navMenu = document.querySelector('.nav__list');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Close menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            
            // Update active link
            navLinks.forEach(item => item.classList.remove('active-link'));
            link.classList.add('active-link');
        });
    });

    // Carousel functionality
    const carouselTrack = document.querySelector('.carousel__track');
    const prevBtn = document.querySelector('.carousel__btn.prev');
    const nextBtn = document.querySelector('.carousel__btn.next');
    const gameCards = document.querySelectorAll('.game__card');
    
    if (carouselTrack && gameCards.length > 0) {
        let currentIndex = 0;
        const cardWidth = gameCards[0].offsetWidth + 30; // Including gap
        const visibleCards = Math.floor(carouselTrack.parentElement.offsetWidth / cardWidth);
        const maxIndex = gameCards.length - visibleCards;
        
        function updateCarousel() {
            carouselTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateCarousel();
                }
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateCarousel();
                }
            });
        }
        
        // Handle window resize
        window.addEventListener('resize', () => {
            const newVisibleCards = Math.floor(carouselTrack.parentElement.offsetWidth / cardWidth);
            const newMaxIndex = gameCards.length - newVisibleCards;
            
            if (currentIndex > newMaxIndex) {
                currentIndex = Math.max(0, newMaxIndex);
                updateCarousel();
            }
        });
    }

    // Scroll to top
    const scrollUp = document.getElementById('scroll-up');
    
    function updateScrollUp() {
        if (window.scrollY >= 200) {
            scrollUp.classList.add('show-scroll');
        } else {
            scrollUp.classList.remove('show-scroll');
        }
    }
    
    window.addEventListener('scroll', updateScrollUp);
    updateScrollUp(); // Initial check
    
    scrollUp.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter__form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('.form__input');
            const submitBtn = this.querySelector('.form__btn');
            
            if (emailInput.value) {
                // Simulate submission
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="bx bx-check"></i> Suscrito!';
                submitBtn.style.background = '#27ca3f';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    emailInput.value = '';
                }, 3000);
            }
        });
    }

    // Terminal typing effect
    const terminalCursor = document.querySelector('.cursor');
    
    if (terminalCursor) {
        const commands = ['help', 'games', 'consoles', 'events', 'members'];
        let commandIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function typeCommand() {
            const currentCommand = commands[commandIndex];
            
            if (!isDeleting) {
                terminalCursor.textContent = currentCommand.substring(0, charIndex + 1) + '_';
                charIndex++;
                
                if (charIndex === currentCommand.length) {
                    isDeleting = true;
                    setTimeout(typeCommand, 1500);
                    return;
                }
            } else {
                terminalCursor.textContent = currentCommand.substring(0, charIndex - 1) + '_';
                charIndex--;
                
                if (charIndex === 0) {
                    isDeleting = false;
                    commandIndex = (commandIndex + 1) % commands.length;
                }
            }
            
            setTimeout(typeCommand, isDeleting ? 50 : 100);
        }
        
        setTimeout(typeCommand, 1000);
    }

    // Add hover effect to console cards
    const consoleCards = document.querySelectorAll('.console__card');
    
    consoleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.console__icon i');
            if (icon) {
                icon.style.transform = 'rotate(360deg)';
                icon.style.transition = 'transform 0.5s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.console__icon i');
            if (icon) {
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });

    // Add floating animation to badges
    const badges = document.querySelectorAll('.badge');
    
    badges.forEach((badge, index) => {
        badge.style.setProperty('--i', index);
        
        // Add random delay to create wave effect
        const randomDelay = Math.random() * 2;
        badge.style.animationDelay = `${randomDelay}s`;
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements
    const animateElements = document.querySelectorAll('.console__card, .game__card, .section__header');
    animateElements.forEach(el => observer.observe(el));

    // Glitch effect on title
    const glitchTitle = document.querySelector('.title__glitch');
    
    if (glitchTitle) {
        setInterval(() => {
            glitchTitle.style.textShadow = `
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 var(--secondary),
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 var(--accent)
            `;
        }, 100);
        
        setTimeout(() => {
            glitchTitle.style.textShadow = 'none';
        }, 500);
    }

    // Update active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveLink() {
        const scrollY = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight && navLink) {
                navLinks.forEach(link => link.classList.remove('active-link'));
                navLink.classList.add('active-link');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
});