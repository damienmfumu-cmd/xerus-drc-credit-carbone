// Micro-interactions XERUS DRC
(function() {
    // Scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    // Ajouter automatiquement la classe scroll-reveal aux cartes glass-card
    document.querySelectorAll('.glass-card, .stat-card, .feature-card').forEach(el => {
        if (!el.classList.contains('scroll-reveal')) {
            el.classList.add('scroll-reveal');
            observer.observe(el);
        }
    });

    // Effet ripple sur les boutons
    document.querySelectorAll('button, .btn, [role="button"]').forEach(btn => {
        if (!btn.classList.contains('btn-ripple')) {
            btn.classList.add('btn-ripple');
        }
    });

    // Tooltips automatiques sur les icônes d'action
    document.querySelectorAll('[title]').forEach(el => {
        const title = el.getAttribute('title');
        if (title) {
            el.setAttribute('data-tooltip', title);
            el.removeAttribute('title');
        }
    });

    // Ajouter la classe page-transition au body pour une animation d'entrée
    document.body.classList.add('page-transition');

    // Améliorer les liens de navigation : préchargement au survol
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            const href = link.getAttribute('href');
            if (href && href.endsWith('.html')) {
                const prefetch = document.createElement('link');
                prefetch.rel = 'prefetch';
                prefetch.href = href;
                document.head.appendChild(prefetch);
            }
        });
    });

    console.log('✨ Micro-interactions activées');
})();
