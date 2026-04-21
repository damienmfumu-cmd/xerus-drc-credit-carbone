// Monitoring XERUS DRC - Sentry + LogRocket

// Sentry - Suivi des erreurs
if (typeof Sentry !== 'undefined') {
    Sentry.init({
        dsn: 'https://your-sentry-dsn@sentry.io/project',
        environment: 'production',
        tracesSampleRate: 0.1,
        integrations: [new Sentry.BrowserTracing()]
    });
}

// LogRocket - Session replay
if (typeof LogRocket !== 'undefined') {
    LogRocket.init('your-logrocket-app-id');
    
    // Intégration Sentry + LogRocket
    if (typeof Sentry !== 'undefined') {
        LogRocket.getSessionURL(sessionURL => {
            Sentry.configureScope(scope => {
                scope.setExtra('sessionURL', sessionURL);
            });
        });
    }
}

// Métriques personnalisées
class PerformanceMonitor {
    constructor() {
        this.metrics = {};
        this.init();
    }
    
    init() {
        // Mesurer le temps de chargement
        window.addEventListener('load', () => {
            const perfData = performance.getEntriesByType('navigation')[0];
            this.logMetric('page_load_time', perfData.loadEventEnd - perfData.loadEventStart);
            this.logMetric('dom_ready', perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart);
        });
        
        // Observer les Core Web Vitals
        if ('web-vital' in window) {
            webVital.getCLS(this.logMetric.bind(this, 'cls'));
            webVital.getFID(this.logMetric.bind(this, 'fid'));
            webVital.getLCP(this.logMetric.bind(this, 'lcp'));
        }
    }
    
    logMetric(name, value) {
        console.log(`📊 [${name}]: ${value}`);
        
        // Envoyer à Sentry
        if (typeof Sentry !== 'undefined') {
            Sentry.metrics.set(name, value, 'second');
        }
        
        // Stocker localement
        this.metrics[name] = value;
    }
    
    trackEvent(category, action, label, value) {
        console.log(`📈 Event: ${category} - ${action} - ${label} - ${value}`);
        
        // Google Analytics (si présent)
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                event_category: category,
                event_label: label,
                value: value
            });
        }
    }
    
    trackError(error, context = {}) {
        console.error('❌ Error:', error, context);
        
        if (typeof Sentry !== 'undefined') {
            Sentry.captureException(error, { extra: context });
        }
    }
}

// Initialiser le monitoring
const monitor = new PerformanceMonitor();

// Exposer globalement
window.monitor = monitor;

// Exemple d'utilisation
monitor.trackEvent('user', 'login', 'success');
monitor.trackEvent('trading', 'buy_xct', 'completed', 100);

console.log('✅ Monitoring XERUS DRC activé !');
