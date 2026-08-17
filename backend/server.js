const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// استدعاء المسارات
const productRoutes = require('./routes/productRoutes'); 
const authRoutes = require('./routes/auth'); 

// 1. تحميل متغيرات البيئة أولاً
dotenv.config();

// 2. الاتصال بقاعدة البيانات
connectDB();

const app = express();

// 3. إعداد CORS بالسماح لـ Netlify و Render والبيئة المحلية
app.use(cors({
    origin: (origin, callback) => {
        // السماح بالطلبات التي بدون origin (مثل تطبيقات الموبايل أو Postman)
        if (!origin) return callback(null, true);
        
        // السماح بالطلبات القادمة من netlify أو onrender أو localhost
        if (
            origin.endsWith('.netlify.app') || 
            origin.endsWith('.onrender.com') || 
            origin.includes('localhost')
        ) {
            return callback(null, true);
        }
        
        callback(new Error('Not allowed by CORS'));
    },
    credentials: true
}));

app.use(express.json()); 

// إتاحة الوصول للصور المرفوعة
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// تفعيل المسارات
app.use('/api/products', productRoutes); 
app.use('/api/auth', authRoutes); 

app.get('/', (req, res) => {
    res.send('Server is running successfully!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});