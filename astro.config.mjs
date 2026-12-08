// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// When alextrubey.com goes live, change the site URL and add public/CNAME.
export default defineConfig({
  site: 'https://alex-trubey.github.io',
  integrations: [sitemap()],
});
