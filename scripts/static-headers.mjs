import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const hashes = new Set();
for (const file of await readdir('dist', { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const html = await readFile(join('dist', file), 'utf8');
  for (const [, attributes, source] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!source || /\bsrc\s*=/.test(attributes)) continue;
    hashes.add("'sha256-" + createHash('sha256').update(source).digest('base64') + "'");
  }
}

const csp = [
  "default-src 'none'",
  "script-src 'self' https://static.cloudflareinsights.com " + [...hashes].sort().join(' '),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'none'",
].join('; ');
const headers = [
  '/*',
  '  Content-Security-Policy: ' + csp,
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: DENY',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
];
if (headers.some(line => line.length > 2000)) throw new Error('Static header rule exceeds the hosting limit.');
await writeFile('dist/_headers', headers.join('\n') + '\n');
