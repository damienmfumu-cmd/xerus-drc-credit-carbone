const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ success: true, transactions: [] });
});

router.post('/', (req, res) => {
    res.json({ success: true, message: 'Transaction created' });
});

module.exports = router;
