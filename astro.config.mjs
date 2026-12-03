// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://thebaraaticlub.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/invite/') })],
  image: { responsiveStyles: true },
  // CSS is small (~25 KB per page), so inlining it removes render-blocking requests on first visit.
  build: { inlineStylesheets: 'always' },
  scopedStyleStrategy: 'class',
  // Allows sharing the local preview through an ngrok tunnel. Safe to remove for production hosting.
  server: { allowedHosts: ['.ngrok-free.app'] },
});
