import React from 'react';
import logo from '../assets/logo.jpg'; 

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
        
        {/* الصورة من الاستيراد (logo) */}
        <div className="hero-image-wrapper">
          <img 
            src={logo} 
            alt="مركز أيمن" 
            className="hero-custom-image"
          />
        </div>
      </section>

      {/* 2. بطاقات الميزات */}
      <section className="features-container">
        <div className="feature-card">
          <div className="feature-icon">💎</div>
          <h3>جودة استثنائية</h3>
          <p className="feature-desc">نختار شركاءنا وموردينا بعناية فائقة لنضمن لك منتجاً يدوم طويلاً وبأفضل كفاءة ممكنة.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏷️</div>
          <h3>أسعار واقعية</h3>
          <p className="feature-desc">توازن بين الجودة العالية والسعر المنطقي، لأننا نؤمن أن التميز يجب أن يكون متاحاً للجميع.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🛡️</div>
          <h3>دعم مستمر</h3>
          <p className="feature-desc">فريقنا متاح دائماً للإجابة على استفساراتكم وتقديم الدعم الفني اللازم قبل وبعد عملية البيع.</p>
        </div>
      </section>
    </div>
  );
}