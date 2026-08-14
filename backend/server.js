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

// 3. إعداد CORS بشكل صحيح
app.use(cors({
    origin: '*', // يمكن استبدالها برابط الفرونت إند في الإنتاج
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