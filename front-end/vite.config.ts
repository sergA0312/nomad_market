import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <--- 1. ДОБАВИТЬ ЭТОТ ИМПОРТ

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <--- 2. ДОБАВИТЬ ЭТО В МАССИВ ПЛАГИНОВ
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      }
    }
  }
})