// backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // استدعاء موديل المنتج بنجاح

// 1. مسار GET: جلب المنتجات بحسب القسم
router.get('/category/:categoryName', async (req, res) => {
    try {
        const category = req.params.categoryName;
        const filteredProducts = await Product.find({ category: category });
        res.json(filteredProducts);
    } catch (err) {
        res.status(500).json({ message: 'فشل في جلب البيانات', error: err.message });
    }
});

// 2. مسار POST: إضافة منتج جديد
router.post('/', async (req, res) => {
    const { name, category, price, description, image } = req.body;

    try {
        const newProduct = new Product({
            name,
            category,
            price,
            description,
            image
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        res.status(400).json({ message: 'فشل حفظ المنتج في قاعدة البيانات', error: err.message });
    }
});

module.exports = router;