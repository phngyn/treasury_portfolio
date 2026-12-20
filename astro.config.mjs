// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// BASE_PATH is set to "/treasury_portfolio/" for GitHub Pages project sites.
// Locally it defaults to "/" so `npm run dev` works at http://localhost:4321.
const base = process.env.BASE_PATH ?? '/';
const site = process.env.SITE_URL ?? 'https://phngyn.github.io';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), mdx()]
});
