const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

const addToWishlist = async (req, res) => {
    try {
        const { productId } = req.body;

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        let wishlist = await Wishlist.findOne({ user: req.user.id });

        if (!wishlist) {
            wishlist = new Wishlist({
                user: req.user.id,
                products: []
            });
        }

        if (wishlist.products.includes(productId)) {
            return res.status(400).json({
                message: 'Product already in wishlist'
            });
        }

        wishlist.products.push(productId);
        await wishlist.save();

        res.json({
            message: 'Product added to wishlist',
            wishlist
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({
            user: req.user.id
        }).populate('products');

        res.json(wishlist || { products: [] });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const removeFromWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({
            user: req.user.id
        });

        if (!wishlist) {
            return res.status(404).json({
                message: 'Wishlist not found'
            });
        }

        wishlist.products = wishlist.products.filter(
            id => id.toString() !== req.params.productId
        );

        await wishlist.save();

        res.json({ message: 'Product removed from wishlist' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist
};