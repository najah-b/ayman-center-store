import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import Home from './pages/Home';
import Store from './pages/Store';
import Cart from './pages/Cart';
import About from './pages/About';
import './App.css'; // استدعاء التنسيقات الجديدة

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  
  const navigate = useNavigate();
  const location = useLocation();

  // الإعدادات الافتراضية
  const [whatsappNumber] = useState('0933111222');
  const [shamCashMerchantId] = useState('SC-77291');

  // إضافة منتج للسلة
  const addToCart = (product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  // تعديل كمية المنتج بالسلة
  const updateCartQuantity = (productId, change) => {
    const updated = cart.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean);
    setCart(updated);
  };

  return (
    <div className="app-container" style={{ direction: 'rtl' }}>
      
      {/* ─── شريط التنقل العلوي (Navbar) المتناسق مع التصميم ─── */}
      <nav className="navbar">
        <div className="navbar-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-text">مركز <span>أيمن</span></div>
        </div>
        
        <div className="nav-links">
          <button className={location.pathname === '/' ? 'active' : ''} onClick={() => navigate('/')}>الرئيسية</button>
          <button className={location.pathname === '/store' ? 'active' : ''} onClick={() => navigate('/store')}>المتجر</button>
          <button className={location.pathname === '/about' ? 'active' : ''} onClick={() => navigate('/about')}>من نحن</button>
        </div>
        
        <div className="nav-actions">
          <button className="cart-btn" onClick={() => navigate('/cart')}>
            🛒 <span className="cart-badge">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </button>
          <button className="login-btn" onClick={() => navigate('/login')}>تسجيل الدخول</button>
        </div>
      </nav>

      {/* ─── عرض الصفحات ديناميكياً ─── */}
      <main style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home setCurrentTab={(tab) => navigate(tab === 'home' ? '/' : `/${tab}`)} />} />
          <Route path="/store" element={<Store products={products} onAddToCart={addToCart} />} />
          <Route path="/cart" element={
            <Cart 
              cart={cart} 
              updateCartQuantity={updateCartQuantity} 
              onCheckout={() => alert(`جاري فتح بوابة شام كاش للتاجر: ${shamCashMerchantId}`)} 
            />
          } />
          <Route path="/about" element={<About whatsappNumber={whatsappNumber} />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      {/* ─── زر واتساب عائم ثابت أسفل الشاشة ─── */}
      <a 
        href={`https://wa.me/${whatsappNumber}`} 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '20px',
          backgroundColor: '#25D366',
          color: 'white',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '30px',
          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.3)',
          zIndex: 1000,
          textDecoration: 'none'
        }}
        title="تواصل معنا عبر واتساب"
      >
        💬
      </a>

      {/* ─── التذييل السفلي (Footer) ─── */}
      <footer className="main-footer">
        <div style={{ fontWeight: 'bold', color: '#1f2937' }}>مركز أيمن</div>
        <div style={{ color: '#9ca3af', fontSize: '13px', margin: '5px 0' }}>جودة لكل بيئة.. وخدمة ترضيك</div>
        
        <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '10px' }}>
          &copy; {new Date().getFullYear()} مركز أيمن. جميع الحقوق محفوظة.
        </div>
      </footer>

    </div>
  );
}