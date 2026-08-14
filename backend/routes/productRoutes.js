const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Product = require('../models/Product'); 
const { verifyToken } = require('../middleware/auth'); 

// --- إعدادات رفع الصور باستخدام Multer ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage });


// 1. جلب كافة المنتجات (متاح للجميع)
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: 'فشل في جلب البيانات', error: err.message });
    }
});

// 2. جلب المنتجات بحسب القسم (متاح للجميع)
router.get('/category/:categoryName', async (req, res) => {
    try {
        const category = req.params.categoryName;
        const filteredProducts = await Product.find({ category: category });
        res.json(filteredProducts);
    } catch (err) {
        res.status(500).json({ message: 'فشل في جلب البيانات', error: err.message });
    }
});

// 3. إضافة منتج جديد (محمي - يتطلب توكن رفع الملفات/البيانات)
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
    const { name, category, price, description, imageUrl } = req.body;

    try {
        // تحديد الصورة: إذا تم رفع ملف نأخذ مساره، وإلا نستخدم رابط الصورة الخارجي
        let finalImage = imageUrl || '📦';
        if (req.file) {
            finalImage = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const newProduct = new Product({
            name,
            category,
            price: Number(price),
            description,
            image: finalImage,
            imageUrl: finalImage
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        res.status(400).json({ message: 'فشل حفظ المنتج في قاعدة البيانات', error: err.message });
    }
});

// 4. تعديل منتج (محمي)
router.put('/:id', verifyToken, upload.single('image'), async (req, res) => {
    const { name, category, price, description, imageUrl } = req.body;

    try {
        const updateData = {
            name,
            category,
            price: Number(price),
            description
        };

        if (req.file) {
            updateData.image = `http://localhost:5000/uploads/${req.file.filename}`;
            updateData.imageUrl = updateData.image;
        } else if (imageUrl) {
            updateData.image = imageUrl;
            updateData.imageUrl = imageUrl;
        }

        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ message: 'المنتج غير موجود' });
        }
        res.json(updatedProduct);
    } catch (err) {
        res.status(400).json({ message: 'فشل في تعديل المنتج', error: err.message });
    }
});

// 5. حذف منتج (محمي)
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'المنتج غير موجود' });
        }
        res.json({ message: 'تم حذف المنتج بنجاح' });
    } catch (err) {
        res.status(500).json({ message: 'فشل عملية الحذف', error: err.message });
    }
});

module.exports = router;