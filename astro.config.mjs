import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const sharedModulesDir = path.resolve(rootDir, '../ratio-site/node_modules');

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
        allow: [rootDir, sharedModulesDir]
      }
    }
  },
  build: {
    format: 'directory'
  }
});
