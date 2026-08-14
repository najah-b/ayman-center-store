import React, { useState } from 'react';
import API from '../api/axios'; // 1. استدعاء ملف axios المعدل

import API from '../api/config';

const handleAddProduct = async (formData) => {
  try {
    await API.post('/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    alert('تمت إضافة المنتج بنجاح');
  } catch (error) {
    console.error('خطأ في رفع المنتج:', error);
  }
};

const AddProduct = () => {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('غذائية');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleAddProduct = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            // 2. استخدام API.post مباشرة دون الحاجة لكتابة الهيدر والـ URL كاملاً
            const response = await API.post('/products', {
                name,
                category,
                price: Number(price),
                description
            });

            setSuccess('تم إضافة المنتج بنجاح!');
            setName('');
            setPrice('');
            setDescription('');
        } catch (err) {
            // جلب رسالة الخطأ القادمة من الباك إند
            setError(err.response?.data?.message || 'فشل إضافة المنتج');
        }
    };

    return (
        <div style={{ maxWidth: '480px', margin: '40px auto', padding: '24px', direction: 'rtl', fontFamily: "'Cairo', sans-serif" }}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>إضافة منتج جديد - مركز أيمن</h2>

            {error && <div style={{ backgroundColor: '#fff5f5', color: '#e53e3e', padding: '10px', borderRadius: '8px', marginBottom: '15px' }}>{error}</div>}
            {success && <div style={{ backgroundColor: '#f0fdf4', color: '#166534', padding: '10px', borderRadius: '8px', marginBottom: '15px' }}>{success}</div>}

            <form onSubmit={handleAddProduct}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>اسم المنتج:</label>
                    <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        required 
                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>الفئة:</label>
                    <select 
                        value={category} 
                        onChange={(e) => setCategory(e.target.value)}
                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                    >
                        <option value="غذائية">غذائية</option>
                        <option value="بسكويت">بسكويت</option>
                        <option value="مشروبات">مشروبات</option>
                        <option value="علكة">علكة</option>
                        <option value="منظفات">منظفات</option>
                        <option value="شيبس">شيبس</option>
                    </select>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>السعر:</label>
                    <input 
                        type="number" 
                        value={price} 
                        onChange={(e) => setPrice(e.target.value)} 
                        required 
                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                    />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold' }}>الوصف (اختياري):</label>
                    <textarea 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box', minHeight: '80px' }}
                    />
                </div>

                <button 
                    type="submit" 
                    style={{ width: '100%', padding: '12px', backgroundColor: '#dc2626', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                    إضافة المنتج
                </button>
            </form>
        </div>
    );
};

export default AddProduct;