const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// مسار تسجيل الدخول والتحقق من حساب الأدمن أو الزبون
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // حساب الأدمن المعتمد لإدارة المتجر
        if (email === "admin@ayman.com" && password === "ayman1234") {
            const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '2h' });
            return res.json({ token, role: 'admin', username: 'أيمن (المسؤول)' });
        }
        
        // حساب زبون افتراضي للتجربة والتسوق
        if (email === "user@test.com" && password === "user1234") {
            const token = jwt.sign({ role: 'customer' }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '2h' });
            return res.json({ token, role: 'customer', username: 'زبون مركز أيمن' });
        }

        return res.status(400).json({ message: "خطأ! البريد الإلكتروني أو كلمة المرور غير صحيحة." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;