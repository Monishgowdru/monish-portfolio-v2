import type { APIRoute } from 'astro';
import { locales, pageUrl, paths, type PageId } from '../i18n/routes';

export const GET: APIRoute = ({ site }) => {
  const entries = site ? (Object.keys(paths) as PageId[]).flatMap(page => {
    const alternates = locales.map(locale =>
      `<xhtml:link rel="alternate" hreflang="${locale}" href="${new URL(pageUrl(locale, page), site).href}" />`
    ).join('');
    return locales.map(locale =>
      `<url><loc>${new URL(pageUrl(locale, page), site).href}</loc>${alternates}</url>`
    );
  }) : [];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    entries.join('') + '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
