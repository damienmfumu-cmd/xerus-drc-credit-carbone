/**
 * XERUS DRC - Application Unifiée
 * Synchronisation complète de toutes les pages
 * Version 3.0 Ultra-Premium
 */

// ================================================
// 1. ÉTAT GLOBAL DE L'APPLICATION
// ================================================
const AppState = {
    // Utilisateur
    user: JSON.parse(localStorage.getItem('xerus_user')) || null,
    token: localStorage.getItem('xerus_token') || null,
    isAuthenticated: !!localStorage.getItem('xerus_token'),
    
    // Wallet
    wallet: {
        address: localStorage.getItem('xerus_wallet') || null,
        network: localStorage.getItem('xerus_network') || 'polygon',
        balance: { xct: 0, native: 0 },
        connected: false
    },
    
    // Préférences
    theme: localStorage.getItem('xerus_theme') || 'dark',
    language: localStorage.getItem('xerus_lang') || 'fr',
    currency: localStorage.getItem('xerus_currency') || 'USD',
    
    // Données en cache
    projects: [],
    stats: null,
    notifications: [],
    
    // Méthodes
    setUser(user, token) {
        this.user = user;
        this.token = token;
        this.isAuthenticated = !!token;
        localStorage.setItem('xerus_user', JSON.stringify(user));
        localStorage.setItem('xerus_token', token);
        this.notify('user:changed', user);
    },
    
    logout() {
        this.user = null;
        this.token = null;
        this.isAuthenticated = false;
        localStorage.removeItem('xerus_user');
        localStorage.removeItem('xerus_token');
        this.notify('user:logout');
    },
    
    setTheme(theme) {
        this.theme = theme;
        localStorage.setItem('xerus_theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
        this.notify('theme:changed', theme);
    },
    
    setLanguage(lang) {
        this.language = lang;
        localStorage.setItem('xerus_lang', lang);
        this.translatePage();
        this.notify('language:changed', lang);
    },
    
    setCurrency(currency) {
        this.currency = currency;
        localStorage.setItem('xerus_currency', currency);
        this.convertPrices();
        this.notify('currency:changed', currency);
    },
    
    // Système d'événements
    listeners: {},
    
    on(event, callback) {
        if (!this.listeners[event]) this.listeners[event] = [];
        this.listeners[event].push(callback);
    },
    
    notify(event, data) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(cb => cb(data));
        }
    },
    
    // Traduction
    translatePage() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            const translation = this.getTranslation(key);
            if (translation) el.textContent = translation;
        });
    },
    
    getTranslation(key) {
        const translations = {
            fr: { home: 'Accueil', solution: 'Solution', platform: 'Plateforme', forests: 'Forêts', map: 'Carte', ia: 'IA', governance: 'Gouvernance', blockchain: 'Blockchain', impact: 'Impact', dashboard: 'Dashboard', vote: 'Vote', contact: 'Contact', login: 'Connexion', register: 'Inscription', logout: 'Déconnexion', wallet: 'Wallet', connect: 'Connecter' },
            en: { home: 'Home', solution: 'Solution', platform: 'Platform', forests: 'Forests', map: 'Map', ia: 'AI', governance: 'Governance', blockchain: 'Blockchain', impact: 'Impact', dashboard: 'Dashboard', vote: 'Vote', contact: 'Contact', login: 'Login', register: 'Register', logout: 'Logout', wallet: 'Wallet', connect: 'Connect' }
        };
        return translations[this.language]?.[key] || key;
    },
    
    // Conversion de devises
    exchangeRates: { USD: 1, EUR: 0.92, CDF: 2750, XCT: 0.2427 },
    
    convertPrices() {
        document.querySelectorAll('[data-price-usd]').forEach(el => {
            const usd = parseFloat(el.dataset.priceUsd);
            const converted = usd * this.exchangeRates[this.currency];
            const symbol = this.getCurrencySymbol();
            el.textContent = `${symbol}${converted.toFixed(2)}`;
        });
    },
    
    getCurrencySymbol() {
        return { USD: '$', EUR: '€', CDF: 'FC', XCT: 'XCT' }[this.currency] || '$';
    }
};

