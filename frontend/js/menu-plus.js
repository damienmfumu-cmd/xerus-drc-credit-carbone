// Injection automatique du menu "Plus" dans la navigation existante
(function() {
    document.addEventListener('DOMContentLoaded', function() {
        // Trouver la barre de navigation desktop (celle avec les liens)
        const navContainer = document.querySelector('nav .hidden.lg\\:flex, nav .lg\\:flex');
        if (!navContainer) {
            console.warn('Menu Plus : navigation non trouvée');
            return;
        }

        // Vérifier si le menu Plus existe déjà
        if (navContainer.querySelector('.menu-plus-container')) return;

        // Créer le conteneur du menu Plus
        const plusContainer = document.createElement('div');
        plusContainer.className = 'relative group menu-plus-container';
        plusContainer.innerHTML = `
            <button class="text-gray-300 hover:text-yellow-400 flex items-center gap-1">
                <i class="fas fa-ellipsis-h"></i> Plus <i class="fas fa-chevron-down text-xs"></i>
            </button>
            <div class="absolute top-full right-0 mt-2 w-56 glass-card rounded-xl p-2 shadow-2xl z-50 hidden group-hover:block">
                <a href="staking.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-coins w-5"></i>Staking</a>
                <a href="bridge.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-bridge w-5"></i>Bridge</a>
                <a href="calculator.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-calculator w-5"></i>Calculateur</a>
                <a href="executive.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-crown w-5"></i>Exécutif</a>
                <a href="blog.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-blog w-5"></i>Blog</a>
                <a href="globe.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-globe w-5"></i>Globe 3D</a>
                <a href="payment.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-shopping-cart w-5"></i>Acheter XCT</a>
                <a href="transparency.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-search w-5"></i>Transparence</a>
                <a href="compliance-ia.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-robot w-5"></i>Conformité IA</a>
                <a href="community-impact.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-heart w-5"></i>Impact Communautaire</a>
                <a href="market-simulator.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-chart-scatter w-5"></i>Simulateur Marché</a>
                <a href="academy.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-graduation-cap w-5"></i>Académie</a>
                <a href="newsroom.html" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-newspaper w-5"></i>Observatoire</a>
                <a href="/api-docs" target="_blank" class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-yellow-400/10 hover:text-yellow-400"><i class="fas fa-code w-5"></i>API Docs</a>
            </div>
        `;

        // Ajouter le menu Plus à la fin de la navigation
        navContainer.appendChild(plusContainer);
        console.log('✅ Menu Plus ajouté avec succès');
    });
})();








