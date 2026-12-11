// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://samuellauro.github.io',
  // CSS embutido no HTML: menos requisições e carregamento mais rápido
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
