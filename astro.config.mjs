import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// 已绑定新域名 cand1e.com
export default defineConfig({
  site: 'https://cand1e.com',
  integrations: [tailwind()],
  build: {
    assets: 'assets',
  },
});
