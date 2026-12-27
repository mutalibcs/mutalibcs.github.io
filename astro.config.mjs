import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://abdulmutalib.com';
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    sitemap({
      // Prefer the HTML landing pages in Search. Full texts stay linked for Scholar.
      filter: url => url.endsWith('/') && !new URL(url).pathname.endsWith('/404/')
    })
  ]
});
