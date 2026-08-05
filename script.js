document.addEventListener("DOMContentLoaded", () => {
    // 1. Video Preloader Logic 
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            setTimeout(initHeroAnimations, 500); 
        }, 10000); 
    } else {
        initHeroAnimations();
    }

    // Dynamic Year for Footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // 2. Custom Cursor & Magnetic Elements
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    const hoverTargets = document.querySelectorAll('.hover-target');
    const magneticElements = document.querySelectorAll('.magnetic');

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (cursor) {
            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;
        }
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        
        if (follower) {
            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;
        }
        
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            if (cursor) cursor.classList.add('hover');
            if (follower) follower.classList.add('hover');
            if (target.classList.contains('project-cell')) {
                if (cursor) cursor.classList.add('no-blend');
                if (follower) follower.classList.add('no-blend');
            }
        });
        
        target.addEventListener('mouseleave', () => {
            if (cursor) cursor.classList.remove('hover');
            if (follower) follower.classList.remove('hover');
            
            // THE FIX: Remove the class when leaving the project
            if (target.classList.contains('project-cell')) {
                if (cursor) cursor.classList.remove('no-blend');
                if (follower) follower.classList.remove('no-blend');
            }
            
            target.style.transform = `translate(0px, 0px)`;
        });
    });

    magneticElements.forEach((el) => {
        el.addEventListener('mousemove', function(e) {
            const position = el.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            el.style.transition = `transform 0.1s ease-out`;
        });
        el.addEventListener('mouseleave', function() {
            el.style.transform = `translate(0px, 0px)`;
        });
    });

    // 3. Navigation Logic (Desktop Island & Mobile Top Island)
    const mobileHeader = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav .nav-links a');

    if (menuToggle && mobileHeader) {
        menuToggle.addEventListener('click', () => {
            mobileHeader.classList.add('expanded');
        });
    }

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileHeader && mobileHeader.classList.contains('expanded')) {
                mobileHeader.classList.remove('expanded');
            }
        });
    });

    const sideIsland = document.getElementById('side-island');
    if (sideIsland) {
        sideIsland.addEventListener('click', (e) => {
            if (!e.target.closest('a')) {
                sideIsland.classList.toggle('active');
            }
        });
        
        sideIsland.querySelectorAll('.island-links a').forEach(link => {
            link.addEventListener('click', () => {
                sideIsland.classList.remove('active');
            });
        });
    }

    document.addEventListener('click', (e) => {
        if (mobileHeader && mobileHeader.classList.contains('expanded') && !mobileHeader.contains(e.target)) {
            mobileHeader.classList.remove('expanded');
        }
        if (sideIsland && sideIsland.classList.contains('active') && !sideIsland.contains(e.target)) {
            sideIsland.classList.remove('active');
        }
    });

    // 4. Smooth Back to Top
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

// 5. Scroll Reveal Animations
    // Added .skill-reveal to the list of elements the observer tracks!
    const revealElements = document.querySelectorAll('.reveal-text, .fade-up, .skill-reveal');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, { threshold: 0.02, rootMargin: "0px 0px -5% 0px" });

    revealElements.forEach(el => scrollObserver.observe(el));

    // 6. Security Locks: Anti-Inspect & Anti-Right-Click
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F12') e.preventDefault();
        if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) e.preventDefault();
        if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.key === 'j')) e.preventDefault();
        if (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.key === 'c')) e.preventDefault();
        if (e.ctrlKey && (e.key === 'U' || e.key === 'u')) e.preventDefault();
    });

    // 7.Paper Plane Scroll Timeline
    const projectCells = document.querySelectorAll('.project-cell');
    
    window.addEventListener('scroll', () => {
        const vh = window.innerHeight;

        projectCells.forEach((cell) => {
            const rect = cell.getBoundingClientRect();
            const imgWrapper = cell.querySelector('.img-wrapper');
            const meta = cell.querySelector('.work-meta');
            
            // Safety check
            if (!imgWrapper || !meta) return;

            const startFly = vh * 1.05; 
            const endFly = vh * 0.55;   
            const endText = vh * 0.25;  

            if (rect.top > startFly) {
                // PHASE 0: Waiting high up
                imgWrapper.style.transform = 'translate3d(50%, -80%, -400px) rotateX(65deg) rotateY(35deg) rotateZ(-45deg) scale(0.4)';
                imgWrapper.style.opacity = '0';
                meta.style.opacity = '0';
                meta.style.transform = 'translateY(40px)';
            } 
            else if (rect.top <= startFly && rect.top > endFly) {
                // PHASE 1: The Flight
                let progress = 1 - ((rect.top - endFly) / (startFly - endFly)); 
                let inv = 1 - progress; 
                
                let x = 50 * inv; 
                let y = -80 * inv; 
                let z = -400 * inv; 
                let rX = 65 * inv;
                let rY = 35 * inv;
                let rZ = -45 * inv;
                let scale = 1 - (0.6 * inv); 
                
                imgWrapper.style.transform = `translate3d(${x}%, ${y}%, ${z}px) rotateX(${rX}deg) rotateY(${rY}deg) rotateZ(${rZ}deg) scale(${scale})`;
                imgWrapper.style.opacity = progress.toString();
                
                meta.style.opacity = '0';
                meta.style.transform = 'translateY(40px)';
            } 
            else if (rect.top <= endFly && rect.top > endText) {
                // PHASE 2: Landing and revealing text
                let textProgress = 1 - ((rect.top - endText) / (endFly - endText));
                
                imgWrapper.style.transform = 'translate3d(0, 0, 0) rotateX(0) rotateY(0) rotateZ(0) scale(1)';
                imgWrapper.style.opacity = '1';
                
                meta.style.opacity = textProgress.toString();
                meta.style.transform = `translateY(${40 * (1 - textProgress)}px)`;
            } 
            else {
                // PHASE 3: Scrolled past
                imgWrapper.style.transform = 'translate3d(0, 0, 0) rotateX(0) rotateY(0) rotateZ(0) scale(1)';
                imgWrapper.style.opacity = '1';
                meta.style.opacity = '1';
                meta.style.transform = 'translateY(0)';
            }
        });
    });

});
