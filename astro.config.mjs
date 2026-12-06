// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const configuredOrigin = process.env.SITE_ORIGIN?.trim();
const site = configuredOrigin ? new URL(configuredOrigin) : undefined;
if (site && (site.protocol !== 'https:' || site.href !== site.origin + '/')) {
  throw new Error('SITE_ORIGIN must be the approved root HTTPS origin.');
}

export default defineConfig({
  site: site?.origin,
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
