import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// 绑定新域名后，把下面的 site 改成你的实际域名（例如 'https://yourdomain.com'）
export default defineConfig({
  site: 'https://yourdomain.com',
  integrations: [tailwind()],
  build: {
    assets: 'assets',
  },
});
