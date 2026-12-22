// @ts-check
import { defineConfig } from 'astro/config';

// User site on GitHub Pages: served from the domain root, so no `base`.
export default defineConfig({
  site: 'https://charandev0607.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // Keep /404.html at the root so GitHub Pages picks it up.
    format: 'directory',
  },
});
