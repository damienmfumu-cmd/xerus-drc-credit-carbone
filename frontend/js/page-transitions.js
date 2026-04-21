// Transitions fluides entre pages
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    setTimeout(() => document.body.style.opacity = '1', 50);

    // Intercepter les clics sur les liens internes
    document.querySelectorAll('a[href^="/"], a[href^="./"], a[href^="http://localhost"]').forEach(link => {
        if (link.hostname === window.location.hostname) {
            link.addEventListener('click', e => {
                e.preventDefault();
                const href = link.getAttribute('href');
                document.body.style.opacity = '0';
                setTimeout(() => { window.location.href = href; }, 400);
            });
        }
    });
});
