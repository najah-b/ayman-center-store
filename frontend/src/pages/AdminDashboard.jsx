import React, { useState } from 'react';

const AdminDashboard = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('غذائية');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('📦');

    const handleAddProduct = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ name, price: Number(price), category, description, image })
            });

            if (response.ok) {
                alert('تم حفظ المنتج بنجاح في قاعدة بيانات MongoDB!');
                setName(''); setPrice(''); setDescription('');
            } else {
                alert('فشل إضافة المنتج، تأكد من صلاحيات المسؤول.');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '20px', direction: 'rtl' }}>
            <h2>لوحة تحكم الإدارة - مركز أيمن</h2>
            <div style={{ border: '1px solid #cbd5e0', padding: '20px', borderRadius: '8px', backgroundColor: '#f7fafc' }}>
                <h3>إضافة منتج جديد للمتجر</h3>
                <form onSubmit={handleAddProduct}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>اسم المنتج: </label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>السعر (ل.س): </label>
                        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>القسم المخصص: </label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
                            <option value="غذائية">غذائية</option>
                            <option value="بسكويت">بسكويت</option>
                            <option value="مشروبات">مشروبات</option>
                            <option value="علكة">علكة</option>
                            <option value="منظفات">منظفات</option>
                            <option value="شيبس">شيبس</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>وصف المنتج: </label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '8px', marginTop: '5px' }}></textarea>
                    </div>
                    <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#38a169', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>حفظ وإضافة للمتجر 💾</button>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;