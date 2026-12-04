import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        site: fileURLToPath(new URL('./index.html', import.meta.url)),
        teamBuildingGuide: fileURLToPath(new URL('./guides/zoom-team-building-games/index.html', import.meta.url)),
      },
    },
  },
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
