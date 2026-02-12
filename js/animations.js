// Custom Cursor Logic
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot simply follows
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with lag (handled by CSS transition or GSAP for smoother)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Magnetic Hover Effect for Buttons
document.querySelectorAll('a, button, .tech-card').forEach(item => {
    item.addEventListener('mouseenter', () => {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorOutline.style.borderColor = 'var(--primary)';
    });
    item.addEventListener('mouseleave', () => {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOutline.style.borderColor = 'var(--text-muted)';
    });
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Animations
const tl = gsap.timeline();

tl.from('.hero-big-text', {
    duration: 1.5,
    y: 100,
    opacity: 0,
    ease: "power4.out"
})
    .from('.hero-main-title', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: "power3.out",
        stagger: 0.2
    }, "-=1")
    .from('.hero-sub', {
        duration: 1,
        opacity: 0,
        ease: "power2.out"
    }, "-=0.5")
    .from('.btn-tech', {
        duration: 0.8,
        scale: 0.8,
        opacity: 0,
        ease: "back.out(1.7)"
    }, "-=0.5");

// Scroll Trigger for Grid
// (Note: This runs after elements are injected by app.js, so we might need to call a refresh)
window.initGridAnimations = function () {
    gsap.utils.toArray('.tech-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 100,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.1 // stagger effect
        });
    });
};
