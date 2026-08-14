import React from 'react';
import { User, LogIn, UserPlus } from 'lucide-react';

import API from '../api/config';

// عند الضغط على زر الدخول:
const handleLogin = async (credentials) => {
  try {
    const response = await API.post('/auth/login', credentials);
    localStorage.setItem('token', response.data.token);
  } catch (error) {
    console.error('خطأ في تسجيل الدخول:', error);
  }
};

export default function LoginRegister({ 
  isRegistering, setIsRegistering, handleLogin, handleRegister,
  loginEmail, setLoginEmail, loginPassword, setLoginPassword,
  regName, setRegName, regEmail, setRegEmail, regPhone, setRegPhone, regPassword, setRegPassword
}) {
  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-8" dir="rtl">
      
      {!isRegistering ? (
        /* ─── نموذج تسجيل الدخول ─── */
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="text-center mb-6 flex flex-col items-center">
            <div className="bg-blue-100 text-blue-700 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-3">
              <LogIn size={24} />
            </div>
            <h3 className="text-xl font-black text-gray-900">تسجيل الدخول للمتجر</h3>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">البريد الإلكتروني</label>
            <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-blue-600" placeholder="ayman@example.com" required />
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">كلمة المرور</label>
            <input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-blue-600" placeholder="••••••••" required />
          </div>
          
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-md">دخول آمن</button>
          
          <p className="text-center text-sm text-gray-500 pt-2">
            ليس لديك حساب؟{' '}
            <button type="button" onClick={() => setIsRegistering(true)} className="text-blue-600 font-bold hover:underline">
              سجل الآن
            </button>
          </p>
        </form>
      ) : (
        /* ─── نموذج إنشاء حساب جديد ─── */
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="text-center mb-6 flex flex-col items-center">
            <div className="bg-green-100 text-green-700 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-3">
              <UserPlus size={24} />
            </div>
            <h3 className="text-xl font-black text-gray-900">إنشاء حساب جديد</h3>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">الاسم الكامل</label>
            <input type="text" value={regName} onChange={e => setRegName(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-green-600" required />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">البريد الإلكتروني</label>
            <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-green-600" required />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">رقم الهاتف (اختياري)</label>
            <input type="tel" value={regPhone} onChange={e => setRegPhone(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-green-600" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">كلمة المرور</label>
            <input type="password" value={regPassword} onChange={e => setRegPassword(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-green-600" required />
          </div>

          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-md">إنشاء الحساب</button>

          <p className="text-center text-sm text-gray-500 pt-2">
            لديك حساب بالفعل؟{' '}
            <button type="button" onClick={() => setIsRegistering(false)} className="text-blue-600 font-bold hover:underline">
              تسجيل الدخول
            </button>
          </p>
        </form>
      )}

    </div>
  );
}