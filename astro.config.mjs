import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const site = process.env.SITE_URL || 'https://torfinn.work';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [react()],
  build: {
    format: 'directory',
  },
});
