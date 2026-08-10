// src/components/CartView.jsx
import React from 'react';
import { ShoppingBag, Trash2, Minus, Plus, Send, Smartphone } from 'lucide-react';

export default function CartView({ 
  cart, updateQuantity, removeFromCart, getCartTotal, 
  handleWhatsAppOrder, handleShamCashPayment, setCurrentPage 
}) {
  return (
    <div>
      <h3 className="text-2xl font-extrabold text-gray-900 mb-6 flex items-center gap-2">
        <ShoppingBag className="w-7 h-7 text-blue-600" /> سلة المشتريات الخاصة بك
      </h3>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center max-w-xl mx-auto border border-gray-100 shadow-sm">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-xl font-bold text-gray-700">سلتك لا تحتوي على أي منتجات حالياً.</p>
          <button
            onClick={() => setCurrentPage('home')}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all shadow-md"
          >
            العودة للأقسام والمنتجات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-2xl bg-gray-100 flex-shrink-0" />
                  <div>
                    <h5 className="font-extrabold text-gray-900 text-sm sm:text-base">{item.name}</h5>
                    <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2.5 py-0.5 rounded-full mt-1 font-bold">{item.category}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0">
                  <div className="flex items-center gap-3 bg-gray-100 px-3 py-1.5 rounded-xl">
                    <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-500 hover:text-red-600 p-1"><Minus className="w-4 h-4" /></button>
                    <span className="font-bold text-sm text-gray-800 min-w-[1.5rem] text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-500 hover:text-blue-600 p-1"><Plus className="w-4 h-4" /></button>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-gray-400 block font-semibold">المجموع</span>
                    <span className="font-black text-gray-950 text-base sm:text-lg">{(item.price * item.quantity).toLocaleString()} ل.س</span>
                  </div>

                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2"><Trash2 className="w-5 h-5" /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm h-fit">
            <h4 className="font-extrabold text-gray-900 text-lg mb-4">ملخص الفاتورة</h4>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>عدد المواد الإجمالي:</span>
                <span className="font-bold">{cart.reduce((sum, i) => sum + i.quantity, 0)} قطع</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between text-base font-black text-indigo-950">
                <span>المجموع الكلي:</span>
                <span className="text-xl text-blue-700">{getCartTotal().toLocaleString()} ل.س</span>
              </div>
            </div>

            <div className="space-y-3">
              <button onClick={handleWhatsAppOrder} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow">
                <Send className="w-5 h-5" /> إرسال الطلب عبر واتساب
              </button>
              <button onClick={handleShamCashPayment} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow">
                <Smartphone className="w-5 h-5" /> الدفع الإلكتروني (Sham Cash)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}