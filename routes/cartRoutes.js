const express = require('express');
const router = express.Router();

const { body } = require('express-validator');
const validateRequest = require('../middleware/validationMiddleware');

const {
    addToCart,
    getCart,
    removeFromCart
} = require('../controllers/cartController');

const { authMiddleware } = require('../middleware/authMiddleware');

router.post(
    '/add',
    authMiddleware,
    [
        body('productId').notEmpty().withMessage('Product ID is required'),
        body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
    ],
    validateRequest,
    addToCart
);

router.get('/', authMiddleware, getCart);
router.delete('/:productId', authMiddleware, removeFromCart);

module.exports = router;