// Screenshot interactive states: node scripts/capture-interactions.mjs <baseUrl> <outDir>
// Never submits the contact form.
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const [base, out] = process.argv.slice(2);
await fs.mkdir(out, { recursive: true });
const b = await chromium.launch();
const open = async (p, w, h) => {
  const page = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  await page.goto(base + p, { waitUntil: 'load' });
  await page.addStyleTag({ content: '#base44-edit-badge{display:none!important}' });
  await page.waitForTimeout(1800);
  return page;
};
const log = [];
await Promise.all([
  (async () => {
    const p = await open('/', 390, 844);
    await p.getByRole('button', { name: 'Open menu' }).click();
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${out}/mobile-menu.png` });
    log.push(['menu links', await p.locator('header nav:visible a').allTextContents()]);
  })(),
  ...[[1440, 900, 'desktop'], [390, 844, 'mobile']].map(async ([w, h, n]) => {
    const p = await open('/#process', w, h);
    const trigger = p.getByRole('button', { name: /sample retainer/i });
    await trigger.scrollIntoViewIfNeeded();
    await p.waitForTimeout(900);
    await trigger.click();
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}/dialog-${n}.png` });
    const r = await p.getByRole('dialog').boundingBox();
    await p.keyboard.press('Escape');
    await p.waitForTimeout(500);
    log.push([`dialog ${n}`, r, 'after Escape open=', await p.getByRole('dialog').count()]);
  }),
  (async () => {
    const p = await open('/', 1440, 900);
    await p.mouse.wheel(0, 500);
    await p.waitForTimeout(1200);
    const bar = await p.locator('header > div').nth(1).evaluate((e) => { const s = getComputedStyle(e); return [e.offsetHeight, s.backgroundColor, s.backdropFilter, s.borderBottomColor]; });
    await p.locator('header nav:visible a').first().hover();
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${out}/header-scrolled.png`, clip: { x: 0, y: 0, width: 1440, height: 150 } });
    log.push(['scrolled header', bar]);
    await p.locator('#investigations a').first().scrollIntoViewIfNeeded();
    await p.waitForTimeout(900);
    await p.locator('#investigations a').first().hover();
    await p.waitForTimeout(1000);
    await p.screenshot({ path: `${out}/card-hover.png` });
  })(),
  (async () => {
    const p = await open('/#faq', 1440, 900);
    const q = p.locator('#faq button');
    await q.nth(2).scrollIntoViewIfNeeded();
    await p.waitForTimeout(1200);
    const s = () => q.evaluateAll((x) => x.map((e) => e.getAttribute('aria-expanded')).join());
    const a = await s(); await q.nth(2).click(); await p.waitForTimeout(500); const c = await s();
    await p.screenshot({ path: `${out}/faq-third-open.png` });
    await q.nth(2).click(); log.push(['faq', a, c, await s()]);
  })(),
]);
await b.close();
log.sort((x, y) => (x[0] < y[0] ? -1 : 1)).forEach((l) => console.log(JSON.stringify(l)));
