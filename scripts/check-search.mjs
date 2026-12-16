import { chromium } from '@playwright/test';
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const origin = process.env.SITE_ORIGIN || 'https://builtbymonish.dev';
const local = 'http://127.0.0.1:' + (process.env.PREVIEW_PORT || '4322');
const urls = [...readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,32);
assert.equal(new Set(urls).size,urls.length);
const browser = await chromium.launch({executablePath:process.env.CHROME_BIN});
const page = await browser.newPage({reducedMotion:'reduce'});
const errors = [], titles = new Set(), descriptions = new Set();
page.on('pageerror', e=>errors.push(e.message));
page.on('response', r=>{ if(r.status()>=400)errors.push(r.url()) });
try {
 for (const url of urls) {
  const {pathname} = new URL(url);
  assert.equal(new URL(url).origin,origin);
  await page.goto(local+pathname,{waitUntil:'domcontentloaded'});
  const info = await page.evaluate(()=>({
   canonical:document.querySelector('link[rel=canonical]')?.href,
   title:document.title, desc:document.querySelector('meta[name=description]')?.content,
   headings:document.querySelectorAll('h1').length,
   lang:document.documentElement.lang,
   alts:[...document.querySelectorAll('link[hreflang]')].map(a=>a.href),
   hrefs:[...document.links].map(a=>a.href),
   schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent)),
   blocked:document.querySelector('meta[name=robots]')?.content.includes('noindex'),
   image:document.querySelector('meta[property="og:image"]')?.content
  }));
  assert.equal(info.canonical,url);assert.equal(info.headings,1,url);assert(!info.blocked);
  assert.equal(info.lang,pathname.startsWith('/kn/')?'kn':'en');
  assert(info.title && info.desc && !titles.has(info.title) && !descriptions.has(info.desc),url);
  titles.add(info.title);descriptions.add(info.desc);
  assert(existsSync('dist'+new URL(info.image).pathname));
  assert.deepEqual(info.alts,[origin+pathname.replace(/^\/kn\//,'/'),origin+'/kn'+pathname.replace(/^\/kn\//,'/')]);
  for(const href of info.hrefs) {
   const link = new URL(href);
   if(link.origin===local)assert(urls.includes(origin+link.pathname),href);
   if(link.protocol==='mailto:')assert.equal(link.pathname,'builtbymonish.dev@gmail.com');
  }
  for(const width of [360,768,1440]){
   await page.setViewportSize({width,height:900});
   await page.evaluate(()=>document.fonts.ready);
   if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) errors.push(pathname+' overflow '+width);
  }
 }
 console.log(urls.length,'routes checked');
 assert.deepEqual(errors,[]);
} finally {await browser.close()}
