import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import handler from '../api/content.js';

const routes = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url))).routes;
const dist = resolve('dist');
const types = { '.html': 'text/html', '.md': 'text/markdown', '.txt': 'text/plain', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf' };

// Local test adapter for vercel.json's ordered routes, using the production handler.
// A deployed URL should also be checked: this is not a Vercel platform emulator.
export function createPreviewServer() {
  return createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    for (const rule of routes) {
      if (rule.handle === 'filesystem') {
        if (url.pathname === '/api/content') return handler(req, res);
        let file;
        try { file = resolve(dist, '.' + decodeURIComponent(url.pathname)); } catch { continue; }
        if (file.startsWith(dist + sep) && existsSync(file) && statSync(file).isFile()) {
          if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
          res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
          return res.end(req.method === 'HEAD' ? undefined : readFileSync(file));
        }
        continue;
      }
      const pattern = new RegExp(`^${rule.src}$`);
      if (!pattern.test(url.pathname)) continue;
      for (const [key, value] of Object.entries(rule.headers || {})) res.setHeader(key, value);
      if (rule.continue) continue;
      req.url = url.pathname.replace(pattern, rule.dest);
      return handler(req, res);
    }
    res.writeHead(404).end();
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 4173);
  createPreviewServer().listen(port, '127.0.0.1', () => console.log(`Portfolio preview: http://127.0.0.1:${port}`));
}
