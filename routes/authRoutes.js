const express = require('express');
const router = express.Router();

const { body } = require('express-validator');

const { register, login } = require('../controllers/authController');
const validateRequest = require('../middleware/validationMiddleware');

router.post(
    '/register',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Enter a valid email'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    ],
    validateRequest,
    register
);

router.post('/login', login);

module.exports = router;