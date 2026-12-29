// Capture every page at every viewport: node scripts/capture.mjs <baseUrl> <outDir> [path,path...]
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const [base, out, only] = process.argv.slice(2);
const pages = (only ? only.split(',') : ['/', '/about', '/investigations', '/404-check']);
const viewports = { desktop: [1440, 900], laptop: [1024, 768], tablet: [768, 1024], mobile: [390, 844] };
const slug = (p) => (p === '/' ? 'homepage' : p.slice(1).replace(/\//g, '-'));
for (const d of ['screenshots/desktop', 'screenshots/laptop', 'screenshots/tablet', 'screenshots/mobile', 'html', 'styles'])
  await fs.mkdir(path.join(out, d), { recursive: true });

const browser = await chromium.launch();
const jobs = pages.flatMap((p) => Object.entries(viewports).map(([name, size]) => ({ p, name, size })));

async function run({ p, name, size: [width, height] }) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  const problems = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(String(e)));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  try {
    await page.goto(base + p, { waitUntil: 'load', timeout: 40000 });
    await page.addStyleTag({ content: '#base44-edit-badge{display:none!important}html{scroll-behavior:auto!important}' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.5) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 130));
      }
    });
    // Second pass: bring anything the first scroll missed into view so every reveal has fired.
    await page.evaluate(async () => {
      for (const el of document.querySelectorAll('main *')) {
        const cs = getComputedStyle(el);
        const covered = el.tagName === 'SPAN' && el.ariaHidden === 'true' && cs.position === 'absolute' && cs.transform.startsWith('matrix(1, 0');
        if (cs.opacity === '0' || covered) {
          el.scrollIntoView({ block: 'center' });
          await new Promise((r) => setTimeout(r, 120));
        }
      }
    });
    await page.waitForTimeout(1300);
    await page.evaluate(async () => {
      await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
      scrollTo(0, 0);
    });
    await page.waitForTimeout(700);
    const elements = await page.evaluate(() => {
      const rows = [];
      const pick = (el, text) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const s = getComputedStyle(el);
        rows.push({ text, tag: el.tagName.toLowerCase(), x: +r.x.toFixed(1), y: +(r.y + scrollY).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1),
          font: `${s.fontStyle} ${s.fontWeight} ${s.fontSize}/${s.lineHeight} ${s.fontFamily.split(',')[0].replace(/"/g, '')} ls${s.letterSpacing} ${s.textTransform}`,
          color: s.color, bg: s.backgroundColor, border: `${s.borderTopWidth} ${s.borderTopColor} r${s.borderTopLeftRadius}` });
      };
      for (const el of document.body.querySelectorAll('*')) {
        if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName) || el.closest('#base44-edit-badge')) continue;
        const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('').trim();
        if (own) pick(el, own);
        else if (['SECTION', 'HEADER', 'FOOTER', 'INPUT', 'SELECT', 'TEXTAREA', 'IMG'].includes(el.tagName)) pick(el, `<${el.tagName.toLowerCase()}>`);
      }
      return rows;
    });
    await page.screenshot({ path: path.join(out, 'screenshots', name, slug(p) + '.png'), fullPage: true });
    await fs.writeFile(path.join(out, 'styles', `${slug(p)}.${name}.json`), JSON.stringify(elements, null, 1));
    if (name === 'desktop') await fs.writeFile(path.join(out, 'html', slug(p) + '.html'), await page.content());
    const size = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]);
    console.log(name.padEnd(8), p.padEnd(16), size.join('x'), problems.length ? 'PROBLEMS ' + problems.slice(0, 4).join(' | ') : 'ok');
  } catch (e) {
    console.log(name, p, 'FAILED', e.message.split('\n')[0]);
    process.exitCode = 1;
  }
  await ctx.close();
}
await Promise.all(Array.from({ length: 5 }, async () => { while (jobs.length) await run(jobs.shift()); }));
await browser.close();
