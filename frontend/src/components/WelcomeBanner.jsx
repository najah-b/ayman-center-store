// src/components/WelcomeBanner.jsx
import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function WelcomeBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white rounded-3xl p-6 sm:p-10 mb-8 relative overflow-hidden shadow-lg">
      <div className="relative z-10 max-w-2xl">
        <span className="bg-yellow-400 text-blue-950 text-xs font-black uppercase px-3 py-1 rounded-full">الفرع الرئيسي - سوريا</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-2">أهلاً بكم في مركز أيمن</h2>
        <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
          نوفر لكم تشكيلة شاملة من السلع الغذائية، البسكويت، المشروبات الباردة والساخنة، العلكة، المنظفات والبطاطا المقرمشة. اطلب الآن بسهولة!
        </p>
        <button 
          onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-yellow-400 text-blue-950 font-bold px-6 py-3 rounded-2xl text-sm hover:bg-yellow-300 transition-all shadow-md"
        >
          ابدأ التسوق الآن
        </button>
      </div>
      <div className="absolute left-0 bottom-0 top-0 w-1/3 hidden lg:flex items-center justify-center opacity-10">
        <ShoppingBag className="w-72 h-72 text-white" />
      </div>
    </div>
  );
}