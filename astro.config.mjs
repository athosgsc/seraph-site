import { defineConfig } from 'astro/config';

export default defineConfig({
  // Estilos e scripts sempre em arquivo, para uma CSP sem 'unsafe-inline' (demanda 33).
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
