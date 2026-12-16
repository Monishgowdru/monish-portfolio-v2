// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Production URLs must remain indexable even when SITE_ORIGIN is not set
// by the deployment provider. Override only for an approved HTTPS origin.
const productionOrigin = 'https://builtbymonish.dev';
const configuredOrigin = process.env.SITE_ORIGIN?.trim();
const site = new URL(configuredOrigin || productionOrigin);
if (site.protocol !== 'https:' || site.href !== site.origin + '/') {
  throw new Error('SITE_ORIGIN must be the approved root HTTPS origin.');
}

export default defineConfig({
  site: site.origin,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'kn'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
