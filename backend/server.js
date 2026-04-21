const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const { pool } = require('./config/database');

// Importer les routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const blogRoutes = require('./routes/blog');
const transparencyRoutes = require('./routes/transparency');
const paymentsRoutes = require('./routes/payments');

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les fichiers statiques du frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/transparency', transparencyRoutes);
app.use('/api/payments', paymentsRoutes);

// Route de test API
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'XERUS DRC API is running' });
});

// Route test DB
app.get('/api/db/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, full_name, email, role FROM users');
        res.json({ success: true, users: result.rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Route principale (frontend)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Démarrer le serveur
app.listen(PORT, '0.0.0.0', () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════╗');
    console.log('║                                                ║');
    console.log('║   🚀 XERUS DRC - Registre National Carbone    ║');
    console.log('║   🌍 http://localhost:' + PORT + '                       ║');
    console.log('║   ✅ PostgreSQL • Hedera • dMRV • BaaS         ║');
    console.log('║   🇨🇩 République Démocratique du Congo         ║');
    console.log('║                                                ║');
    console.log('╚════════════════════════════════════════════════╝');
    console.log('');
});
