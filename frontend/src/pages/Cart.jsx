import React from 'react';

export default function Cart({ cart, updateCartQuantity, onCheckout }) {
  const totalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div className="page-wrapper cart-container">
      <h2 className="cart-title">سلة التسوق</h2>
      
      {cart.length === 0 ? (
        <p className="empty-cart-msg">السلة فارغة حالياً.</p>
      ) : (
        <div className="cart-content">
          {cart.map(item => (
            <div key={item.product.id} className="cart-item">
              
              {/* حاوية الاسم فقط */}
              <div className="item-info">
                <span className="item-name">{item.product.name}</span>
              </div>
              
              {/* حاوية أزرار التحكم والسعر بجانبهما */}
              <div className="item-controls">
               
                <button className="qty-btn" onClick={() => updateCartQuantity(item.product.id, -1)}>-</button>
                <span className="item-qty">{item.quantity}</span>
                <button className="qty-btn" onClick={() => updateCartQuantity(item.product.id, 1)}>+</button>
               <span className="item-price">{item.product.price * item.quantity} ل.س</span>
              </div>
              
            </div>
          ))}
          
          <div className="cart-summary">
            <h3>الإجمالي: {totalPrice} ل.س</h3>
            
            <div className="cart-actions">
                <button className="action-btn sham-btn" onClick={onCheckout}>الدفع عبر شام كاش 💳</button>
                <button className="action-btn whatsapp-btn" onClick={onCheckout}>إتمام الطلب عبر واتساب 💬</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}