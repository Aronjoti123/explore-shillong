import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: '/explore-shillong/',

  server: {
    port: 3000,
    open: false,
    host: true,
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});