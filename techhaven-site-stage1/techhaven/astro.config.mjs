import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static build for InMotion / cPanel. `npm run build` writes everything to dist/,
// which you upload into public_html.
export default defineConfig({
  site: 'https://techhavengroup.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Keep CSS in external files so the Content-Security-Policy can stay strict.
    inlineStylesheets: 'never',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you/') && !page.includes('/404'),
    }),
  ],
});
