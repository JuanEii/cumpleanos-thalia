import { defineConfig } from 'vite';

// Base relativa para que funcione desde cualquier subcarpeta (GitHub Pages, file://, Netlify).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2018',
  },
  server: {
    open: true,
    port: 5173,
  },
});
