const express = require('express');
const router = express.Router();

const { body } = require('express-validator');
const validateRequest = require('../middleware/validationMiddleware');

const {
    addAddress,
    getAddresses,
    updateAddress,
    deleteAddress
} = require('../controllers/addressController');

const { authMiddleware } = require('../middleware/authMiddleware');

const addressValidation = [
    body('fullName').notEmpty().withMessage('Full name is required'),
    body('phone').notEmpty().withMessage('Phone number is required'),
    body('street').notEmpty().withMessage('Street is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('postalCode').notEmpty().withMessage('Postal code is required'),
    body('country').notEmpty().withMessage('Country is required')
];

router.post('/', authMiddleware, addressValidation, validateRequest, addAddress);
router.get('/', authMiddleware,getAddresses);
router.put('/:id', authMiddleware, updateAddress);
router.delete('/:id', authMiddleware, deleteAddress);

module.exports = router;