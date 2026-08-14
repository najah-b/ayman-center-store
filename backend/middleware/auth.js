const jwt = require('jsonwebtoken');

// 1. التحقق من وجود رمز JWT وصحته
const verifyToken = (req, res, next) => {
    // قراءة الرمز من هيدر الطلب Authorization: Bearer <TOKEN>
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'غير مصرح: يرجى تسجيل الدخول أولاً' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // فك تشفير الـ Token والتحقق من صلاحيته
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
        req.user = decoded; // إلحاق بيانات المستخدم بالطلب (id, role)
        next(); // الانتقال إلى المعالج التالي
    } catch (error) {
        return res.status(403).json({ message: 'رمز الدخول غير صالح أو انتهت صلاحيته' });
    }
};

// 2. التحقق من صلاحية الأدمن حصراً
const verifyAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user && req.user.role === 'admin') {
            next();
        } else {
            return res.status(403).json({ message: 'وصول مرفوض: هذه الخاصية مخصصة للآدمن فقط' });
        }
    });
};

module.exports = { verifyToken, verifyAdmin };