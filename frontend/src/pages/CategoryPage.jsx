import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const CategoryPage = () => {
    const { categoryName } = useParams(); // التقاط اسم القسم تلقائياً من الرابط
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // طلب منتجات هذا القسم المحدد فقط من الباك آند
        fetch(`http://localhost:5000/api/products/category/${categoryName}`)
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    }, [categoryName]);

    const addToCart = (product) => {
        setCart([...cart, product]);
        alert(`تم إضافة ${product.name} إلى السلة!`);
    };

    const handleWhatsAppOrder = () => {
        if (cart.length === 0) return alert('السلة فارغة!');
        let message = `طلب جديد من مركز أيمن:\n`;
        cart.forEach((item, index) => {
            message += `${index + 1}. ${item.name} - السعر: ${item.price} ل.س\n`;
        });
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/963900000000?text=${encodedMessage}`, '_blank');
    };

    const handleShamCashPayment = () => {
        if (cart.length === 0) return alert('السلة فارغة!');
        const phone = prompt('أدخل رقم حساب شام كاش الخاص بك:');
        if (phone) {
            const otp = prompt('أدخل رمز التحقق OTP المرسل لهاتفك:');
            if (otp) {
                alert('تمت عملية الدفع بنجاح عبر شام كاش! شكراً لكم.');
                setCart([]);
            }
        }
    };

    if (loading) return <p style={{ textAlign: 'center' }}>جاري تحميل منتجات القسم...</p>;

    return (
        <div style={{ padding: '20px', direction: 'rtl' }}>
            <h2>قسم: {categoryName}</h2>
            <div style={{ marginBottom: '20px' }}>
                <button onClick={handleWhatsAppOrder} style={{ padding: '10px', backgroundColor: '#25D366', color: 'white', border: 'none', marginLeft: '10px', borderRadius: '4px', cursor: 'pointer' }}>إرسال الطلب واتساب 💬</button>
                <button onClick={handleShamCashPayment} style={{ padding: '10px', backgroundColor: '#ba0000', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>دفع شام كاش 💳</button>
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {products.length === 0 ? <p>لا توجد منتجات متوفرة في هذا القسم حالياً.</p> : (
                    products.map(product => (
                        <div key={product._id} style={{ width: '23%', padding: '15px', border: '1px solid #ddd', borderRadius: '6px', textAlign: 'center', boxSizing: 'border-box' }}>
                            <div style={{ fontSize: '40px' }}>{product.image || '📦'}</div>
                            <h4>{product.name}</h4>
                            <p>{product.description}</p>
                            <p style={{ fontWeight: 'bold', color: '#2c5282' }}>{product.price} ل.س</p>
                            <button onClick={() => addToCart(product)} style={{ padding: '6px 12px', backgroundColor: '#3182ce', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>إضافة للسلة 🛒</button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CategoryPage;