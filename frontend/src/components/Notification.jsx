// src/components/Notification.jsx
import React from 'react';
import { X } from 'lucide-react';

export default function Notification({ showNotification, onClose }) {
  if (!showNotification) return null;

  return (
    <div className={`fixed top-4 left-4 right-4 md:left-auto md:w-96 z-50 p-4 rounded-xl shadow-2xl transition-all duration-300 flex items-center gap-3 text-white border ${
      showNotification.type === 'error' ? 'bg-red-600 border-red-500' : 
      showNotification.type === 'info' ? 'bg-blue-600 border-blue-500' : 'bg-emerald-600 border-emerald-500'
    }`}>
      <div className="flex-1 text-sm font-semibold">{showNotification.text}</div>
      <button onClick={onClose} className="hover:opacity-75">
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}