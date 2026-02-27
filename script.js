document.addEventListener('DOMContentLoaded', () => {
    // Select all elements that need to be animated
    const animatedElements = document.querySelectorAll('.animate');

    // Setup Intersection Observer
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'is-visible' class to trigger the CSS transition
                entry.target.classList.add('is-visible');
                
                // Optional: Unobserve if you only want the animation to happen once
                // observer.unobserve(entry.target);
            } else {
                // Remove to allow re-animation on scroll up (Dynamic Experience!)
                entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    // Observe each element
    animatedElements.forEach(el => {
        elementObserver.observe(el);
    });

    // Navbar scroll effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(13, 13, 15, 0.95)';
            nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
        } else {
            nav.style.background = 'rgba(13, 13, 15, 0.8)';
            nav.style.boxShadow = 'none';
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target){
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
