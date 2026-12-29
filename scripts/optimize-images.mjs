// Build responsive WebP files in public/images from the originals in reference/assets.
import sharp from 'sharp';
import fs from 'node:fs/promises';

const dir = 'reference/assets/images/';
const names = {
  '0006f0ee': 'rain-street', 'ff2f6f56': 'fraud-desk', '7bb7ce5a': 'city-boardroom', a87d93fa: 'coast-dusk',
  '77f0ef26': 'case-binders', '053be9f8': 'investigator-portrait', a2511fe8: 'skyline-blue-hour',
  '28b06ae8': 'courthouse-columns', f1071c90: 'desk-lamp-binders', d99268fe: 'criminal-defense',
  d45b06e7: 'fraud-theft', c922b4f7: 'due-diligence', dd07faa5: 'missing-persons',
};
const manifest = {};
await fs.mkdir('public/images', { recursive: true });
await fs.mkdir('public/icons', { recursive: true });
await fs.mkdir('src/data', { recursive: true });
await Promise.all((await fs.readdir(dir)).map(async (file) => {
  const name = names[file.slice(0, 8)];
  const { width, height } = await sharp(dir + file).metadata();
  const widths = [480, 800, 1120].filter((w) => w < width).concat(width);
  await Promise.all(widths.map((w) => sharp(dir + file).resize(w).webp({ quality: 84 }).toFile(`public/images/${name}-${w}.webp`)));
  manifest[name] = { width, height, widths };
}));
const sorted = Object.fromEntries(Object.entries(manifest).sort());
await fs.writeFile('src/data/images.json', JSON.stringify(sorted, null, 2) + '\n');
const logo = 'reference/assets/logos/' + (await fs.readdir('reference/assets/logos'))[0];
await sharp(logo).resize(180, 180).png().toFile('public/icons/icon-180.png');
await sharp(logo).resize(48, 48).png().toFile('public/icons/icon-48.png');
await sharp(dir + (await fs.readdir(dir)).find((f) => f.startsWith('0006'))).resize(1200, 630).jpeg({ quality: 82 }).toFile('public/images/og.jpg');
