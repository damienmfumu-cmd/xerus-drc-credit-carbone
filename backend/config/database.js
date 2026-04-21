const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'xerus_drc_db',
    password: process.env.DB_PASSWORD || 'admin123',
    port: process.env.DB_PORT || 5433,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Erreur de connexion PostgreSQL:', err.message);
    } else {
        console.log('✅ Connecté à PostgreSQL - Base xerus_drc_db');
        release();
    }
});

const query = async (text, params) => {
    const start = Date.now();
    try {
        const res = await pool.query(text, params);
        const duration = Date.now() - start;
        console.log(`📊 Requête: ${text.substring(0, 50)}... - ${duration}ms`);
        return res;
    } catch (error) {
        console.error('❌ Erreur:', error.message);
        throw error;
    }
};

module.exports = { pool, query };
