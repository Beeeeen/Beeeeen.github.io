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
    // Emit /projects/<slug>/index.html so URLs stay extension-less.
    format: 'directory',
    // The whole stylesheet is ~4 KB gzipped. Inlining it removes two
    // render-blocking round-trips, which beats cross-page caching on a site
    // this small. Revisit if the CSS grows past roughly 15 KB gzipped.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
