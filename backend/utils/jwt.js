const jwt = require('jsonwebtoken');

const generateToken = (user) => {
    return jwt.sign(
        { id: user.id, email: user.email, role: user.role, full_name: user.full_name },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
};

const verifyToken = (token) => {
    try { return jwt.verify(token, process.env.JWT_SECRET); } 
    catch (error) { return null; }
};

module.exports = { generateToken, verifyToken };
