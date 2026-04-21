const express = require('express');
const router = express.Router();

router.get('/stats', (req, res) => {
    res.json({ success: true, stats: { users: 5, projects: 6, transactions: 3 } });
});

router.get('/users', (req, res) => {
    res.json({ success: true, users: [] });
});

module.exports = router;
