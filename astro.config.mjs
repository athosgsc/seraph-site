import { defineConfig } from 'astro/config';
import site from './src/config/site.json' with { type: 'json' };

export default defineConfig({
  // Domínio provisório, até o Athos confirmar (src/config/site.json).
  site: site.dominio,
  // Estilos e scripts sempre em arquivo, para uma CSP sem 'unsafe-inline' (demanda 33).
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
