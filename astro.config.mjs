// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site on GitHub Pages: served from the domain root, so no `base`.
export default defineConfig({
  site: 'https://charandev0607.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // /projects/<slug>/index.html → clean URLs on GitHub Pages.
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404'),
    }),
  ],
});
