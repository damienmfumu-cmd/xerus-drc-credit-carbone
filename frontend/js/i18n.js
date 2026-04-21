// Système de traduction XERUS DRC
const translations = {
    fr: {
        // Navigation
        home: 'Accueil',
        solution: 'Solution',
        platform: 'Plateforme',
        forests: 'Forêts',
        map: 'Carte',
        ia: 'IA',
        governance: 'Gouvernance',
        impact: 'Impact',
        dashboard: 'Dashboard',
        vote: 'Vote',
        contact: 'Contact',
        login: 'Connexion',
        register: 'Inscription',
        logout: 'Déconnexion',
        
        // Accueil
        hero_title: 'RDC Carbon Credit',
        hero_subtitle: 'Registry',
        hero_desc: 'Plateforme officielle de certification, tokenisation et commercialisation transparente des crédits carbone forestiers du Bassin du Congo.',
        access_platform: 'Accéder à la Plateforme',
        discover_solution: 'Découvrir la Solution',
        
        // Trading
        buy: 'Acheter',
        sell: 'Vendre',
        price: 'Prix',
        volume: 'Volume',
        available: 'Disponible',
        total_supply: 'Offre totale',
        connect_wallet: 'Connecter Wallet',
        
        // Commun
        learn_more: 'En savoir plus',
        submit: 'Soumettre',
        cancel: 'Annuler',
        save: 'Enregistrer',
        delete: 'Supprimer',
        edit: 'Modifier',
        confirm: 'Confirmer',
        search: 'Rechercher',
        filter: 'Filtrer',
        all: 'Tous',
        active: 'Actif',
        pending: 'En attente',
        completed: 'Complété',
        loading: 'Chargement...',
        error: 'Erreur',
        success: 'Succès',
        
        // Dashboard
        my_portfolio: 'Mon Portefeuille',
        my_projects: 'Mes Projets',
        recent_activity: 'Activité récente',
        balance: 'Solde',
        total_value: 'Valeur totale',
        credits_owned: 'Crédits détenus',
        transactions: 'Transactions',
        
        // Monnaies
        currency_usd: 'USD',
        currency_eur: 'EUR',
        currency_cdf: 'CDF',
        currency_btc: 'BTC',
        currency_eth: 'ETH',
    },
    
    en: {
        // Navigation
        home: 'Home',
        solution: 'Solution',
        platform: 'Platform',
        forests: 'Forests',
        map: 'Map',
        ia: 'AI',
        governance: 'Governance',
        impact: 'Impact',
        dashboard: 'Dashboard',
        vote: 'Vote',
        contact: 'Contact',
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        
        // Home
        hero_title: 'DRC Carbon Credit',
        hero_subtitle: 'Registry',
        hero_desc: 'Official platform for certification, tokenization and transparent trading of Congo Basin forest carbon credits.',
        access_platform: 'Access Platform',
        discover_solution: 'Discover Solution',
        
        // Trading
        buy: 'Buy',
        sell: 'Sell',
        price: 'Price',
        volume: 'Volume',
        available: 'Available',
        total_supply: 'Total Supply',
        connect_wallet: 'Connect Wallet',
        
        // Common
        learn_more: 'Learn more',
        submit: 'Submit',
        cancel: 'Cancel',
        save: 'Save',
        delete: 'Delete',
        edit: 'Edit',
        confirm: 'Confirm',
        search: 'Search',
        filter: 'Filter',
        all: 'All',
        active: 'Active',
        pending: 'Pending',
        completed: 'Completed',
        loading: 'Loading...',
        error: 'Error',
        success: 'Success',
        
        // Dashboard
        my_portfolio: 'My Portfolio',
        my_projects: 'My Projects',
        recent_activity: 'Recent Activity',
        balance: 'Balance',
        total_value: 'Total Value',
        credits_owned: 'Credits Owned',
        transactions: 'Transactions',
        
        // Currencies
        currency_usd: 'USD',
        currency_eur: 'EUR',
        currency_cdf: 'CDF',
        currency_btc: 'BTC',
        currency_eth: 'ETH',
    },
    
    ln: {
        // Lingala
        home: 'Ebandeli',
        solution: 'Eyano',
        platform: 'Esika ya mombongo',
        forests: 'Zamba',
        map: 'Karte',
        ia: 'IA',
        governance: 'Boyangeli',
        impact: 'Bopusi',
        dashboard: 'Tableau ya bokambi',
        vote: 'Vote',
        contact: 'Kosangana',
        login: 'Kokota',
        register: 'Komikomisa',
        logout: 'Kobima',
        
        hero_title: 'Credit Carbone ya RDC',
        hero_subtitle: 'Registre',
        hero_desc: 'Esika ya sika mpo na certification, tokenisation mpe koteka na bosembo ba crédits carbone ya zamba ya Bassin du Congo.',
        access_platform: 'Kokota na Plateforme',
        discover_solution: 'Koyeba Solution',
        
        buy: 'Kosomba',
        sell: 'Koteka',
        price: 'Ntalo',
        volume: 'Volume',
        available: 'Ezali',
        connect_wallet: 'Kokangisa Wallet',
        
        learn_more: 'Koyeba mingi',
        submit: 'Kotinda',
        cancel: 'Kolongola',
        save: 'Kobomba',
    },
    
    sw: {
        // Swahili
        home: 'Nyumbani',
        solution: 'Suluhisho',
        platform: 'Jukwaa',
        forests: 'Misitu',
        map: 'Ramani',
        ia: 'AI',
        governance: 'Utawala',
        impact: 'Athari',
        dashboard: 'Dashibodi',
        vote: 'Kura',
        contact: 'Mawasiliano',
        login: 'Ingia',
        register: 'Jisajili',
        logout: 'Toka',
        
        hero_title: 'Mikopo ya Kaboni DRC',
        hero_subtitle: 'Rejesta',
        hero_desc: 'Jukwaa rasmi la uthibitishaji, uwekaji tokeni na biashara ya uwazi ya mikopo ya kaboni ya misitu ya Bonde la Kongo.',
        access_platform: 'Fikia Jukwaa',
        discover_solution: 'Gundua Suluhisho',
        
        buy: 'Nunua',
        sell: 'Uza',
        price: 'Bei',
        volume: 'Kiasi',
        available: 'Inapatikana',
        connect_wallet: 'Unganisha Pochi',
        
        learn_more: 'Jifunze zaidi',
        submit: 'Wasilisha',
        cancel: 'Ghairi',
        save: 'Hifadhi',
    }
};

