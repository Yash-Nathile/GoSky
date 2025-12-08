// vite.config.js (create/update in frontend root)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false
      },
      '/assets': {  // ← Add this block
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false
      }
    }
  }
});