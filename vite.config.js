import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relativa: o mesmo build funciona no GitHub Pages (/aurum-imports/) e em qualquer hospedagem.
export default defineConfig({
  base: './',
  plugins: [react()],
});
