const { verifyToken } = require('../utils/jwt');
const { query } = require('../config/database');

const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = verifyToken(token);
            if (!decoded) return res.status(401).json({ success: false, message: 'Token invalide' });
            
            const result = await query('SELECT id, full_name, email, role, status FROM users WHERE id = $1', [decoded.id]);
            if (result.rows.length === 0) return res.status(401).json({ success: false, message: 'Utilisateur non trouvé' });
            
            req.user = result.rows[0];
            next();
        } catch (error) {
            res.status(500).json({ success: false, message: 'Erreur serveur' });
        }
    } else {
        res.status(401).json({ success: false, message: 'Token requis' });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) return res.status(401).json({ success: false, message: 'Non authentifié' });
        if (!roles.includes(req.user.role)) return res.status(403).json({ success: false, message: 'Accès refusé' });
        next();
    };
};

module.exports = { protect, authorize };
