import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3001,
    host: true,
    hmr: {
      port: 3001,
    },
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    chunkSizeWarningLimit: 1000, // 1MB gacha ruxsat berish
    rollupOptions: {
      output: {
        manualChunks: {
          // React asosiy kutubxonalari
          'react-vendor': ['react', 'react-dom'],
          // React Router
          'router': ['react-router-dom'],
          // Redux
          'redux': ['@reduxjs/toolkit', 'react-redux'],
          // UI kutubxonalari
          'ui-libs': ['lucide-react', 'react-hot-toast'],
          // Barcode va scanner
          'scanner': ['react-barcode'],
        },
        // Fayl nomlarini optimizatsiya qilish
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId
            ? chunkInfo.facadeModuleId.split('/').pop()?.replace(/\.[^/.]+$/, '')
            : 'chunk';
          return `js/${facadeModuleId}-[hash].js`;
        },
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') || [];
          const ext = info[info.length - 1];
          if (/\.(css)$/.test(assetInfo.name || '')) {
            return `css/[name]-[hash].${ext}`;
          }
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico)$/i.test(assetInfo.name || '')) {
            return `img/[name]-[hash].${ext}`;
          }
          return `assets/[name]-[hash].${ext}`;
        },
        entryFileNames: 'js/[name]-[hash].js',
      },
    },
    // PWA uchun service worker va manifest fayllarini copy qilish
    copyPublicDir: true,
  },
  // PWA uchun public papkadagi fayllarni to'g'ri serve qilish
  publicDir: 'public',
  define: {
    'import.meta.env.VITE_API_URL': JSON.stringify(process.env.VITE_API_URL || 'http://localhost:3000'),
  },
});
