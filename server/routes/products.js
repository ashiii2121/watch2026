const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const { auth, adminAuth } = require('../middleware/auth');

// GET all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET products by category
router.get('/category/:category', async (req, res) => {
    try {
        const products = await Product.find({ category: req.params.category });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET products by gender
router.get('/gender/:gender', async (req, res) => {
    try {
        const products = await Product.find({ gender: req.params.gender });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET trending products
router.get('/trending', async (req, res) => {
    try {
        const products = await Product.find({ isTrending: true }).limit(4);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(product);
    } catch (err) {
        // Handle invalid ObjectId format
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(500).json({ message: err.message });
    }
});

// POST new product (Admin)
router.post('/', [
    auth,
    adminAuth,
    body('name').trim().isLength({ min: 3, max: 200 }).withMessage('Name must be 3-200 characters'),
    body('price').isFloat({ min: 0.01 }).withMessage('Price must be greater than 0'),
    body('category').isIn(['Richard Mille', 'Patek Philippe', 'Rolex']).withMessage('Invalid category'),
    body('gender').isIn(['Male', 'Female']).withMessage('Invalid gender'),
    body('image').notEmpty().withMessage('Image is required'),
    body('description').optional().trim()
], async (req, res) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const product = new Product({
            name: req.body.name,
            price: req.body.price,
            image: req.body.image,
            category: req.body.category,
            gender: req.body.gender,
            description: req.body.description,
            isTrending: req.body.isTrending || false,
            colorVariants: req.body.colorVariants || []
        });

        const newProduct = await product.save();
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE product (Admin)
router.put('/:id', [
    auth,
    adminAuth,
    body('name').optional().trim().isLength({ min: 3, max: 200 }),
    body('price').optional().isFloat({ min: 0.01 }),
    body('category').optional().isIn(['Richard Mille', 'Patek Philippe', 'Rolex']),
    body('gender').optional().isIn(['Male', 'Female'])
], async (req, res) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        // Build update object to include all fields
        const updateData = {
            name: req.body.name,
            price: req.body.price,
            image: req.body.image,
            category: req.body.category,
            gender: req.body.gender,
            description: req.body.description,
            isTrending: req.body.isTrending
        };

        // Include colorVariants if provided
        if (req.body.colorVariants !== undefined) {
            updateData.colorVariants = req.body.colorVariants;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE product (Admin)
router.delete('/:id', auth, adminAuth, async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
