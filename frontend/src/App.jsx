import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Store from './pages/Store';
import Cart from './pages/Cart';
import About from './pages/About';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  
  const navigate = useNavigate();
  const location = useLocation();

// تعريف رابط الأساس مع خيار احتياطي لرابط Render المرفوع
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://ayman-center-store-1.onrender.com/api';

const fetchProducts = () => {
  fetch(`${API_BASE_URL}/products`)
    .then((res) => res.json())
    .then((data) => setProducts(data))
    .catch((err) => console.error('خطأ في جلب المنتجات:', err));
};

  // جلب المنتجات فور فتح التطبيق
  useEffect(() => {
    fetchProducts();
  }, []);

  // بيانات المستخدم والتوكن
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  // الإعدادات الافتراضية
  const [whatsappNumber] = useState('+963985043310');
  const [shamCashMerchantId] = useState('SC-77291');

  // إضافة منتج للسلة
  const addToCart = (product) => {
    const productId = product._id || product.id;
    const existing = cart.find(item => (item.product._id || item.product.id) === productId);
    if (existing) {
      setCart(cart.map(item => (item.product._id || item.product.id) === productId ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  // تعديل كمية المنتج بالسلة
  const updateCartQuantity = (productId, change) => {
    const updated = cart.map(item => {
      const currentId = item.product._id || item.product.id;
      if (currentId === productId) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean);
    setCart(updated);
  };

  // تسجيل الخروج
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="app-container" style={{ direction: 'rtl' }}>
      
      {/* ─── شريط التنقل العلوي (Navbar) ─── */}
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

          {user?.role === 'admin' && (
            <button 
              className="admin-btn" 
              onClick={() => navigate('/admin')}
              style={{ 
                backgroundColor: '#ef4444', 
                color: 'white', 
                marginLeft: '8px', 
                padding: '8px 14px', 
                borderRadius: '8px', 
                border: 'none', 
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '14px'
              }}
            >
              لوحة التحكم
            </button>
          )}

          {token ? (
            <button className="login-btn" onClick={handleLogout} style={{ backgroundColor: '#ef4444', color: 'white' }}>
              تسجيل خروج
            </button>
          ) : (
            <button className="login-btn" onClick={() => navigate('/login')}>
              تسجيل الدخول
            </button>
          )}
        </div>
      </nav>

      {/* ─── عرض الصفحات ─── */}
      <main style={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home setCurrentTab={(tab) => navigate(tab === 'home' ? '/' : `/${tab}`)} />} />
          
          {/* هنا نمرر المنتجات المستجلبة والدالة المستدعاة للتحديث */}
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
          <Route path="/register" element={<Register />} />

          {/* نمرر دالة fetchProducts للأدمن ليحدث القائمة فور الإضافة أو التعديل */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard onProductChange={fetchProducts} />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>

      {/* ─── التذييل (Footer) ─── */}
      <footer className="main-footer" style={{ paddingBottom: '30px', transform: 'translateY(-15px)' }}>
        <div style={{ fontWeight: 'bold', color: '#1f2937' }}>مركز أيمن</div>
        <div style={{ color: '#9ca3af', fontSize: '13px', margin: '3px 0' }}>
          جودة لكل بيئة.. وخدمة ترضيك
        </div>
        
        <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '6px' }}>
          &copy; {new Date().getFullYear()} مركز أيمن. جميع الحقوق محفوظة.
        </div>
      </footer>

    </div>
  );
}