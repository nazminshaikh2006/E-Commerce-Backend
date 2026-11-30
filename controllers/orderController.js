const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Address = require('../models/Address');

const createOrder = async (req, res) => {
    try {
        const { addressId } = req.body;

        const address = await Address.findOne({
            _id: addressId,
            user: req.user.id
        });

        if (!address) {
            return res.status(404).json({
                message: 'Address not found'
            });
        }

        const cart = await Cart.findOne({
            user: req.user.id
        }).populate('items.product');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: 'Your cart is empty'
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of cart.items) {
            const product = item.product;

            if (!product || product.stock < item.quantity) {
                return res.status(400).json({
                    message: 'Insufficient stock for a product'
                });
            }

            totalAmount += product.price * item.quantity;

            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price
            });
        }

        for (const item of cart.items) {
            await Product.findByIdAndUpdate(item.product._id, {
                $inc: { stock: -item.quantity }
            });
        }

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            address: addressId,
            totalAmount
        });

        cart.items = [];
        await cart.save();

        res.status(201).json({
            message: 'Order placed successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const getOrderHistory = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        })
        .populate('items.product')
        .populate('address')
        .sort({ createdAt: -1 });

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const validStatuses = [
            'Pending',
            'Processing',
            'Shipped',
            'Delivered',
            'Cancelled'
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid order status'
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.json({
            message: 'Order status updated successfully',
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { createOrder,getOrderHistory,updateOrderStatus };