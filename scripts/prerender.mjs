// Turn the built app into one static HTML file per route, plus 404.html, sitemap.xml and robots.txt.
import fs from 'node:fs/promises';
import { render, renderHead, ROUTES } from '../dist-ssr/entry-server.js';

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '');
let template = await fs.readFile('dist/index.html', 'utf8');
// Inline the stylesheet (about 7 kB compressed) so the first paint does not wait for a second request.
const [link, href] = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
const css = await fs.readFile('dist' + href, 'utf8');
template = template.replace(link, () => `<style>${css}</style>`);

const page = (path) => template.replace('<!--seo-->', () => renderHead(path, site)).replace('<!--app-->', () => render(path));

for (const path of Object.keys(ROUTES)) await fs.writeFile(`dist${path === '/' ? '/index' : path}.html`, page(path));
await fs.writeFile('dist/404.html', page('/404'));

if (site) {
  const urls = Object.keys(ROUTES).map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
  await fs.writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
} else {
  console.warn('SITE_URL is not set: canonical URLs, og:image, JSON-LD and sitemap.xml were left out.');
}
await fs.writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`);
await fs.rm('dist-ssr', { recursive: true });
console.log(`Prerendered ${Object.keys(ROUTES).length} pages + 404.`);
