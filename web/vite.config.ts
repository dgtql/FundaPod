import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Output goes into ../fundapod/static/ so FastAPI's existing StaticFiles
// mount keeps serving it from /static. `base: '/static/'` rewrites asset
// URLs in the production bundle to match that mount; in dev we want the
// app at `/` so `http://localhost:5173/` Just Works.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/static/' : '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: path.resolve(__dirname, '../fundapod/static'),
    emptyOutDir: true,
    sourcemap: true,
  },
  server: {
    port: 5173,
    proxy: {
      // Matches `fundapod serve` default. (Switched from 8000 → 8001 after
      // a stuck zombie-socket episode on Windows; 8001 is the new permanent
      // dev port. FastAPI in prod ignores this — it serves the SPA from
      // the same origin.)
      '/api': 'http://127.0.0.1:8001',
    },
  },
}));
