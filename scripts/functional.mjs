// Functional checks against the production build. Starts its own servers, including a throwaway local
// SMTP sink, so no real email is ever sent: npm run build && npm run qa:functional
import { spawn } from 'node:child_process';
import net from 'node:net';
import { chromium } from 'playwright';

const PAGES = ['/', '/investigations', '/who-we-serve', '/about', '/process', '/faq'];
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  ${JSON.stringify(detail)}`}`);
};

const mails = [];
const smtp = net.createServer((s) => {
  let data = false, buf = '';
  s.write('220 sink\r\n');
  s.on('error', () => {});
  s.on('data', (d) => {
    buf += d;
    if (data) {
      if (!buf.includes('\r\n.\r\n')) return;
      mails.push(buf); buf = ''; data = false; s.write('250 ok\r\n'); return;
    }
    let i;
    while ((i = buf.indexOf('\r\n')) >= 0) {
      const cmd = buf.slice(0, i).toUpperCase(); buf = buf.slice(i + 2);
      if (cmd === 'DATA') { data = true; s.write('354 go\r\n'); } else if (cmd === 'QUIT') { s.end('221 bye\r\n'); } else s.write('250 ok\r\n');
    }
  });
});
await new Promise((r) => smtp.listen(0, '127.0.0.1', r));
const start = (port, env) => new Promise((resolve) => {
  const p = spawn(process.execPath, ['server/server.js'], { env: { ...process.env, SMTP_HOST: '', PORT: port, ...env } });
  p.stdout.once('data', () => resolve(p));
});
const servers = await Promise.all([
  start(4401, { SMTP_HOST: '127.0.0.1', SMTP_PORT: smtp.address().port, MAIL_FROM: 'site@example.com', MAIL_TO: 'owner@example.com' }),
  start(4402, {}),
]);
const BASE = 'http://localhost:4401', NO_SMTP = 'http://localhost:4402';
const browser = await chromium.launch();
const problems = [];
const open = async (url, opts = {}) => {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts })).newPage();
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(`${url}: ${m.text()}`));
  page.on('pageerror', (e) => problems.push(`${url}: ${e}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  return page;
};
const inView = (page, sel) => page.waitForFunction((s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && r.top >= 0 && r.top < 260; }, sel, { timeout: 5000 }).then(() => true, () => false);
const fill = async (p) => {
  await p.getByLabel('Full name').fill('Test Person');
  await p.getByLabel('Phone').fill('555 123 4567');
  await p.getByLabel('Email', { exact: false }).first().fill('test@example.com');
  await p.getByRole('button', { name: 'Email only' }).click();
  await p.getByLabel('I am a…').selectOption('Attorney');
  await p.getByLabel('Investigation type').selectOption('Fraud & Theft');
  await p.getByLabel('Brief, general summary').fill('Line one\nLine two');
  await p.getByRole('checkbox').check();
};

const suites = {
  async pages() {
    const titles = new Set(), descs = new Set(), links = new Set();
    await Promise.all(PAGES.map(async (path) => {
      const p = await open(BASE + path);
      const info = await p.evaluate(() => ({
        title: document.title, desc: document.querySelector('meta[name=description]')?.content, h1: document.querySelectorAll('h1').length,
        titles: document.querySelectorAll('title').length, noAlt: document.querySelectorAll('img:not([alt])').length,
        links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
      }));
      titles.add(info.title); descs.add(info.desc); info.links.forEach((l) => links.add(l.startsWith('#') ? path + l : l));
      check(`${path} one h1, one title, all images have alt`, info.h1 === 1 && info.titles === 1 && info.noAlt === 0, info);
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); } });
      await p.waitForLoadState('networkidle');
      const broken = await p.evaluate(async () => {
        const settled = (i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); });
        await Promise.all([...document.images].map(settled));
        return [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src);
      });
      check(`${path} no broken images`, !broken.length, broken);
      for (const width of [1440, 1024, 768, 390, 320]) {
        await p.setViewportSize({ width, height: 800 });
        const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (over > 0) check(`${path} no sideways scroll at ${width}px`, false, over);
      }
    }));
    check('titles and descriptions are unique', titles.size === PAGES.length && descs.size === PAGES.length);
    const internal = [...links].filter((l) => l.startsWith('/'));
    const bad = [];
    await Promise.all(internal.map(async (l) => {
      const [path, hash] = l.split('#');
      const res = await fetch(BASE + (path || '/'));
      const html = await res.text();
      if (res.status !== 200 || (hash && !html.includes(`id="${hash}"`))) bad.push(l);
    }));
    check(`all ${internal.length} internal links and anchors resolve`, !bad.length, bad);
    check('other links are tel/mailto only', [...links].filter((l) => !l.startsWith('/')).every((l) => /^(tel:\+14013967168|mailto:Williamjferland@gmail\.com)$/.test(l)), [...links]);
    check('unknown URL returns 404 status', (await fetch(BASE + '/nope')).status === 404);
  },
  async navigation() {
    const p = await open(BASE + '/');
    for (const [label, path] of [['Investigations', '/investigations'], ['Who We Serve', '/who-we-serve'], ['About', '/about'], ['Process', '/process'], ['FAQ', '/faq']]) {
      const link = p.locator('header nav').getByRole('link', { name: label, exact: true });
      await link.click();
      await p.waitForURL(BASE + path);
      const current = await p.waitForFunction((l) => document.querySelector('header nav [aria-current=page]')?.textContent === l, label, { timeout: 3000 }).then(() => true, () => false);
      const y = await p.evaluate(() => scrollY);
      check(`header "${label}" opens ${path} at top, marked current`, y === 0 && current, { y, current });
    }
    check('title follows client navigation', (await p.title()).startsWith('FAQ'), await p.title());
    await p.goBack(); await p.waitForURL(BASE + '/process'); await p.goForward(); await p.waitForURL(BASE + '/faq');
    check('back and forward work', await p.getByRole('heading', { level: 1 }).textContent().then((t) => t.startsWith('Asked before')));
    await p.evaluate(() => scrollTo({ top: 700, behavior: 'instant' })); await p.waitForTimeout(200);
    await p.locator('footer').getByRole('link', { name: 'Missing Persons' }).click();
    check('footer link lands on its section', await inView(p, '#missing-persons'));
    await p.goBack(); await p.waitForURL(BASE + '/faq'); await p.waitForTimeout(300);
    const y = await p.evaluate(() => scrollY);
    check('back restores scroll position', y > 700, y);
    await p.locator('header').getByRole('link', { name: 'Confidential Inquiry' }).click();
    check('inquiry button lands on the contact form', await inView(p, '#contact'));
    const q = await open(BASE + '/investigations');
    await q.locator('.chips a').nth(2).click();
    check('chips scroll to their practice area', await inView(q, '#due-diligence'));
    const d = await open(BASE + '/#process');
    check('direct URL with anchor lands on section', await inView(d, '#process'));
    const e = await open(BASE + '/about');
    await e.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' })); await e.waitForTimeout(200);
    await e.reload({ waitUntil: 'networkidle' }); await e.waitForTimeout(300);
    const kept = await e.evaluate(() => scrollY);
    check('refresh keeps scroll position', Math.abs(kept - 1500) < 20, kept);
  },
  async widgets() {
    const m = await open(BASE + '/', { viewport: { width: 390, height: 844 }, hasTouch: true });
    await m.getByRole('button', { name: 'Open menu' }).tap();
    const menu = m.locator('#mobile-menu');
    check('mobile menu opens with 5 links', (await menu.locator('nav a').count()) === 5);
    await menu.getByRole('link', { name: 'Process' }).tap();
    await m.waitForURL(BASE + '/process');
    check('mobile menu navigates and closes', (await menu.count()) === 0);
    const t = m.getByRole('button', { name: /sample retainer/ });
    const dialog = m.getByRole('dialog');
    for (const [how, close] of [
      ['Escape', () => m.keyboard.press('Escape')],
      ['Close button', () => dialog.locator('.dialog__close').click()],
      ['X', () => dialog.locator('.dialog__x').click()],
      ['backdrop', () => m.mouse.click(195, 40)],
    ]) {
      await t.click(); await m.waitForTimeout(300);
      const was = await dialog.isVisible(); await close(); await m.waitForTimeout(450);
      check(`dialog opens, closes by ${how}, page scroll unlocked`, was && !(await dialog.isVisible()) && (await m.evaluate(() => document.documentElement.style.overflow)) === '');
    }
    check('focus returns to the dialog trigger', await t.evaluate((e) => e === document.activeElement));
    const f = await open(BASE + '/faq');
    const qs = f.locator('.faq-item button');
    const s = () => qs.evaluateAll((x) => x.map((e) => +(e.ariaExpanded === 'true')).join(''));
    const a = await s(); await qs.nth(2).click(); const b = await s(); await qs.nth(2).click();
    check('FAQ: first open, one at a time, toggles shut', a === '100000' && b === '001000' && (await s()) === '000000', [a, b]);
    const r = await open(BASE + '/', { reducedMotion: 'reduce' });
    check('reduced motion shows everything at once', await r.evaluate(() => [...document.querySelectorAll('.reveal')].every((e) => getComputedStyle(e).opacity === '1')));
    const n = await open(BASE + '/nope').finally(() => {});
    check('404 page renders', await n.getByText('The page you are looking for does not exist.').isVisible());
    await n.getByRole('link', { name: 'Start over' }).click(); await n.waitForURL(BASE + '/');
    check('404 "Start over" goes home and restores indexing', await n.waitForFunction(() => document.querySelector('meta[name=robots]')?.content === 'index, follow', null, { timeout: 3000 }).then(() => true, () => false));
  },
  async form() {
    const p = await open(BASE + '/');
    await p.getByRole('button', { name: 'Submit Confidential Inquiry' }).click();
    check('empty form is blocked in the browser', mails.length === 0 && (await p.locator('.form :invalid').count()) > 0);
    await fill(p);
    await p.locator('.form').evaluate((f) => { f.requestSubmit(); f.requestSubmit(); });
    await p.getByText('Received. William will contact you personally').waitFor({ timeout: 6000 });
    check('valid form sends exactly one email', mails.length === 1, mails.length);
    check('email has the right details', ['Test Person', 'Email only', 'Attorney', 'Fraud & Theft', 'Line two', 'Reply-To: Test Person <test@example.com>'].every((t) => mails[0]?.includes(t)), mails[0]);
    const q = await open(NO_SMTP + '/');
    await fill(q);
    await q.getByRole('button', { name: 'Submit Confidential Inquiry' }).click();
    check('no SMTP configured: honest error, input kept', await q.getByText('Something went wrong sending this. Please call instead.').waitFor({ timeout: 5000 }).then(() => q.getByLabel('Full name').inputValue()) === 'Test Person');
    const good = { full_name: 'A', phone: '5551234567', email: 'a@b.co', voicemail: 'Yes', role: 'Business', investigation_type: 'Other', acknowledged: true };
    const post = (body, base = BASE) => fetch(base + '/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) }).then((r) => r.status);
    const codes = await Promise.all([{ ...good, email: 'x' }, { ...good, phone: '1' }, { ...good, role: 'Hacker' }, { ...good, acknowledged: false }, {}, '{bad json'].map((b) => post(b)));
    check('server rejects invalid input with 400', codes.every((c) => c === 400), codes);
    const before = mails.length;
    check('honeypot submission is dropped', (await post({ ...good, website: 'spam' })) === 200 && mails.length === before);
    let last; for (let i = 0; i < 6; i++) last = await post(good, NO_SMTP);
    check('rate limit kicks in', last === 429, last);
  },
};
await Promise.all(Object.entries(suites).map(([name, run]) => run().catch((e) => check(`${name} suite`, false, e.message.split('\n')[0]))));
const real = problems.filter((p) => !/\/nope: .*404/.test(p) && !/4402.*503/.test(p));
check('no console errors or warnings', !real.length, real);
await browser.close();
servers.forEach((s) => s.kill());
smtp.close();
console.log(failed ? `\n${failed} FAILED` : '\nAll passed');
process.exit(failed ? 1 : 0);
