import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { representation } from '../server/negotiate.js';

let pages;
export default function handler(req, res) {
  pages ??= JSON.parse(readFileSync(join(process.cwd(), 'generated/content.json'), 'utf8'));
  const url = new URL(req.url, 'http://localhost');
  const path = url.searchParams.get('page') || url.pathname;
  const route = path.replace(/\/$/, '') || '/';
  const known = route !== '/404' && Object.hasOwn(pages, route);
  const page = known ? pages[route] : pages['/404'];
  res.setHeader('Vary', 'Accept');
  // Vercel's CDN need not key on arbitrary Vary values; don't mix representations.
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Link', `</llms.txt>; rel="describedby"${known ? `, <${page.mdPath}>; rel="alternate"; type="text/markdown"` : ''}`);
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.statusCode = 405;
    return res.end('Method not allowed. Use GET or HEAD.');
  }
  const format = representation(req.headers.accept);
  res.statusCode = format ? (known ? 200 : 404) : 406;
  res.setHeader('Content-Type', format === 'markdown' ? 'text/markdown; charset=utf-8' : format === 'html' ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8');
  if (!known) res.setHeader('X-Robots-Tag', 'noindex');
  const body = format ? page[format] : 'Supported representations: text/html and text/markdown. See /llms.txt.';
  res.end(req.method === 'HEAD' ? undefined : body);
}
