import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist', // المجلد الذي ينتج بعد عملية الـ Build
  },
  server: {
    port: 5173,
    // توجيه طلبات Localhost إلى Render أثناء التطوير المحلي
    proxy: {
      '/api': {
        target: 'https://ayman-center-store-1.onrender.com',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})