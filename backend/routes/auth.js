const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// 1. مسار تسجيل حساب جديد POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, phone, role } = req.body;

        // التحقق من وجود المستخدم مسبقاً
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'البريد الإلكتروني مُسجل بالفعل' });
        }

        // إنشاء مستخدم جديد (التشفير يتم تلقائياً في الـ Model)
        const newUser = new User({ name, email, password, phone, role: role || 'customer' });
        await newUser.save();

        res.status(201).json({ 
            message: 'تم إنشاء الحساب بنجاح', 
            user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } 
        });
    } catch (error) {
        res.status(500).json({ message: 'حدث خطأ في الخادم', error: error.message });
    }
});

// 2. مسار تسجيل الدخول POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // حساب الأدمن المعتمد السريع (اختياري)
        if (email === "admin@ayman.com" && password === "ayman1234") {
            const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '2h' });
            return res.json({ token, role: 'admin', username: 'أيمن (المسؤول)' });
        }

        // البحث عن المستخدم في قاعدة البيانات
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "خطأ! البريد الإلكتروني أو كلمة المرور غير صحيحة." });
        }

        // مطابقة كلمة المرور المشفرة
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "خطأ! البريد الإلكتروني أو كلمة المرور غير صحيحة." });
        }

        // إنشاء رمز JWT يتضمن معرف المستخدم ودوره
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET || 'secret_key', 
            { expiresIn: '2h' }
        );

        return res.json({ 
            token, 
            role: user.role, 
            username: user.name,
            userId: user._id 
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;