// Animations globales XERUS DRC
document.addEventListener('DOMContentLoaded', function() {
    // Animation d'entrée pour les cartes
    const cards = document.querySelectorAll('.glass-card, .stat-card, .feature-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Effet de survol amélioré
    const buttons = document.querySelectorAll('button, .btn, a.bg-yellow-400');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Ajouter la classe animate-fade-in au titre principal
    const mainTitle = document.querySelector('h1');
    if (mainTitle) {
        mainTitle.classList.add('animate-fade-in');
    }
});

// Effet Ripple
document.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn, button, .btn-primary, .btn-outline');
    if (!btn) return;
    
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.backgroundColor = 'rgba(255, 215, 0, 0.4)';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.left = (e.clientX - btn.getBoundingClientRect().left - 10) + 'px';
    ripple.style.top = (e.clientY - btn.getBoundingClientRect().top - 10) + 'px';
    ripple.style.transform = 'scale(0)';
    ripple.style.transition = 'transform 0.5s, opacity 0.5s';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '10';
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    
    requestAnimationFrame(() => {
        ripple.style.transform = 'scale(20)';
        ripple.style.opacity = '0';
    });
    
    setTimeout(() => ripple.remove(), 500);
});
