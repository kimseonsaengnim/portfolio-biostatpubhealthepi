import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// For GitHub Pages project sites (e.g. https://<user>.github.io/<repo>/),
// uncomment and set `site` and `base` below before deploying.
export default defineConfig({
  output: 'static',
  // site: 'https://your-username.github.io',
  // base: '/portfolio-site',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
