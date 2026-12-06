import { getRelativeLocaleUrl } from 'astro:i18n';

export const locales = ['en', 'kn'] as const;
export type Locale = (typeof locales)[number];

export const paths = {
  home: '',
  about: 'about',
  services: 'services',
  work: 'work',
  process: 'process',
  contact: 'contact',
  verixa: 'work/verixa',
  docmint: 'work/docmint',
} as const;

export type PageId = keyof typeof paths;

export function pageUrl(locale: Locale, page: PageId) {
  return getRelativeLocaleUrl(locale, paths[page]);
}
