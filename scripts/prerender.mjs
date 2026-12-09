import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseHTML } from 'linkedom';
import { compactMarkup, toMarkdown } from './html-content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrOutputDir = path.join(root, 'dist-ssr');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('Missing app HTML placeholder');
const { render, site, pageMetadata } = await import(pathToFileURL(path.join(ssrOutputDir, 'entry-server.js')).href);
const symbols = new Map();
const pages = {};

for (const [route, metadata] of Object.entries(pageMetadata)) {
  const { document } = parseHTML(template.replace('<!--app-html-->', compactMarkup(render(route), symbols)));
  const canonical = `${site.url}${route === '/' ? '/' : route}`;
  const mdPath = route === '/' ? '/index.md' : `${route}.md`;
  document.querySelector('title').textContent = metadata.title;
  document.querySelector('meta[name="description"]').setAttribute('content', metadata.description);
  document.querySelector('link[rel="canonical"]').setAttribute('href', canonical);
  function add(tag, attributes, text) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    if (text) el.textContent = text;
    document.head.appendChild(el);
  }
  for (const [property, content] of Object.entries({
    'og:title': metadata.title, 'og:description': metadata.description,
    'og:url': canonical, 'og:type': route === '/' ? 'profile' : 'website',
    'og:image': `${site.url}/profile.jpg`, 'og:image:alt': 'Shariar Hasan',
  })) add('meta', { property, content });
  add('link', { rel: 'alternate', type: 'text/markdown', href: mdPath });
  add('link', { rel: 'describedby', href: '/llms.txt' });
  if (route === '/404') add('meta', { name: 'robots', content: 'noindex' });
  if (route === '/') add('script', { type: 'application/ld+json' }, JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Person', '@id': `${site.url}/#person`,
    name: site.name, description: site.description, url: `${site.url}/`,
    jobTitle: 'Software Engineer', image: `${site.url}/profile.jpg`,
    email: site.email, sameAs: site.sameAs,
    knowsAbout: ['Software engineering', 'Full stack development', 'Python', 'React', 'Django', 'Machine learning'],
    address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  }).replace(/</g, '\\u003c'));
  // Framer Motion's initial opacity must not hide content with JS disabled.
  const fallback = document.createElement('noscript');
  fallback.innerHTML = '<style>#root [style*="opacity:0"]{opacity:1!important;transform:none!important}</style>';
  document.head.appendChild(fallback);
  const html = document.toString();
  const markdown = toMarkdown(html, canonical) + '\n## Site information\n\n[About](/about) · [Contact](/contact) · [Privacy](/privacy) · [Agent guide](/llms.txt) · [Sitemap](/sitemap.xml)\n';
  pages[route] = { html, markdown, mdPath };
  fs.writeFileSync(path.join(dist, route === '/' ? 'index.html' : `${route.slice(1)}.html`), html);
  if (route !== '/404') fs.writeFileSync(path.join(dist, mdPath.slice(1)), markdown);
  console.log(`Pre-rendered ${route}: ${html.length.toLocaleString()} HTML characters`);
}
fs.writeFileSync(path.join(dist, 'icons.svg'), `<svg xmlns="http://www.w3.org/2000/svg">${[...symbols.values()].join('')}</svg>`);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).filter(route => route !== '/404').map(route => `  <url><loc>${site.url}${route}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.mkdirSync(path.join(root, 'generated'), { recursive: true });
fs.writeFileSync(path.join(root, 'generated', 'content.json'), JSON.stringify(pages));
if (path.dirname(ssrOutputDir) !== root || path.basename(ssrOutputDir) !== 'dist-ssr') throw new Error('Invalid SSR directory');
fs.rmSync(ssrOutputDir, { recursive: true, force: true });
