import axios from 'axios';

// استخدام رابط Render المرفوع مباشرة
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://ayman-center-store-1.onrender.com/api';

const API = axios.create({
  baseURL: BASE_URL,
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;