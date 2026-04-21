const express = require('express');
const router = express.Router();

router.get('/proposals', (req, res) => {
    res.json({ success: true, proposals: [
        { id: 1, title: 'Construction école Inongo', votes_for: 450, votes_against: 120 },
        { id: 2, title: 'Forage puits Bikoro', votes_for: 380, votes_against: 95 }
    ]});
});

router.post('/', (req, res) => {
    res.json({ success: true, message: 'Vote enregistré' });
});

module.exports = router;
