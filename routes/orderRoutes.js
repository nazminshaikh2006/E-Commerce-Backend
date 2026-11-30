const express = require('express');
const router = express.Router();

const { body } = require('express-validator');
const validateRequest = require('../middleware/validationMiddleware');

const {
    createOrder,
    getOrderHistory,
    updateOrderStatus
} = require('../controllers/orderController');

const {
    authMiddleware,
    adminMiddleware
} = require('../middleware/authMiddleware');

router.post(
    '/',
    authMiddleware,
    [
        body('addressId').notEmpty().withMessage('Address ID is required')
    ],
    validateRequest,
    createOrder
);

router.get('/history', authMiddleware, getOrderHistory);

router.put(
    '/:id/status',
    authMiddleware,
    adminMiddleware,
    [
        body('status')
            .isIn(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'])
            .withMessage('Invalid order status')
    ],
    validateRequest,
    updateOrderStatus
);

module.exports = router;