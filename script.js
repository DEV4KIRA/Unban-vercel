// Inline JavaScript
// Enhanced 3D effect on scroll
        document.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            const card = document.querySelector('.profile-card');
            const rotation = scrollPosition / 100;
            const translateY = Math.min(scrollPosition / 10, 20);
            
            card.style.transform = `perspective(1000px) rotateX(${rotation}deg) translateY(${translateY}px)`;
        });

        // Smooth reveal animation for elements
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        // Animate elements on scroll
        document.querySelectorAll('.profile-card, .comparison-section, .action-buttons').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });

