const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// استدعاء مسارات المنتجات الجديدة
const productRoutes = require('./routes/productRoutes'); 

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json()); 

// تفعيل مسارات المنتجات في السيرفر
app.use('/api/products', productRoutes); 

app.get('/', (req, res) => {
    res.send('Server is running successfully!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});