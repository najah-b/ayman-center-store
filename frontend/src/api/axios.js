import axios from 'axios';
// frontend/src/api/config.js
export const API_URL = "https://ayman-center-store-1.onrender.com";
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

// إضافة التوكن تلقائياً في هيدر كل طلب
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;