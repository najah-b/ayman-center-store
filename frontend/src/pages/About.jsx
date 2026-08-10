import React from 'react';

export default function About({ whatsappNumber }) {
  return (
    // أضفنا الكلاس page-wrapper لضمان نفس الحجم الموحد
    <div className="page-wrapper about-container">
      
      {/* تعديل عنوان من نحن */}
      <h2 className="about-title-custom">
        <span style={{ color: '#dc2626' }}>من </span>
        <span style={{ color: '#4b5563' }}>نحن</span>
      </h2>

      <p className="about-description">
        مرحباً بكم في <strong>مركز أيمن </strong>، وجهتكم الأولى لتأمين كافة الاحتياجات الغذائية والتموينية بجودة عالية وأسعار تنافسية. تأسس مركزنا لخدمتكم وتوفير تجربة تسوق سهلة وموثوقة تدعم الدفع الفوري والطلب السريع.
      </p>
      
      <div className="about-icon"></div>

      <section className="contact-banner">
        {/* تصغير العبارة وإضافة تنسيق لها */}
        <h2 className="contact-title-custom">يسعدنا تواصلكم المباشر معنا</h2>
        
        <div className="contact-grid">
          <div className="contact-card-item">
            <span>📞 خدمة العملاء:</span>
            <strong>XXXX-XXXX-XX</strong>
          </div>
          <div className="contact-card-item">
            <span>💬 واتساب المبيعات:</span>
            <strong>{whatsappNumber}</strong>
          </div>
        </div>
        <p className="contact-hours">📍 متاحون من السبت إلى الخميس: 8 صباحاً - 10 مساءً</p>
      </section>
    </div>
  );
}