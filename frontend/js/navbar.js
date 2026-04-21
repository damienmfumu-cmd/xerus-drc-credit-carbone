// Navigation XERUS DRC – Dynamique et complète (tous les liens visibles)
(function() {
    const navHTML = `
    <nav class="fixed w-full z-50 glass border-b border-white/10">
        <div class="container mx-auto px-6 py-4">
            <div class="flex flex-wrap justify-between items-center">
                <a href="index.html" class="flex items-center space-x-3">
                    <div class="logo-icon"><i class="fas fa-leaf"></i></div>
                    <div><h1 class="text-xl font-bold">XERUS<span class="text-yellow-400"> DRC</span></h1><p class="text-xs text-gray-400">REGISTRE NATIONAL CARBONE</p></div>
                </a>
                <div class="hidden lg:flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" id="main-nav-links">
                    <a href="index.html" class="nav-link text-gray-300 hover:text-yellow-400">Accueil</a>
                    <a href="solution.html" class="nav-link text-gray-300 hover:text-yellow-400">Solution</a>
                    <a href="plateforme.html" class="nav-link text-gray-300 hover:text-yellow-400">Plateforme</a>
                    <a href="forets.html" class="nav-link text-gray-300 hover:text-yellow-400">Forêts</a>
                    <a href="map.html" class="nav-link text-gray-300 hover:text-yellow-400">Carte</a>
                    <a href="ia.html" class="nav-link text-gray-300 hover:text-yellow-400">IA</a>
                    <a href="gouvernance.html" class="nav-link text-gray-300 hover:text-yellow-400">Gouvernance</a>
                    <a href="blockchain.html" class="nav-link text-gray-300 hover:text-yellow-400">Blockchain</a>
                    <a href="impact.html" class="nav-link text-gray-300 hover:text-yellow-400">Impact</a>
                    <a href="dashboard.html" class="nav-link text-gray-300 hover:text-yellow-400">Dashboard</a>
                    <a href="vote.html" class="nav-link text-gray-300 hover:text-yellow-400">Vote</a>
                    <a href="contact.html" class="nav-link text-gray-300 hover:text-yellow-400">Contact</a>
                    <!-- Nouvelles pages ajoutées -->
                    <a href="transparency.html" class="nav-link text-gray-300 hover:text-yellow-400">Transparence</a>
                    <a href="compliance-ia.html" class="nav-link text-gray-300 hover:text-yellow-400">Conformité IA</a>
                    <a href="community-impact.html" class="nav-link text-gray-300 hover:text-yellow-400">Impact Communautaire</a>
                    <a href="market-simulator.html" class="nav-link text-gray-300 hover:text-yellow-400">Simulateur Marché</a>
                    <a href="academy.html" class="nav-link text-gray-300 hover:text-yellow-400">Académie</a>
                    <a href="newsroom.html" class="nav-link text-gray-300 hover:text-yellow-400">Observatoire</a>
                    <a href="staking.html" class="nav-link text-gray-300 hover:text-yellow-400">Staking</a>
                    <a href="bridge.html" class="nav-link text-gray-300 hover:text-yellow-400">Bridge</a>
                    <a href="calculator.html" class="nav-link text-gray-300 hover:text-yellow-400">Calculateur</a>
                    <a href="executive.html" class="nav-link text-gray-300 hover:text-yellow-400">Exécutif</a>
                    <a href="blog.html" class="nav-link text-gray-300 hover:text-yellow-400">Blog</a>
                    <a href="globe.html" class="nav-link text-gray-300 hover:text-yellow-400">Globe 3D</a>
                </div>
                <div class="flex gap-3">
                    <a href="login.html" class="border border-yellow-400 text-yellow-400 px-4 py-2 rounded-full text-sm hover:bg-yellow-400 hover:text-black">Connexion</a>
                </div>
            </div>
        </div>
        <div class="flag-stripe"></div>
    </nav>
    `;

    // Remplacer la navigation existante
    const oldNav = document.querySelector('nav');
    if (oldNav) {
        oldNav.outerHTML = navHTML;
    } else {
        document.body.insertAdjacentHTML('afterbegin', navHTML);
    }

    // Marquer la page active
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('text-yellow-400', 'border-b-2', 'border-yellow-400');
        }
    });
})();
