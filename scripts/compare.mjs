// Compare two captures: node scripts/compare.mjs <referenceDir> <localDir> [slug,slug...] [aboveY]
// Reports geometry/style differences per text element, then the pixel difference.
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const [ref, local, slugs = 'homepage,investigations', aboveY = '1e9'] = process.argv.slice(2);
fs.mkdirSync(path.join(local, 'diff'), { recursive: true });
const norm = (c) => c.replace(/\s+/g, '');
for (const slug of slugs.split(','))
  for (const vp of ['desktop', 'laptop', 'tablet', 'mobile']) {
    const load = (d) => JSON.parse(fs.readFileSync(path.join(d, 'styles', `${slug}.${vp}.json`))).filter((e) => e.y < +aboveY);
    const a = load(ref), b = load(local);
    const pool = new Map();
    b.forEach((e) => pool.set(e.text, [...(pool.get(e.text) ?? []), e]));
    const issues = [];
    let matched = 0;
    for (const e of a) {
      const m = pool.get(e.text)?.shift();
      if (!m) { issues.push(`missing: "${e.text.slice(0, 50)}"`); continue; }
      matched++;
      const d = [];
      for (const k of ['x', 'y', 'w', 'h']) if (Math.abs(e[k] - m[k]) > 0.6) d.push(`${k} ${e[k]}->${m[k]}`);
      if (e.font !== m.font) d.push(`font ${e.font} -> ${m.font}`);
      if (norm(e.color) !== norm(m.color)) d.push(`color ${e.color}->${m.color}`);
      if (norm(e.bg) !== norm(m.bg)) d.push(`bg ${e.bg}->${m.bg}`);
      if (!e.border.startsWith('0px') || !m.border.startsWith('0px')) if (norm(e.border) !== norm(m.border)) d.push(`border ${e.border}->${m.border}`);
      if (d.length) issues.push(`"${e.text.slice(0, 40)}" ${d.join('; ')}`);
    }
    for (const rest of pool.values()) for (const e of rest) issues.push(`extra: "${e.text.slice(0, 50)}"`);
    const [p, q] = [ref, local].map((d) => PNG.sync.read(fs.readFileSync(path.join(d, 'screenshots', vp, slug + '.png'))));
    let px = `size ${p.width}x${p.height} vs ${q.width}x${q.height}`;
    if (p.width === q.width) {
      const h = Math.min(p.height, q.height, +aboveY);
      const crop = (i) => i.data.subarray(0, i.width * h * 4);
      const out = new PNG({ width: p.width, height: h });
      const n = pixelmatch(crop(p), crop(q), out.data, p.width, h, { threshold: 0.1 });
      fs.writeFileSync(path.join(local, 'diff', `${slug}.${vp}.png`), PNG.sync.write(out));
      px += `, ${((100 * n) / (p.width * h)).toFixed(2)}% pixels differ`;
    }
    console.log(`\n## ${slug} ${vp}: ${matched}/${a.length} elements matched, ${issues.length} differences; ${px}`);
    issues.slice(0, 14).forEach((i) => console.log('  ' + i));
  }
