import sharp from 'sharp';
import fs from 'node:fs';
const manifest = [];
for (const season of ['spring', 'summer', 'autumn', 'winter']) {
  const input = `assets/source/scenes/${season}.png`;
  const metadata = await sharp(input).metadata();
  for (const [suffix, width, quality] of [
    ['', metadata.width, 85],
    ['-small', 960, 75],
  ]) {
    const path = `public/assets/${season}${suffix}.webp`;
    await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(path);
    const { width: w, height: h } = await sharp(path).metadata();
    manifest.push({ path, width: w, height: h, bytes: fs.statSync(path).size });
  }
}
fs.writeFileSync('assets/manifest.json', JSON.stringify(manifest, null, 2));
console.log(manifest);
