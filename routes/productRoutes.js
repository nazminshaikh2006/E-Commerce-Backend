const express = require('express');
const router = express.Router();

const { body } = require('express-validator');
const validateRequest = require('../middleware/validationMiddleware');

const {
    createProduct, getProducts, updateProduct, deleteProduct
} = require('../controllers/productController');

const {
    authMiddleware, adminMiddleware
} = require('../middleware/authMiddleware');

const productValidation = [
    body('name').notEmpty().withMessage('Product name is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Enter a valid price'),
    body('stock').optional().isInt({ min: 0 }).withMessage('Stock cannot be negative')
];

router.get('/', getProducts);

router.post( "/", authMiddleware,adminMiddleware,productValidation, validateRequest, createProduct);

router.put(
    '/:id',
    authMiddleware,
    adminMiddleware,
    productValidation,
    validateRequest,
    updateProduct
);

router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;