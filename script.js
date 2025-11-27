document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Fade Up Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // 2. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isOpen = header.classList.contains('active');

            // Close all others
            accordionHeaders.forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.style.maxHeight = null;
            });

            if (!isOpen) {
                header.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                header.classList.remove('active');
                content.style.maxHeight = null;
            }
        });
    });

    // 3. Navbar scroll effect (Glassmorphism intensity)
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 4. Parallax Effect for Blobs (Subtle)
    const blobs = document.querySelectorAll('.blob');
    
    if (blobs.length > 0) {
        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            blobs.forEach((blob, index) => {
                const speed = (index + 1) * 20;
                const xOffset = (x - 0.5) * speed;
                const yOffset = (y - 0.5) * speed;
                
                blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
        });
    }

    // 5. Hero Image Tilt Effect (3D)
    const heroImage = document.querySelector('.hero-image img');
    const heroSection = document.querySelector('.hero');

    if (heroImage && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = heroSection.getBoundingClientRect();
            const x = (e.clientX - left) / width - 0.5;
            const y = (e.clientY - top) / height - 0.5;

            // Subtle rotation
            heroImage.style.transform = `
                perspective(1000px)
                rotateY(${x * 10}deg)
                rotateX(${-y * 10}deg)
                scale(1.02)
            `;
        });

        heroSection.addEventListener('mouseleave', () => {
            heroImage.style.transform = `
                perspective(1000px)
                rotateY(-5deg)
                rotateX(2deg)
                scale(1)
            `;
        });
    }

});