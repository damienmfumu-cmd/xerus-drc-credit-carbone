const express = require('express');
const router = express.Router();

router.post('/register-project', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Projet enregistré avec succès',
        project: { code: 'XERUS-' + Date.now().toString(36), status: 'pending' }
    });
});

router.get('/project/:code', (req, res) => {
    res.json({ success: true, project: { code: req.params.code, status: 'pending' } });
});

module.exports = router;
