import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite com plugin React e ambiente de teste do Vitest
export default defineConfig({
  plugins: [react()],
  build: {
    // Alvo amplo para compatibilidade entre navegadores
    target: 'es2019',
    sourcemap: false,
  },
  test: {
    // Os testes cobrem apenas utilitários puros, sem DOM
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
});
