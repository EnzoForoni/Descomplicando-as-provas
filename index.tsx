document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isOpen) {
                    item.classList.add('active');
                }
            });
        }
    });

    // Back to top button logic
    const backToTop = document.querySelector('.back-to-top');

    const smoothScrollToTop = (duration) => {
        const startPosition = window.pageYOffset;
        const distance = -startPosition;
        let startTime = null;

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };

        const easeInOutQuad = (t, b, c, d) => {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        };

        requestAnimationFrame(animation);
    };

    if (backToTop) {
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            smoothScrollToTop(800); // scroll to top over 800ms
        });
    }

    // Price Animation Function
    const animatePrice = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Calculate value for countdown
            const currentValue = start - (progress * (start - end));
            element.textContent = `R$ ${currentValue.toFixed(2).replace('.', ',')}`;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Ensure the final value is exactly the end value
                element.textContent = `R$ ${end.toFixed(2).replace('.', ',')}`;
            }
        };
        window.requestAnimationFrame(step);
    };

    // Reusable Carousel Logic
    const initCarousel = (containerSelector: string) => {
        const container = document.querySelector<HTMLElement>(containerSelector);
        if (!container) return;
        
        const grid = container.querySelector<HTMLElement>('.carousel-track');
        if (!grid) return;

        const cards = Array.from(grid.querySelectorAll<HTMLElement>('.area-card, .testimonial-card'));
        if (cards.length === 0) return;

        const originalCardCount = cards.length;
        let currentIndex = 0;
        const transitionTime = 1000;
        const intervalTime = 4000;

        // Clone all original cards to append for a seamless loop
        cards.forEach(card => {
            const clone = card.cloneNode(true) as HTMLElement;
            clone.setAttribute('aria-hidden', 'true');
            grid.appendChild(clone);
        });
        
        const slideNext = () => {
            currentIndex++;
            grid.style.transition = `transform ${transitionTime}ms ease-in-out`;
            
            // Recalculate width and gap each time in case of resize
            const cardWidth = cards[0].offsetWidth;
            const gap = parseFloat(window.getComputedStyle(grid).getPropertyValue('gap')) || 30;
            const offset = currentIndex * (cardWidth + gap);
            
            grid.style.transform = `translateX(-${offset}px)`;
        };

        grid.addEventListener('transitionend', () => {
            if (currentIndex >= originalCardCount) {
                grid.style.transition = 'none';
                currentIndex = 0;
                grid.style.transform = 'translateX(0)';
            }
        });

        setInterval(slideNext, intervalTime);
    };

    initCarousel('.knowledge-areas');
    initCarousel('.testimonials');


    // On-Scroll Animation Logic
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');

                    // Check for and trigger the price animation
                    const priceElement = entry.target.querySelector('#price-animation');
                    if (priceElement) {
                        animatePrice(priceElement, 300, 21.97, 3000); // Animate from 300 to 21.97 over 3 seconds
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1 // Trigger when 10% of the element is visible
        });

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }
});