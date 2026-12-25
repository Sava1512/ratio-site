import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.ASTRO_SITE || 'https://ratio-lab.ru';
const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [sitemap()],
  vite: {
    server: {
      fs: {
        allow: [
          'C:/Projects/SEO_Avito/site_video_lab',
          'C:/Projects/SEO_Avito/ratio-site/node_modules'
        ]
      }
    }
  },
  build: {
    format: 'directory'
  }
});
