// backend/models/Product.js
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { 
        type: String, 
        required: true,
        enum: ['غذائية', 'بسكويت', 'مشروبات', 'علكة', 'منظفات', 'شيبس'] 
    },
    price: { type: Number, required: true },
    description: { type: String },
    image: { type: String, default: '📦' }
});

module.exports = mongoose.model('Product', ProductSchema);