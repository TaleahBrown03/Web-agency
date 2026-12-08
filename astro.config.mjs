import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  image: { domains: ['images.unsplash.com'] },
  site: process.env.SITE_URL || 'https://orangecountywebworks.com',
  server: {
    port: Number(process.env.PORT) || Number(process.env.DEV_PORT) || 4321,
    host: true,
  },
  vite: {
    server: {
      middlewareMode: false,
      cors: true,
      allowedHosts: 'all',
    }
  }
});
