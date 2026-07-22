document.addEventListener("DOMContentLoaded", () => {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    const hoverTargets = document.querySelectorAll('.hover-target, a, .massive-email, button');

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        
        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;
        
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });
        target.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });

    const backToTopBtn = document.getElementById('back-to-top');
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const revealElements = document.querySelectorAll('.reveal-text, .fade-up, .portfolio-table td');

    const revealOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -15% 0px" 
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                let delay = entry.target.tagName.toLowerCase() === 'td' ? index * 150 : 100;
                
                setTimeout(() => {
                    entry.target.classList.add('active');
                    
                    if(!entry.target.classList.contains('fade-up') && !entry.target.classList.contains('reveal-text')) {
                         entry.target.style.transform = 'translateY(0)';
                         entry.target.style.opacity = '1';
                    }
                }, delay);
                
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    document.querySelectorAll('.portfolio-table td').forEach(td => {
        td.style.transform = 'translateY(80px)';
        td.style.opacity = '0';
        td.style.transition = 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.8s ease';
        scrollObserver.observe(td);
    });

    revealElements.forEach(el => {
        if(el.tagName.toLowerCase() !== 'td') {
             scrollObserver.observe(el);
        }
    });

    setTimeout(() => {
        const heroElements = document.querySelectorAll('#home .reveal-text, #home .fade-up');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, index * 150); 
        });
    }, 100);
});