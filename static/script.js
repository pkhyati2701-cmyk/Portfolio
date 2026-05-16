// Cleaned and consolidated script to fix duplicate declarations
// and guard DOM access so errors don't prevent the mobile toggle from working.

document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio Loaded 🚀");

    // Simple card hover shadow
    const cardElements = document.querySelectorAll('.card');
    cardElements.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = "0 0 20px cyan";
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = "none";
        });
    });

    // Project card 3D tilt
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = -(y / rect.height - 0.5) * 10;
            const rotateY = (x / rect.width - 0.5) * 10;
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = "rotateX(0) rotateY(0) scale(1)";
        });
    });

    // Custom cursor (if present)
    const cursor = document.querySelector('.cursor-glow');
    if (cursor) {
        document.addEventListener('mousemove', e => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }

    // Button hover translate
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0,0)';
        });
    });

    // Hero parallax background
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            hero.style.backgroundPositionY = scrollY * 0.5 + 'px';
        });
    }

    // IntersectionObserver for reveals and fades
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // For some elements we use 'show' as class name elsewhere
                entry.target.classList.add('show');
                // Once revealed, stop observing
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    // Observe all reveal-like elements
    document.querySelectorAll('.reveal, .card, .highlight, .service-card, .why-card, .project-card').forEach(el => {
        revealObserver.observe(el);
    });

    // Achievement image popup
    function openPopup(src) {
        const popup = document.createElement('div');
        popup.style.position = 'fixed';
        popup.style.top = '0';
        popup.style.left = '0';
        popup.style.width = '100%';
        popup.style.height = '100%';
        popup.style.backgroundColor = 'rgba(0,0,0,0.8)';
        popup.style.display = 'flex';
        popup.style.justifyContent = 'center';
        popup.style.alignItems = 'center';
        popup.style.zIndex = '1000';
        popup.onclick = () => document.body.removeChild(popup);

        const img = document.createElement('img');
        img.src = src;
        img.style.maxWidth = '90%';
        img.style.maxHeight = '90%';
        img.style.objectFit = 'contain';

        popup.appendChild(img);
        document.body.appendChild(popup);
    }

    // If achievement thumbnails exist, wire click handlers (delegation safe)
    document.body.addEventListener('click', (e) => {
        const t = e.target;
        if (t.matches && t.matches('.achievement-thumb')) {
            openPopup(t.src || t.getAttribute('data-src'));
        }
    });

    // Mobile navbar toggle - guard in case element missing
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

});

// Keep a safe global-run reveal in case script is loaded after scroll
(function runInitialReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
})();
