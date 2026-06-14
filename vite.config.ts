import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          mui: ['@mui/material', '@mui/icons-material', '@mui/x-date-pickers'],
          charts: ['recharts'],
          vendor: ['react', 'react-dom', 'react-hook-form', 'zustand', 'dayjs']
        }
      }
    }
  }
});
