import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = join(process.cwd(), 'SITE WEB FINAL ');
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relativePath = pathname === '/' ? 'cj-store-site.html' : normalize(pathname).replace(/^[/\\]+/, '');
    if (relativePath.startsWith('..')) throw new Error('Invalid path');
    const content = await readFile(join(root, relativePath));
    response.writeHead(200, { 'Content-Type': mimeTypes[extname(relativePath)] || 'application/octet-stream' });
    response.end(content);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
}).listen(4174, '127.0.0.1', () => console.log('CJ Store test server listening on http://127.0.0.1:4174'));
