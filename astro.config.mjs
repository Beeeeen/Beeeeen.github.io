// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // User-site: served from the domain root, so no `base` is needed.
  // `site` is what makes sitemap.xml and canonical URLs absolute.
  site: 'https://beeeeen.github.io',
  integrations: [sitemap()],
  build: {
    // Emit /projects/quant/index.html so URLs stay extension-less.
    format: 'directory',
  },
  compressHTML: true,
});
