import { chromium } from '@playwright/test';
import fs from 'node:fs';
import svgpath from 'svgpath';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setContent(fs.readFileSync('assets/source/maps/provinces.svg', 'utf8'));
const originalPaths = await page.evaluate(() =>
  Object.fromEntries(
    [...document.querySelectorAll('path[id]')].map((p) => [p.id, p.getAttribute('d')]),
  ),
);
await page.setContent(fs.readFileSync('assets/source/maps/provinces-names.svg', 'utf8'));
const comparison = await page.evaluate((original) => {
  const shared = [...document.querySelectorAll('path[id]')].filter((p) => p.id in original);
  return {
    shared: shared.length,
    different: shared.filter((p) => p.getAttribute('d') !== original[p.id]).map((p) => p.id),
  };
}, originalPaths);
if (comparison.shared !== 124 || comparison.different.length)
  throw new Error('Map reference geometry changed: ' + JSON.stringify(comparison));
console.log('124 shared source paths match exactly.');
const data = await page.evaluate(() => {
  const paths = [...document.querySelectorAll('#layer1 path')].filter(
    (p) => getComputedStyle(p).fill === 'rgb(252, 245, 227)',
  );
  const labels = [...document.querySelectorAll('#layer4 text')].map((t) => {
    const b = t.getBBox();
    const p = new DOMPoint(b.x + b.width / 2, b.y + b.height * 0.55).matrixTransform(t.getCTM());
    return { name: t.textContent.trim(), x: p.x, y: p.y };
  });
  return paths.map((p) => {
    const b = p.getBBox(),
      m = p.getCTM();
    const pt = new DOMPoint(b.x + b.width / 2, b.y + b.height / 2).matrixTransform(m);
    return {
      id: p.id,
      group: p.parentElement.id,
      d: p.getAttribute('d'),
      matrix: [m.a, m.b, m.c, m.d, m.e, m.f],
      cx: pt.x,
      cy: pt.y,
      labels: labels
        .filter((l) => p.isPointInFill(new DOMPoint(l.x, l.y).matrixTransform(m.inverse())))
        .map((l) => l.name),
    };
  });
});
for (const p of data) p.d = svgpath(p.d).matrix(p.matrix).round(3).toString();
fs.writeFileSync('assets/derived/normalized.json', JSON.stringify(data, null, 2));
console.log(
  data
    .map((p) => `${p.group}/${p.id}: ${p.labels.join(',')} [${p.cx.toFixed(0)},${p.cy.toFixed(0)}]`)
    .join('\n'),
);
await browser.close();
