// Serve the local production artifact with the same static header rules proposed for Pages.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve(process.env.PREVIEW_DIR ?? 'dist');
const headers = Object.fromEntries((await readFile(resolve(root, '_headers'), 'utf8'))
  .split(/\r?\n/).filter(line => line.startsWith('  ')).map(line => {
    const split = line.indexOf(':');
    return [line.slice(0, split).trim(), line.slice(split + 1).trim()];
  }));
const notFound = await readFile(resolve(root, '404.html'));
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain',
};
createServer(async (request, response) => {
  const requestUrl = new URL(request.url ?? '/', 'http://127.0.0.1');
  let path;
  let status = 200;
  let content;
  try {
    const pathname = decodeURIComponent(requestUrl.pathname);
    path = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (!path.startsWith(root + sep) || pathname === '/_headers') throw new Error();
    content = await readFile(path);
  } catch {
    path = resolve(root, '404.html');
    content = notFound;
    status = 404;
  }
  response.writeHead(status, { ...headers, 'Content-Type': types[extname(path)] ?? 'application/octet-stream' });
  response.end(content);
}).listen(Number(process.env.PREVIEW_PORT ?? 4322), '127.0.0.1', () => {
  console.log('Local production preview on http://127.0.0.1:' + (process.env.PREVIEW_PORT ?? '4322'));
});
