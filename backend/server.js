const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path'); // <--- إضافية لتحديد المسارات
const connectDB = require('./config/db');

const cors = require('cors');
app.use(cors({
  origin: '*', // أو يمكنك وضع رابط الفرونت إند الخاص بك لاحقاً للأمان
  credentials: true
}));

// استدعاء المسارات
const productRoutes = require('./routes/productRoutes'); 
const authRoutes = require('./routes/auth'); 

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json()); 

// إتاحة الوصول للصور المرفوعة في مجلد uploads كملفات عامة
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// تفعيل المسارات في السيرفر
app.use('/api/products', productRoutes); 
app.use('/api/auth', authRoutes); 

app.get('/', (req, res) => {
    res.send('Server is running successfully!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});