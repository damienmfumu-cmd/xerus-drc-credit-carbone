const express = require('express');
const router = express.Router();
const { query } = require('../config/database');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('admin'), async (req, res) => {
    try {
        const result = await query('SELECT id, full_name, email, role FROM users');
        res.json({ success: true, users: result.rows });
    } catch (error) {
        res.json({ success: true, users: [] });
    }
});

module.exports = router;
