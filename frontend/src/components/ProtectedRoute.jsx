import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  // التحقق من وجود التوكن أو دور الأدمن في localStorage
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // إذا لم يكن مسجلاً أو ليس أدمن يتم توجيهه لصفحة التسجيل
  if (!token || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  return children;
}