// ================================================
// 2. NAVIGATION UNIFIÉE (Injectée automatiquement)
// ================================================
class UnifiedNavigation {
    constructor() {
        this.navItems = [
            { key: 'home', href: 'index.html', icon: 'fa-home' },
            { key: 'solution', href: 'solution.html', icon: 'fa-lightbulb' },
            { key: 'platform', href: 'plateforme.html', icon: 'fa-chart-line' },
            { key: 'forests', href: 'forets.html', icon: 'fa-tree' },
            { key: 'map', href: 'map.html', icon: 'fa-map-marked-alt' },
            { key: 'ia', href: 'ia.html', icon: 'fa-brain' },
            { key: 'governance', href: 'gouvernance.html', icon: 'fa-landmark' },
            { key: 'blockchain', href: 'blockchain.html', icon: 'fa-link' },
            { key: 'impact', href: 'impact.html', icon: 'fa-chart-bar' },
            { key: 'dashboard', href: 'dashboard.html', icon: 'fa-user', auth: true },
            { key: 'vote', href: 'vote.html', icon: 'fa-vote-yea' },
            { key: 'contact', href: 'contact.html', icon: 'fa-envelope' }
        ];
        this.inject();
    }
    
    inject() {
        // Remplacer la navigation existante ou en créer une nouvelle
        const existingNav = document.querySelector('nav');
        if (existingNav) {
            this.updateExistingNav(existingNav);
        } else {
            this.createNewNav();
        }
        this.highlightCurrentPage();
    }
    
    updateExistingNav(nav) {
        const container = nav.querySelector('.hidden.lg\\:flex, .lg\\:flex');
        if (container) {
            container.innerHTML = this.navItems.map(item => {
                if (item.auth && !AppState.isAuthenticated) return '';
                return `<a href="${item.href}" class="nav-link text-gray-300 hover:text-yellow-400 transition" data-i18n="${item.key}">${AppState.getTranslation(item.key)}</a>`;
            }).join('');
        }
        this.updateAuthButtons(nav);
    }
    
    createNewNav() {
        const nav = document.createElement('nav');
        nav.className = 'fixed w-full z-50 glass border-b border-white/10';
        nav.innerHTML = `
            <div class="container mx-auto px-6 py-4">
                <div class="flex justify-between items-center">
                    <a href="index.html" class="flex items-center space-x-3">
                        <div class="logo-icon"><i class="fas fa-leaf"></i></div>
                        <div><h1 class="text-xl font-bold">XERUS<span class="text-yellow-400"> DRC</span></h1></div>
                    </a>
                    <div class="hidden lg:flex space-x-6" id="nav-links"></div>
                    <div class="flex items-center space-x-3" id="nav-auth"></div>
                </div>
            </div>
            <div class="flag-stripe"></div>
        `;
        document.body.insertBefore(nav, document.body.firstChild);
        this.updateExistingNav(nav);
    }
    
    updateAuthButtons(nav) {
        const authContainer = nav.querySelector('#nav-auth, .flex.items-center.space-x-3');
        if (!authContainer) return;
        
        if (AppState.isAuthenticated) {
            authContainer.innerHTML = `
                <div class="flex items-center gap-3">
                    <span class="text-sm text-gray-300">${AppState.user?.full_name || 'Utilisateur'}</span>
                    <button onclick="AppState.logout(); window.location.href='index.html'" class="border border-red-400 text-red-400 px-4 py-2 rounded-full text-sm">Déconnexion</button>
                </div>
            `;
        } else {
            authContainer.innerHTML = `
                <a href="login.html" class="border border-yellow-400 text-yellow-400 px-4 py-2 rounded-full text-sm">Connexion</a>
                <a href="register.html" class="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm">Inscription</a>
            `;
        }
        
        // Ajouter les sélecteurs de langue et devise
        authContainer.innerHTML += `
            <select onchange="AppState.setLanguage(this.value)" class="glass text-white text-xs px-2 py-1 rounded">
                <option value="fr" ${AppState.language==='fr'?'selected':''}>🇫🇷 FR</option>
                <option value="en" ${AppState.language==='en'?'selected':''}>🇬🇧 EN</option>
            </select>
            <select onchange="AppState.setCurrency(this.value)" class="glass text-white text-xs px-2 py-1 rounded">
                <option value="USD" ${AppState.currency==='USD'?'selected':''}>$ USD</option>
                <option value="EUR" ${AppState.currency==='EUR'?'selected':''}>€ EUR</option>
                <option value="CDF" ${AppState.currency==='CDF'?'selected':''}>FC CDF</option>
                <option value="XCT" ${AppState.currency==='XCT'?'selected':''}>XCT</option>
            </select>
        `;
    }
    
