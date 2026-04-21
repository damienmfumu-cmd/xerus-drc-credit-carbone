const express = require('express');
const router = express.Router();
const { query } = require('../config/database');

router.get('/', async (req, res) => {
    try {
        const result = await query('SELECT * FROM projects ORDER BY id');
        res.json({ success: true, projects: result.rows });
    } catch (error) {
        res.json({ success: true, projects: [] });
    }
});

router.get('/:id', async (req, res) => {
    res.json({ success: true, project: { id: req.params.id, name: 'Projet test' } });
});

module.exports = router;
