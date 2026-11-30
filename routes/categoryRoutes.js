const express = require('express');
const router = express.Router();

const { body } = require('express-validator');
const validateRequest = require('../middleware/validationMiddleware');

const {
    createCategory,
    getCategories,
    deleteCategory
} = require('../controllers/categoryController');

const {
    authMiddleware,
    adminMiddleware
} = require('../middleware/authMiddleware');

router.get('/', getCategories);

router.post(
    '/',
    authMiddleware,
    adminMiddleware,
    [
        body('name').notEmpty().withMessage('Category name is required')
    ],
    validateRequest,
    createCategory
);

router.delete('/:id', authMiddleware, adminMiddleware, deleteCategory);

module.exports = router;