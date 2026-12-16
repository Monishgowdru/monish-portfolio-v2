import { getRelativeLocaleUrl } from 'astro:i18n';

export const locales = ['en', 'kn'] as const;
export type Locale = (typeof locales)[number];

export const paths = {
  business: 'services/business-websites',
  motion: 'services/3d-animated-websites',
  premium: 'services/premium-web-design',
  automation: 'services/ai-automation',
  redesign: 'services/website-redesign',
  portfolio: 'work/obsidian-x',
  guide: 'insights/website-brief',
  speed: 'insights/when-to-use-3d',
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
