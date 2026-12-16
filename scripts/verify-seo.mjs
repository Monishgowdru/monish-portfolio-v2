import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const origin = 'https://builtbymonish.dev';
const errors = [];
const read = async path => readFile(path, 'utf8');
const robots = await read('dist/robots.txt');
const sitemap = await read('dist/sitemap.xml');
if (!robots.includes('Allow: /') || robots.includes('Disallow: /')) errors.push('robots.txt blocks crawling');
if (!robots.includes(origin + '/sitemap.xml')) errors.push('robots.txt sitemap URL is incorrect');
if (!sitemap.includes('<urlset') || !sitemap.includes(origin + '/')) errors.push('Sitemap is empty or malformed');
if (!sitemap.includes(origin + '/services/business-websites/')) errors.push('Business websites service is absent from sitemap');
if (!sitemap.includes(origin + '/kn/services/business-websites/')) errors.push('Kannada business websites service is absent from sitemap');
const htmlPaths = (await readdir('dist', { recursive: true })).filter(path => path.endsWith('.html'));
if (!htmlPaths.length) errors.push('No HTML pages generated');
for (const path of htmlPaths) {
  const html = await read(join('dist', path));
  const expected = origin + '/' + path.replace(/(?:^|\\)index\\.html$/, '').replace(/index\\.html$/, '').replaceAll('\\\\', '/');
  if (/name=["']robots["'][^>]*noindex/i.test(html)) errors.push(path + ': noindex present');
  if (!html.includes('rel="canonical"')) errors.push(path + ': missing canonical');
  if (!html.includes('name="description"')) errors.push(path + ': missing description');
  if (!html.includes('hreflang="en"') || !html.includes('hreflang="kn"')) errors.push(path + ': missing language alternates');
  if (!html.includes(expected)) errors.push(path + ': expected production URL missing');
}
if (errors.length) {
  console.error('SEO verification failed:\\n' + errors.map(e => '- ' + e).join('\\n'));
  process.exitCode = 1;
} else {
  console.log('SEO verification passed for ' + htmlPaths.length + ' generated pages.');
}
