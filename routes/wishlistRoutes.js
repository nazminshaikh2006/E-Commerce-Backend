const express = require('express');
const router = express.Router();

const { body } = require('express-validator');
const validateRequest = require('../middleware/validationMiddleware');

const {
    addToWishlist,
    getWishlist,
    removeFromWishlist
} = require('../controllers/wishlistController');

const { authMiddleware } = require('../middleware/authMiddleware');

router.post(
    '/add',
    authMiddleware,
    [
        body('productId').notEmpty().withMessage('Product ID is required')
    ],
    validateRequest,
    addToWishlist
);

router.get('/', authMiddleware, getWishlist);
router.delete('/:productId', authMiddleware, removeFromWishlist);

module.exports = router;