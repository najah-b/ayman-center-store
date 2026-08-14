import React, { useState, useEffect } from 'react';
import { CheckCircle, ShoppingCart } from 'lucide-react';

export default function Store({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);

  // جلب المنتجات من الباك إند مباشرة
  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (err) {
      console.error('خطأ في جلب المنتجات:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    if (onAddToCart) onAddToCart(product);
    setNotification(`تمت إضافة ${product.name} للسلة`);
    setTimeout(() => setNotification(null), 3000);
  };

  const categories = ['الكل', 'بسكويت', 'شيبس', 'غذائية', 'منظفات', 'مشروبات', 'علكة'];
  
  const filteredProducts = selectedCategory === 'الكل' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="page-content store-page" dir="rtl">
      {notification && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <CheckCircle size={20} />
          <span>{notification}</span>
        </div>
      )}

      <header className="mb-10 text-center">
        <h2 className="category-title mx-auto">{selectedCategory}</h2>
        
        <div className="categories-container">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`category-filter-btn ${
                selectedCategory === cat ? '' : 'inactive'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <p className="text-center">جاري تحميل المنتجات...</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product._id || product.id} className="custom-product-card">
              <div className="product-img-box">
                <img 
                  src={product.imageUrl || product.image || `http://localhost:5000${product.image}`} 
                  alt={product.name} 
                />
              </div>
              <div className="p-2">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-[var(--primary-color)] font-bold text-xl mb-4">
                  {product.price?.toLocaleString()} ل.س
                </p>
              </div>
              <button 
                onClick={() => handleAddToCart(product)}
                className="add-to-cart-btn"
              >
                <ShoppingCart size={18} />
                إضافة للسلة
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}