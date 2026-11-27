// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Defaults build for the GitHub Pages staging demo.
// For production on a custom domain (e.g., Cloudflare Pages / Netlify), set:
//   SITE_URL=https://cytsang.com
//   BASE_PATH=
//   PUBLIC_IS_DEMO=false
const site = process.env.SITE_URL || 'https://darrenct.github.io';
const base = process.env.BASE_PATH !== undefined ? process.env.BASE_PATH : '/cytsang-redesign';

export default defineConfig({
  site,
  ...(base ? { base } : {}),
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tc', 'sc'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          tc: 'zh-Hant-HK',
          sc: 'zh-Hans',
        },
      },
    }),
  ],
});
