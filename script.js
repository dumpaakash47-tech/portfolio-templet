document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.content-block');
    const navLinks = document.querySelectorAll('.nav-link');

    // Section entry tracking via Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Focus window centered around upper-middle portion of viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetId = entry.target.getAttribute('id');
                
                // Clear active states on all indicators
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if(link.getAttribute('data-sec') === targetId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Smooth navigation interceptor
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = document.getElementById(link.getAttribute('data-sec'));
            if(targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});