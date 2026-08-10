import React from 'react';

export default function Header({ currentTab, setCurrentTab, cartCount }) {
  return (
    <header className="navbar">
      <div className="navbar-logo" onClick={() => setCurrentTab('home')}>
        <div className="logo-text">مركز <span>أيمن</span></div>
      </div>
      
      <nav className="nav-links">
        <button className={currentTab === 'home' ? 'active' : ''} onClick={() => setCurrentTab('home')}>الرئيسية</button>
        <button className={currentTab === 'store' ? 'active' : ''} onClick={() => setCurrentTab('store')}>المتجر</button>
        <button className={currentTab === 'about' ? 'active' : ''} onClick={() => setCurrentTab('about')}>من نحن</button>
      </nav>
      
      <div className="nav-actions">
        <button className="cart-btn" onClick={() => setCurrentTab('cart')}>
          🛒 <span className="cart-badge">{cartCount}</span>
        </button>
        <button className="login-btn" onClick={() => alert('قيد التطوير')}>تسجيل الدخول</button>
      </div>
    </header>
  );
}