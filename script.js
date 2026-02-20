// Reveal Effect on Scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.stat-card');
    const triggerBottom = window.innerHeight / 5 * 4;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// Initialization
document.querySelectorAll('.stat-card').forEach(c => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(50px)';
    c.style.transition = 'all 0.6s ease-out';
});