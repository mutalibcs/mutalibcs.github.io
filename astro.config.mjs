import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readPublicationRecords } from './scripts/publication-records.ts';

const site = 'https://abdulmutalib.com';
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const publications = await readPublicationRecords();
const documents = [
  '/downloads/Md_Abdul_Mutalib_CV.pdf',
  ...publications.map(({ data }) => data.localPdf).filter(Boolean)
].map(file => new URL(file.replace(/^\//, ''), site + base).href);

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    sitemap({
      // Advertise content pages and full texts. Citation downloads stay linked on each paper.
      customPages: documents,
      filter: url => documents.includes(url) ||
        (url.endsWith('/') && !new URL(url).pathname.endsWith('/404/'))
    })
  ]
});
