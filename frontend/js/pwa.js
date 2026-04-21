// Enregistrement du Service Worker pour PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('✅ Service Worker enregistré avec succès:', registration.scope);
                
                // Vérifier les mises à jour
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    console.log('🔄 Nouveau Service Worker trouvé');
                    
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            console.log('🆕 Nouvelle version disponible !');
                            if (confirm('Une nouvelle version est disponible. Recharger ?')) {
                                window.location.reload();
                            }
                        }
                    });
                });
            })
            .catch((error) => {
                console.error('❌ Erreur d\'enregistrement du Service Worker:', error);
            });
    });
    
    // Gestionnaire d'installation PWA
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        // Afficher le bouton d'installation
        const installBtn = document.getElementById('pwa-install-btn');
        if (installBtn) {
            installBtn.style.display = 'block';
            installBtn.addEventListener('click', () => {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('✅ Utilisateur a installé l\'application');
                    }
                    deferredPrompt = null;
                });
            });
        }
    });
    
    // Détecter si l'application est déjà installée
    if (window.matchMedia('(display-mode: standalone)').matches) {
        console.log('📱 Application exécutée en mode PWA');
    }
}

// Notification de mise à jour disponible
function showUpdateNotification() {
    if (Notification.permission === 'granted') {
        new Notification('XERUS DRC', {
            body: 'Une nouvelle version est disponible !',
            icon: '/assets/icons/icon-192x192.png'
        });
    }
}

// Vérifier la connexion
function updateOnlineStatus() {
    const status = navigator.onLine ? 'online' : 'offline';
    console.log(`🌐 Statut réseau: ${status}`);
    
    if (!navigator.onLine) {
        const notification = document.createElement('div');
        notification.className = 'fixed bottom-4 left-4 glass rounded-full px-4 py-2 text-sm z-50';
        notification.innerHTML = '<i class="fas fa-wifi-slash text-red-400 mr-2"></i>Mode hors-ligne';
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
}

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();

console.log('✅ PWA XERUS DRC initialisée !');
