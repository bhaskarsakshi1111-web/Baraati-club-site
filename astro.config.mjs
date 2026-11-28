// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://thebaraaticlub.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/invite/') })],
  image: { responsiveStyles: true },
  scopedStyleStrategy: 'class',
  // Allows sharing the local preview through an ngrok tunnel. Safe to remove for production hosting.
  server: { allowedHosts: ['.ngrok-free.app'] },
});
