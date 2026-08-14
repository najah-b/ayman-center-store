import React from 'react';
import logo from '../assets/logo.jpg';

import API from '../api/config';

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await API.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('خطأ في جلب المنتجات:', error);
    }
  };
  fetchProducts();
}, []);

export default function Home({ setCurrentTab }) {
  return (
    <div className="home-page">
      {/* 1. قسم البانر العلوي (Hero) */}
      <section className="hero-section custom-hero-padding">
        <div className="hero-content">
          <h1 className="hero-main-title">
            <span className="text-gray-custom">أهلا بكم </span>
            <span className="text-red-custom">في </span>
            <span className="text-gray-custom">مركز </span>
            <span className="text-red-custom">أيمن</span>
          </h1>

          <p className="hero-subtitle">نحن نؤمن بأن الجودة هي حق للجميع</p>

          <button className="hero-btn" onClick={() => setCurrentTab('store')}>
            تصفح الآن
          </button>
        </div>

        <div className="hero-image-wrapper">
          <img 
            src={logo} 
            alt="مركز أيمن" 
            className="hero-custom-image"
          />
        </div>
      </section>



      {/* 3. قسم بانر العروض (مع خلفية محسّنة جديدة) */}
      <section className="promo-banner new-promo-bg">
        <div className="promo-content">
          <h2 className="promo-title">
            <span>اكتشف </span>
            <span>التشكيلة </span>
            <span className="text-highlight">الجديدة </span>
            <span>في </span>
            <span className="text-highlight">متجرنا</span>
          </h2>
          <p className="promo-subtitle">
            أفضل المنتجات بأسعار تنافسية وضمان شامل
          </p>
        </div>
      </section>
      
      {/* 2. قسم أزرار التنقل السريعة (مرتبة رأسياً وتحت بعضها) */}
      <section className="navigation-actions-section">
        <h2 className="section-title">وجهتك السريعة داخل المتجر</h2>
        <div className="action-buttons-vertical">
          <button className="nav-action-btn primary" onClick={() => setCurrentTab('store')}>
            🛒 تصفح المتجر الآن
          </button>
          <button className="nav-action-btn secondary" onClick={() => setCurrentTab('about')}>
            ℹ️ من نحن
          </button>
        </div>
      </section>


      {/* 4. قسم "من نحن" مصغر */}
      <section className="home-about-mini">
        <div className="about-mini-card">
          <h3>لماذا مركز أيمن؟</h3>
          <p>
            نسعى دائماً لتقديم أفضل المنتجات وأعلى مستويات الجودة مع توفير تجربة تسوق سهلة وسريعة، وخدمة عملاء متكاملة تلبي احتياجاتكم.
          </p>
        </div>
      </section>

      
        {/* 3. شريط المزايا السريعة */}
        <section className="quick-bar">
          <div className="quick-item">
            <div className="quick-icon">🚀</div>
            <div>
              <h4>توصيل سريع</h4>
              <p>شحن مباشر لجميع المناطق</p>
            </div>
          </div>
          <div className="quick-divider"></div>
          <div className="quick-item">
            <div className="quick-icon">🛡️</div>
            <div>
              <h4>جودة مضمونة</h4>
              <p>منتجات موثوقة 100%</p>
            </div>
          </div>
          <div className="quick-divider"></div>
          <div className="quick-item">
            <div className="quick-icon">💬</div>
            <div>
              <h4>دعم متواصل</h4>
              <p>خدمة زبائن على مدار الساعة</p>
            </div>
          </div>
        </section>

    </div>
  );
}