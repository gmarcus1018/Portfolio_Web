import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  // Change this to your final domain once you have one (e.g., 'https://gracemarcus.dev').
  // For now, Cloudflare will give you a *.pages.dev URL — leave this alone if you don't have a custom domain yet.
  site: 'https://portfolio.gracemarcus.workers.dev',

  integrations: [mdx()],

  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },

  output: "hybrid",
  adapter: cloudflare()
});