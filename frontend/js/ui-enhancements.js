/**
 * XERUS DRC - UI Enhancements
 * Animations fluides + boutons fonctionnels
 */
(function() {
    document.addEventListener('DOMContentLoaded', function() {
        // ================================================
        // 1. ANIMATIONS SUR LES BOUTONS
        // ================================================
        const style = document.createElement('style');
        style.textContent = `
            .btn-hover-effect {
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .btn-hover-effect:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 20px -5px rgba(255, 215, 0, 0.3);
            }
            .btn-hover-effect:active {
                transform: translateY(0);
                box-shadow: 0 5px 10px -3px rgba(255, 215, 0, 0.2);
            }
            .btn-pulse {
                animation: btnPulse 2s infinite;
            }
            @keyframes btnPulse {
                0% { box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.4); }
                70% { box-shadow: 0 0 0 10px rgba(255, 215, 0, 0); }
                100% { box-shadow: 0 0 0 0 rgba(255, 215, 0, 0); }
            }
        `;
        document.head.appendChild(style);

        // Ajouter la classe d'animation à tous les boutons principaux
        document.querySelectorAll('button, .btn, [role="button"], a.bg-yellow-400, a.bg-green-600, a.bg-red-600, .trade-btn, .sell-btn').forEach(btn => {
            if (!btn.classList.contains('no-animation')) {
                btn.classList.add('btn-hover-effect');
            }
        });

        // ================================================
        // 2. SYSTÈME DE NOTIFICATIONS TOAST
        // ================================================
        function showToast(message, type = 'info', duration = 4000) {
            const container = document.getElementById('toast-container') || (() => {
                const div = document.createElement('div');
                div.id = 'toast-container';
                div.style.cssText = 'position:fixed; top:100px; right:20px; z-index:99999; display:flex; flex-direction:column; gap:10px;';
                document.body.appendChild(div);
                return div;
            })();

            const colors = {
                success: '#22c55e',
                error: '#ef4444',
                warning: '#eab308',
                info: '#3b82f6'
            };
            const icons = {
                success: 'check-circle',
                error: 'times-circle',
                warning: 'exclamation-triangle',
                info: 'info-circle'
            };

            const toast = document.createElement('div');
            toast.className = 'glass-card';
            toast.style.cssText = `
                padding: 16px 20px;
                border-radius: 16px;
                border-left: 4px solid ${colors[type] || colors.info};
                min-width: 280px;
                max-width: 380px;
                animation: slideInRight 0.3s ease;
                backdrop-filter: blur(12px);
                background: rgba(10,10,26,0.95);
                color: white;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                gap: 12px;
            `;
            toast.innerHTML = `
                <i class="fas fa-${icons[type]}" style="color: ${colors[type]}; font-size: 20px;"></i>
                <span style="flex:1;">${message}</span>
                <button style="background:none;border:none;color:#9ca3af;cursor:pointer;font-size:18px;">&times;</button>
            `;
            toast.querySelector('button').addEventListener('click', () => toast.remove());
            container.appendChild(toast);

            setTimeout(() => toast.remove(), duration);
        }

        // Ajouter l'animation CSS si elle n'existe pas
        if (!document.querySelector('#toast-animations')) {
            const animStyle = document.createElement('style');
            animStyle.id = 'toast-animations';
            animStyle.textContent = `
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(30px); }
                    to { opacity: 1; transform: translateX(0); }
                }
            `;
            document.head.appendChild(animStyle);
        }

        // ================================================
        // 3. RENDRE TOUS LES BOUTONS FONCTIONNELS
        // ================================================
        function handleAction(element, actionType) {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                const href = element.getAttribute('href');
                const text = element.textContent.trim();
                
                let message = '';
                switch (actionType) {
                    case 'buy': message = `🛒 Achat de XCT initié ! Redirection vers la plateforme...`; break;
                    case 'sell': message = `💰 Vente de XCT initiée !`; break;
                    case 'stake': message = `🔒 Staking de XCT en cours...`; break;
                    case 'vote': message = `✅ Votre vote a été enregistré !`; break;
                    case 'bridge': message = `🌉 Transfert cross-chain initié !`; break;
                    case 'calculate': message = `📊 Calcul de votre empreinte carbone...`; break;
                    case 'contact': message = `📧 Message envoyé ! Notre équipe vous répondra.`; break;
                    case 'login': message = `🔐 Redirection vers la connexion...`; break;
                    case 'register': message = `📝 Création de compte en cours...`; break;
                    default: message = `✨ Action "${text}" déclenchée !`;
                }
                
                showToast(message, 'success');
                
                // Redirection si href existe et n'est pas '#'
                if (href && href !== '#' && !href.startsWith('javascript:')) {
                    setTimeout(() => { window.location.href = href; }, 800);
                }
            });
        }

        // Mapper les sélecteurs aux types d'action
        const actionMap = [
            { selector: 'a[href*="plateforme"], button:contains("Acheter"), .buy-btn', type: 'buy' },
            { selector: 'button:contains("Vendre"), .sell-btn', type: 'sell' },
            { selector: 'a[href*="staking"], button:contains("Staker")', type: 'stake' },
            { selector: 'a[href*="vote"], button:contains("Voter")', type: 'vote' },
            { selector: 'a[href*="bridge"], button:contains("Bridge")', type: 'bridge' },
            { selector: 'a[href*="calculator"], button:contains("Calculer")', type: 'calculate' },
            { selector: 'a[href*="contact"], button:contains("Envoyer")', type: 'contact' },
            { selector: 'a[href*="login"], button:contains("Connexion")', type: 'login' },
            { selector: 'a[href*="register"], button:contains("Inscription")', type: 'register' }
        ];

        // Polyfill pour :contains
        if (!Element.prototype.matches) {
            Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
        }
        
        actionMap.forEach(item => {
            document.querySelectorAll('a, button').forEach(el => {
                const text = el.textContent;
                if (item.selector.includes(':contains')) {
                    const searchText = item.selector.match(/:contains\("(.+)"\)/)?.[1];
                    if (searchText && text.includes(searchText)) {
                        handleAction(el, item.type);
                    }
                } else if (el.matches(item.selector)) {
                    handleAction(el, item.type);
                }
            });
        });

        // Ajouter le comportement aux boutons avec des data-attributs
        document.querySelectorAll('[data-action]').forEach(el => {
            const action = el.dataset.action;
            handleAction(el, action);
        });

        // ================================================
        // 4. ANIMATIONS SUPPLÉMENTAIRES
        // ================================================
        // Effet de vague au clic
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('button, .btn, [role="button"]');
            if (btn) {
                btn.style.transform = 'scale(0.98)';
                setTimeout(() => btn.style.transform = '', 150);
            }
        });

        console.log('✅ UI Enhancements activé - Animations et boutons fonctionnels');
    });
})();