    highlightCurrentPage() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('text-yellow-400', 'border-b-2', 'border-yellow-400');
            }
        });
    }
}

// ================================================
// 3. GESTION DU WALLET UNIFIÉ
// ================================================
class UnifiedWallet {
    constructor() {
        this.web3 = null;
        this.init();
    }
    
    async init() {
        if (typeof window.ethereum !== 'undefined') {
            this.web3 = new Web3(window.ethereum);
            const accounts = await this.web3.eth.getAccounts();
            if (accounts.length > 0) {
                await this.setAccount(accounts[0]);
            }
        }
        this.updateUI();
    }
    
    async connect() {
        if (!this.web3) {
            alert('MetaMask non détecté. Mode démo activé.');
            this.demoMode();
            return;
        }
        try {
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            await this.setAccount(accounts[0]);
            AppState.notify('wallet:connected', AppState.wallet);
        } catch (e) {
            console.error('Erreur connexion:', e);
        }
    }
    
    async setAccount(address) {
        AppState.wallet.address = address;
        AppState.wallet.connected = true;
        localStorage.setItem('xerus_wallet', address);
        
        const balance = await this.web3.eth.getBalance(address);
        AppState.wallet.balance.native = this.web3.utils.fromWei(balance, 'ether');
        
        // Simuler solde XCT
        AppState.wallet.balance.xct = 1250 + Math.floor(Math.random() * 500);
        
        this.updateUI();
    }
    
    demoMode() {
        AppState.wallet.address = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1';
        AppState.wallet.connected = true;
        AppState.wallet.balance = { xct: 2450, native: 1.5 };
        localStorage.setItem('xerus_wallet', AppState.wallet.address);
        this.updateUI();
        AppState.notify('wallet:connected', AppState.wallet);
    }
    
    updateUI() {
        document.querySelectorAll('[data-wallet-address]').forEach(el => {
            el.textContent = AppState.wallet.address ? 
                AppState.wallet.address.substring(0, 8) + '...' + AppState.wallet.address.substring(38) : 
                'Non connecté';
        });
        document.querySelectorAll('[data-wallet-balance]').forEach(el => {
            el.textContent = AppState.wallet.balance.xct + ' XCT';
        });
    }
    
    disconnect() {
        AppState.wallet = { address: null, network: 'polygon', balance: { xct: 0, native: 0 }, connected: false };
        localStorage.removeItem('xerus_wallet');
        this.updateUI();
        AppState.notify('wallet:disconnected');
    }
}

// ================================================
// 4. API CLIENT UNIFIÉ
// ================================================
class UnifiedAPI {
    static async request(endpoint, options = {}) {
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };
        if (AppState.token) {
            headers['Authorization'] = `Bearer ${AppState.token}`;
        }
        try {
            const res = await fetch(endpoint, { ...options, headers });
            return await res.json();
        } catch (e) {
            console.error('API Error:', e);
            return { success: false, error: e.message };
        }
    }
    
    static async login(email, password) {
        const res = await this.request('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        if (res.success) {
            AppState.setUser(res.user, res.token);
        }
        return res;
    }
    
    static async getStats() {
        if (AppState.stats) return AppState.stats;
        const res = await this.request('/api/stats');
        if (res.success) AppState.stats = res.stats;
        return res;
    }
    
    static async getProjects() {
        if (AppState.projects.length) return AppState.projects;
        const res = await this.request('/api/projects');
        if (res.success) AppState.projects = res.projects;
        return res;
    }
}

