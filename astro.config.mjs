import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sparingklhk.co.id',
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://sparingklhk.co.id/tentang/',
    }),
  ],
  server: {
    host: true,
    allowedHosts: ['.loca.lt', '.ngrok-free.app', '.ngrok.io', '.trycloudflare.com'],
  },
  vite: {
    server: {
      allowedHosts: ['.loca.lt', '.ngrok-free.app', '.ngrok.io', '.trycloudflare.com'],
    },
  },
});



/*  */