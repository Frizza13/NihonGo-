import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-supabase': ['@supabase/supabase-js'],
          'vendor-data': ['@tanstack/react-query', '@tanstack/react-virtual', 'minisearch', 'zustand', 'idb'],
          'vendor-forms': ['react-hook-form', '@hookform/resolvers', 'zod'],
          'curriculum-seed': [
            './src/data/seed/kana.json',
            './src/data/seed/vocab.n5.json',
            './src/data/seed/kanji.n5.json',
            './src/data/seed/grammar.n5.json',
            './src/data/seed/reading.n5.json',
            './src/data/seed/exam.n5.json',
            './src/data/seed/modules.json',
          ],
          'kana-mnemonics': ['./src/data/mnemonics/kanaMnemonics.ts'],
        },
      },
    },
  },
});
