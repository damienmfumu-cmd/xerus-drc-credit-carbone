const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'XERUS DRC - API Publique',
            version: '2.0.0',
            description: `
# Bienvenue sur l'API officielle du Registre National Carbone de la RDC

Cette API vous permet d'accéder aux données publiques du marché carbone congolais :
- Projets carbone enregistrés
- Transactions XCT
- Statistiques globales
- Articles de blog

**Contact** : api@xerusdrc.cd | **Licence** : MIT
            `,
            contact: {
                name: 'XERUS DRC Support',
                email: 'api@xerusdrc.cd',
                url: 'https://xerusdrc.cd'
            },
            license: {
                name: 'MIT',
                url: 'https://opensource.org/licenses/MIT'
            }
        },
        servers: [
            {
                url: 'http://localhost:5001',
                description: 'Serveur de développement'
            },
            {
                url: 'https://api.xerusdrc.cd',
                description: 'Serveur de production'
            }
        ],
        tags: [
            { name: 'Public', description: 'Données accessibles sans authentification' },
            { name: 'Blog', description: 'Articles et commentaires' },
            { name: 'Transparence', description: 'Registre public des transactions' }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Token JWT obtenu via /api/auth/login'
                }
            }
        }
    },
    apis: ['./routes/*.js'] // Analyse toutes les routes pour générer la doc
};

const specs = swaggerJsdoc(options);

module.exports = (app) => {
    // Documentation Swagger UI
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
        customCss: '.swagger-ui .topbar { background-color: #0a0a1a; border-bottom: 2px solid #ffd700; } .swagger-ui .topbar a { color: #ffd700; }',
        customSiteTitle: 'XERUS DRC API Documentation'
    }));
    
    // Spécification JSON brute
    app.get('/api-docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(specs);
    });
    
    console.log('📚 API Docs disponible sur http://localhost:5001/api-docs');
};