// Système de conversion de devises
const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    CDF: 2750,
    BTC: 0.000015,
    ETH: 0.00028,
    XCT: 0.25 // 1 XCT = 0.25 USD (simulation)
};

// Classe de gestion de l'internationalisation
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('xerus_lang') || 'fr';
        this.currentCurrency = localStorage.getItem('xerus_currency') || 'USD';
        this.init();
    }
    
    init() {
        this.updateLanguageSelector();
        this.updateCurrencySelector();
        this.translatePage();
        this.convertPrices();
    }
    
    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('xerus_lang', lang);
        this.translatePage();
        this.updateLanguageSelector();
    }
    
    setCurrency(currency) {
        this.currentCurrency = currency;
        localStorage.setItem('xerus_currency', currency);
        this.convertPrices();
        this.updateCurrencySelector();
    }
    
    translatePage() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[this.currentLang] && translations[this.currentLang][key]) {
                if (el.tagName === 'INPUT' && el.type === 'placeholder') {
                    el.placeholder = translations[this.currentLang][key];
                } else {
                    el.textContent = translations[this.currentLang][key];
                }
            }
        });
        
        // Traduire les placeholders
        const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
        placeholders.forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[this.currentLang] && translations[this.currentLang][key]) {
                el.placeholder = translations[this.currentLang][key];
            }
        });
        
        // Mettre à jour l'attribut lang de la page
        document.documentElement.lang = this.currentLang;
    }
    
    convertPrices() {
        const priceElements = document.querySelectorAll('[data-price-usd]');
        priceElements.forEach(el => {
            const usdPrice = parseFloat(el.getAttribute('data-price-usd'));
            const converted = this.convertPrice(usdPrice, 'USD', this.currentCurrency);
            const symbol = this.getCurrencySymbol(this.currentCurrency);
            
            if (el.tagName === 'INPUT') {
                el.value = `${symbol}${converted.toFixed(2)}`;
            } else {
                el.textContent = `${symbol}${converted.toFixed(2)}`;
            }
            el.setAttribute('data-price-displayed', converted);
            el.setAttribute('data-currency', this.currentCurrency);
        });
        
        // Mise à jour des totaux
        this.updateTotals();
    }
    
    convertPrice(amount, fromCurrency = 'USD', toCurrency = null) {
        const target = toCurrency || this.currentCurrency;
        const inUSD = amount / exchangeRates[fromCurrency];
        return inUSD * exchangeRates[target];
    }
    
    getCurrencySymbol(currency) {
        const symbols = {
            USD: '$',
            EUR: '€',
            CDF: 'FC',
            BTC: '₿',
            ETH: 'Ξ',
            XCT: 'XCT'
        };
        return symbols[currency] || currency;
    }
    
    updateLanguageSelector() {
        const selectors = document.querySelectorAll('.language-selector');
        selectors.forEach(selector => {
            selector.value = this.currentLang;
        });
    }
    
    updateCurrencySelector() {
        const selectors = document.querySelectorAll('.currency-selector');
        selectors.forEach(selector => {
            selector.value = this.currentCurrency;
        });
    }
    
    updateTotals() {
        const totalElements = document.querySelectorAll('[data-total]');
        totalElements.forEach(el => {
            const prices = el.querySelectorAll('[data-price-usd]');
            let total = 0;
            prices.forEach(priceEl => {
                total += parseFloat(priceEl.getAttribute('data-price-usd') || 0);
            });
            const converted = this.convertPrice(total);
            const symbol = this.getCurrencySymbol(this.currentCurrency);
            el.textContent = `${symbol}${converted.toFixed(2)}`;
        });
    }
    
    t(key) {
        return translations[this.currentLang]?.[key] || key;
    }
}

// Initialisation globale
const i18n = new I18n();

// Fonctions globales
function changeLanguage(lang) {
    i18n.setLanguage(lang);
}

function changeCurrency(currency) {
    i18n.setCurrency(currency);
}

function formatPrice(usdPrice) {
    const converted = i18n.convertPrice(usdPrice);
    const symbol = i18n.getCurrencySymbol(i18n.currentCurrency);
    return `${symbol}${converted.toFixed(2)}`;
}

// Exposer globalement
window.i18n = i18n;
window.changeLanguage = changeLanguage;
window.changeCurrency = changeCurrency;
window.formatPrice = formatPrice;