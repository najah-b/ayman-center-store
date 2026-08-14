import React from 'react';

export default function About({ whatsappNumber }) {
  return (
    <div className="about-page-wrapper">
      
      {/* ─── قسم البانر الرئيسي ─── */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">أهلاً بكم في مركز أيمن</span>
          <h1 className="about-hero-title">
            جودة لكل بيئة.. <span>وخدمة ترضيك</span>
          </h1>
          <p className="about-hero-subtitle">
            نعمل بنشاط لشغف التميز وتقديم أفضل المنتجات والخدمات التي تلبي تطلعاتكم اليومية بأعلى معايير الدقة والاحترافية.
          </p>
        </div>
      </section>

      {/* ─── قسم الإحصائيات والأرقام ─── */}
      <section className="about-stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">+10</div>
            <div className="stat-label">سنوات من الخبرة</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">+5,000</div>
            <div className="stat-label">عميل سعيد</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">ضمان الجودة</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">دعم ومتابعة</div>
          </div>
        </div>
      </section>

      {/* ─── قسم الرؤية والرسالة ─── */}
      <section className="about-grid-section">
        <div className="info-card highlight-card">
          <div className="card-icon">🎯</div>
          <h3>رؤيتنا</h3>
          <p>
            أن نكون الخيار الأول والوجهة الموثوقة لعملائنا في توفير أحدث المنتجات بأعلى مستويات الجودة والأسعار التنافسية.
          </p>
        </div>

        <div className="info-card">
          <div className="card-icon">🚀</div>
          <h3>رسالتنا</h3>
          <p>
            تقديم تجربة تسوق فريدة وسلسة تعتمد على المصداقية، السرعة في التوصيل، والدعم المستمر لبناء علاقات طويلة الأمد مع عملائنا.
          </p>
        </div>
      </section>

      {/* ─── قسم قيمنا ─── */}
      <section className="about-values-section">
        <h2 className="section-title">لماذا تختار <span>مركز أيمن</span>؟</h2>
        <div className="values-grid">
          <div className="value-item">
            <div className="value-icon">💎</div>
            <h4>الجودة العالية</h4>
            <p>نحرص على انتقاء أفضل المنتجات بعناية لضمان رضاكم التام.</p>
          </div>

          <div className="value-item">
            <div className="value-icon">⚡</div>
            <h4>سرعة الاستجابة</h4>
            <p>فريقنا جاهز دائماً لتلبية طلباتكم واستفساراتكم دون تأخير.</p>
          </div>

          <div className="value-item">
            <div className="value-icon">🤝</div>
            <h4>الشفافية والأمان</h4>
            <p>تعاملات واضحة وطرق دفع ميسرة تشمل الشراء المباشر وشام كاش.</p>
          </div>
        </div>
      </section>

      {/* ─── قسم التواصل والدعم ─── */}
      <section className="about-contact-card">
        <div className="contact-card-content">
          <h2>هل لديك أي استفسار؟</h2>
          <p>فريق خدمة العملاء جاهز للرد على جميع أسئلتك ومساعدتك في اختيار المنتجات المناسبة.</p>
          
          <div className="contact-actions-wrapper">
            <a 
              href={`https://wa.me/${whatsappNumber}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="about-whatsapp-btn"
            >
              💬 تواصل معنا عبر الواتساب
            </a>
          </div>

          <div className="contact-hours-tag">
            🕒 أوقات العمل: يومياً من 9:00 صباحاً حتى 10:00 مساءً
          </div>
        </div>
      </section>

    </div>
  );
}