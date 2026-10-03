import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bedrockrtos.github.io',
  trailingSlash: 'ignore',
  redirects: {
    '/docs': '/docs/getting-started',
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
