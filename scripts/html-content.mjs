import { parseHTML } from 'linkedom';
import { createHash } from 'node:crypto';

// External symbols preserve icons while removing repeated path data from HTML.
export function compactMarkup(markup, symbols) {
  const { document } = parseHTML(`<html><body>${markup}</body></html>`);
  for (const svg of document.querySelectorAll('svg')) {
    const key = createHash('sha256').update(svg.innerHTML).digest('hex').slice(0, 16);
    symbols.set(key, `<g id="i${key}">${svg.innerHTML}</g>`);
    svg.innerHTML = `<use href="/icons.svg#i${key}"></use>`;
  }
  return document.body.innerHTML;
}

export function toMarkdown(html, baseUrl) {
  const { document } = parseHTML(html);
  const main = document.querySelector('main');
  main.querySelectorAll('script, style, svg, canvas, [aria-hidden="true"], button, form').forEach(el => el.remove());
  function walk(node) {
    if (node.nodeType === 3) return node.textContent.replace(/\s+/g, ' ');
    const text = [...node.childNodes].map(walk).join('');
    const tag = node.localName;
    if (/^h[1-6]$/.test(tag)) return `\n\n${'#'.repeat(Number(tag[1]))} ${text.trim()}\n\n`;
    if (tag === 'a') {
      const href = node.getAttribute('href');
      const label = text.trim() || node.getAttribute('aria-label') || node.getAttribute('title');
      return href && href !== '#' && label ? ` [${label}](${new URL(href, baseUrl).href}) ` : text;
    }
    if (tag === 'li') return `\n- ${text.trim()}\n`;
    if (['p', 'div', 'section', 'ul'].includes(tag)) return `\n\n${text.trim()}\n\n`;
    if (tag === 'br') return '\n';
    return text;
  }
  return walk(main).replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}
