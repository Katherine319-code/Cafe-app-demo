import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  /* En GitHub Pages la página vive en /nombre-del-repo/ (lo define el workflow) */
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
});