// ================================================
// 5. NOTIFICATIONS UNIFIÉES
// ================================================
class UnifiedNotifications {
    constructor() {
        this.container = this.createContainer();
        this.init();
    }
    
    createContainer() {
        let container = document.getElementById('notification-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notification-container';
            container.className = 'fixed top-24 right-6 z-[9999] w-80 space-y-3';
            document.body.appendChild(container);
        }
        return container;
    }
    
    init() {
        AppState.on('user:changed', () => this.show('success', 'Connexion réussie', 'Bienvenue ' + AppState.user?.full_name));
        AppState.on('wallet:connected', () => this.show('success', 'Wallet connecté', AppState.wallet.address?.substring(0, 10) + '...'));
        AppState.on('theme:changed', (t) => this.show('info', 'Thème changé', 'Thème ' + (t === 'dark' ? 'sombre' : 'clair')));
    }
    
    show(type, title, message, duration = 5000) {
        const colors = { success: 'green', error: 'red', warning: 'yellow', info: 'blue' };
        const icons = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
        
        const el = document.createElement('div');
        el.className = `glass-card rounded-xl p-4 animate-slide-left border-l-4 border-${colors[type]}-500`;
        el.innerHTML = `
            <div class="flex items-start gap-3">
                <i class="fas fa-${icons[type]} text-${colors[type]}-400 mt-1"></i>
                <div class="flex-1"><p class="font-medium">${title}</p><p class="text-sm text-gray-400">${message}</p></div>
                <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400">×</button>
            </div>
        `;
        this.container.appendChild(el);
        setTimeout(() => el.remove(), duration);
    }
}

// ================================================
// 6. INITIALISATION GLOBALE
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    // Appliquer le thème sauvegardé
    document.documentElement.setAttribute('data-theme', AppState.theme);
    
    // Créer la navigation unifiée
    new UnifiedNavigation();
    
    // Initialiser le wallet
    window.unifiedWallet = new UnifiedWallet();
    
    // Initialiser les notifications
    window.unifiedNotifications = new UnifiedNotifications();
    
    // Traduire la page
    AppState.translatePage();
    
    // Convertir les prix
    AppState.convertPrices();
    
    // Exposer l'état global
    window.AppState = AppState;
    window.UnifiedAPI = UnifiedAPI;
    
    // Charger les stats si sur dashboard/accueil
    if (window.location.pathname.includes('index') || window.location.pathname.includes('dashboard')) {
        UnifiedAPI.getStats().then(res => {
            if (res.success) {
                document.querySelectorAll('[data-stat]').forEach(el => {
                    const key = el.dataset.stat;
                    if (res.stats[key] !== undefined) el.textContent = res.stats[key];
                });
            }
        });
    }
    
    console.log('✅ XERUS DRC - Système unifié initialisé');
    console.log('👤 Authentifié:', AppState.isAuthenticated);
    console.log('💼 Wallet:', AppState.wallet.connected ? 'Connecté' : 'Non connecté');
    console.log('🎨 Thème:', AppState.theme);
    console.log('🌐 Langue:', AppState.language);
});

// ================================================
// 7. FONCTIONS GLOBALES
// ================================================
window.connectWallet = () => window.unifiedWallet?.connect();
window.disconnectWallet = () => window.unifiedWallet?.disconnect();
window.login = async (email, password) => await UnifiedAPI.login(email, password);
window.logout = () => AppState.logout();

// Exporter pour utilisation dans d'autres scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AppState, UnifiedNavigation, UnifiedWallet, UnifiedAPI, UnifiedNotifications };
}

console.log('🚀 XERUS DRC - Application unifiée chargée');
