<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>XERUS DRC - Notifications</title>
</head>
<body>
    <script>
        // WebSocket pour notifications en temps réel
        class NotificationSystem {
            constructor() {
                this.socket = null;
                this.notifications = [];
                this.listeners = [];
                this.init();
            }
            
            init() {
                // Simulation WebSocket (à remplacer par vrai serveur)
                console.log('🔔 Système de notifications initialisé');
                this.startMockNotifications();
            }
            
            startMockNotifications() {
                const events = [
                    { type: 'trade', title: 'Transaction réussie', message: 'Achat de 500 XCT complété', time: 'À l\'instant' },
                    { type: 'alert', title: 'Alerte déforestation', message: 'Activité détectée dans Maï-Ndombe', time: 'Il y a 5 min' },
                    { type: 'vote', title: 'Nouveau vote', message: 'Proposition #12 en attente de votre vote', time: 'Il y a 1h' },
                    { type: 'price', title: 'Prix XCT', message: 'XCT a augmenté de 2.5% à $4.00', time: 'Il y a 2h' }
                ];
                
                // Afficher une notification de test
                setTimeout(() => this.showNotification(events[0]), 3000);
                setTimeout(() => this.showNotification(events[1]), 8000);
            }
            
            showNotification(notification) {
                // Créer l'élément de notification
                const container = this.getOrCreateContainer();
                const el = document.createElement('div');
                el.className = 'notification glass-card rounded-xl p-4 mb-2 animate-slide-left';
                el.innerHTML = `
                    <div class="flex items-start gap-3">
                        <i class="fas fa-${this.getIcon(notification.type)} text-${this.getColor(notification.type)} mt-1"></i>
                        <div class="flex-1">
                            <p class="font-medium">${notification.title}</p>
                            <p class="text-sm text-gray-400">${notification.message}</p>
                            <p class="text-xs text-gray-500 mt-1">${notification.time}</p>
                        </div>
                        <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-white">×</button>
                    </div>
                `;
                container.appendChild(el);
                
                // Notification navigateur
                if (Notification.permission === 'granted') {
                    new Notification(notification.title, { body: notification.message, icon: '/assets/images/logo.svg' });
                }
                
                // Auto-suppression après 5 secondes
                setTimeout(() => el.remove(), 5000);
            }
            
            getOrCreateContainer() {
                let container = document.getElementById('notification-container');
                if (!container) {
                    container = document.createElement('div');
                    container.id = 'notification-container';
                    container.className = 'fixed top-24 right-6 z-50 w-80 max-h-96 overflow-y-auto';
                    document.body.appendChild(container);
                }
                return container;
            }
            
            getIcon(type) {
                const icons = { trade: 'fa-exchange-alt', alert: 'fa-exclamation-triangle', vote: 'fa-vote-yea', price: 'fa-chart-line' };
                return icons[type] || 'fa-bell';
            }
            
            getColor(type) {
                const colors = { trade: 'green-400', alert: 'red-400', vote: 'blue-400', price: 'yellow-400' };
                return colors[type] || 'yellow-400';
            }
            
            requestPermission() {
                if (Notification.permission !== 'granted') {
                    Notification.requestPermission();
                }
            }
        }
        
        // Initialiser les notifications
        document.addEventListener('DOMContentLoaded', () => {
            window.notifications = new NotificationSystem();
            window.notifications.requestPermission();
            console.log('✅ Système de notifications WebSocket activé');
        });
        
        // Fonction globale pour envoyer une notification
        function sendNotification(title, message, type = 'info') {
            window.notifications?.showNotification({ title, message, type, time: 'À l\'instant' });
        }
        
        window.sendNotification = sendNotification;
    </script>
</body>
</html>
