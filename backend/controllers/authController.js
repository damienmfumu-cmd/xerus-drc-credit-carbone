const bcrypt = require('bcryptjs');
const { query } = require('../config/database');
const { generateToken } = require('../utils/jwt');

const register = async (req, res) => {
    try {
        const { full_name, email, password, wallet_address, phone, province } = req.body;
        
        const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ success: false, message: 'Email déjà utilisé' });
        }
        
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);
        
        const result = await query(
            `INSERT INTO users (full_name, email, password_hash, wallet_address, phone, province, role, status) 
             VALUES ($1, $2, $3, $4, $5, $6, 'user', 'active') RETURNING id, full_name, email, role`,
            [full_name, email, password_hash, wallet_address || null, phone || null, province || null]
        );
        
        const user = result.rows[0];
        const token = generateToken(user);
        
        res.status(201).json({ success: true, token, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const result = await query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ success: false, message: 'Identifiants invalides' });
        }
        
        const user = result.rows[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Identifiants invalides' });
        }
        
        await query('UPDATE users SET last_login = NOW(), login_count = login_count + 1 WHERE id = $1', [user.id]);
        
        const token = generateToken(user);
        delete user.password_hash;
        
        res.json({ success: true, token, user: { id: user.id, full_name: user.full_name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getMe = async (req, res) => {
    res.json({ success: true, user: req.user });
};

module.exports = { register, login, getMe };
