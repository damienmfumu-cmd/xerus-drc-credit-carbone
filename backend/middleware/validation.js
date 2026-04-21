const { body, validationResult } = require('express-validator');

const validate = (validations) => {
    return async (req, res, next) => {
        for (let validation of validations) await validation.run(req);
        const errors = validationResult(req);
        if (errors.isEmpty()) return next();
        return res.status(400).json({ success: false, errors: errors.array() });
    };
};

const registerValidation = [
    body('full_name').notEmpty().isLength({ min: 3 }),
    body('email').isEmail(),
    body('password').isLength({ min: 8 })
];

const loginValidation = [
    body('email').isEmail(),
    body('password').notEmpty()
];

module.exports = { validate, registerValidation, loginValidation };
