// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://ebbi.com.br',
  // Gera /autoavaliacao_nr-1.html, que o GitHub Pages serve em /autoavaliacao_nr-1 (mesma URL do site antigo).
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--fonte-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '100 900',
            style: 'normal',
            src: ['./node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
          },
        ],
      },
    },
  ],
});
