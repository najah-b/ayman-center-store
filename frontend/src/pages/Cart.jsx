import React from 'react';

export default function Cart({ cart, updateCartQuantity, onCheckout }) {
  const totalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  // دالة إنشاء وإرسال الطلب عبر الواتساب
  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    const phoneNumber = "963985043310"; // الرقم بدون علامة +

    // صياغة تفاصيل المنتجات في الرسالة
    let message = `مرحباً، أرغب بإتمام الطلب من مركز أيمن:\n\n`;
    
    cart.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      message += `${index + 1}. *${item.product.name}*\n`;
      message += `   - الكمية: ${item.quantity}\n`;
      message += `   - السعر: ${itemTotal.toLocaleString()} ل.س\n\n`;
    });

    message += `--------------------------------\n`;
    message += `*الإجمالي الكلي:* ${totalPrice.toLocaleString()} ل.س\n`;
    message += `--------------------------------\n`;
    message += `أرجو تأكيد الطلب وتحديد آلية التوصيل.`;

    // ترميز النص ليتوافق مع رابط URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // فتح الواتساب في نافذة جديدة
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="page-wrapper cart-container">
      <h2 className="cart-title">سلة التسوق</h2>
      
      {cart.length === 0 ? (
        <p className="empty-cart-msg">السلة فارغة حالياً.</p>
      ) : (
        <div className="cart-content">
          {cart.map(item => {
            const productId = item.product._id || item.product.id;
            return (
              <div key={productId} className="cart-item">
                
                {/* حاوية الاسم */}
                <div className="item-info">
                  <span className="item-name">{item.product.name}</span>
                </div>
                
                {/* حاوية أزرار التحكم والسعر */}
                <div className="item-controls">
                  <button className="qty-btn" onClick={() => updateCartQuantity(productId, -1)}>-</button>
                  <span className="item-qty">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateCartQuantity(productId, 1)}>+</button>
                  <span className="item-price">{(item.product.price * item.quantity).toLocaleString()} ل.س</span>
                </div>
                
              </div>
            );
          })}
          
          <div className="cart-summary">
            <h3>الإجمالي: {totalPrice.toLocaleString()} ل.س</h3>
            
            <div className="cart-actions">
              <button className="action-btn sham-btn" onClick={onCheckout}>
                الدفع عبر شام كاش 💳
              </button>
              <button className="action-btn whatsapp-btn" onClick={handleWhatsAppCheckout}>
                إتمام الطلب عبر واتساب 💬
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}