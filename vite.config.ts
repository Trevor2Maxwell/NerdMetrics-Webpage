import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  server: {
    port: Number(process.env.PORT || 5173),
    strictPort: true,
    host: '0.0.0.0',
  },
  preview: {
    port: Number(process.env.PORT || 4173),
    host: '0.0.0.0',
  },
});
