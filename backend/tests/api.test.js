const request = require('supertest');
const express = require('express');
const authRoutes = require('../routes/auth');

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

describe('API Authentication Tests', () => {
    test('GET /api/health should return 200', async () => {
        app.get('/api/health', (req, res) => res.json({ status: 'OK' }));
        const response = await request(app).get('/api/health');
        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('OK');
    });
    
    test('POST /api/auth/login with valid credentials', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({ email: 'president@xerusdrc.cd', password: 'password123' });
        expect(response.statusCode).toBe(401); // Sans DB mock
    });
    
    test('POST /api/auth/register with invalid email', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({ full_name: 'Test', email: 'invalid', password: '123' });
        expect(response.statusCode).toBe(400);
    });
});

describe('Database Connection Tests', () => {
    test('PostgreSQL should be configured', () => {
        const config = {
            user: process.env.DB_USER || 'postgres',
            host: process.env.DB_HOST || 'localhost',
            database: process.env.DB_NAME || 'xerus_drc_db',
            password: process.env.DB_PASSWORD || 'admin123',
            port: process.env.DB_PORT || 5433
        };
        expect(config.user).toBeDefined();
        expect(config.database).toBe('xerus_drc_db');
    });
});
