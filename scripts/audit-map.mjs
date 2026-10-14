import { chromium } from '@playwright/test';
import fs from 'node:fs';
import svgpath from 'svgpath';
const browser = await chromium.launch();
const page = await browser.newPage();
const provinces = JSON.parse(fs.readFileSync('assets/derived/provinces.json'));
await page.setContent(
  '<svg xmlns="http://www.w3.org/2000/svg">' +
    provinces.map((p) => `<path id="${p.id}" d="${p.d}"/>`).join('') +
    '</svg>',
);
const anchors = await page.evaluate(() =>
  [...document.querySelectorAll('path')].map((p) => {
    const b = p.getBBox();
    let best = { x: b.x + b.width / 2, y: b.y + b.height / 2, r: -1 };
    // A deterministic interior point with room for a miniature banner.
    const step = Math.max(1, Math.min(b.width, b.height) / 24);
    for (let x = b.x + step / 2; x < b.x + b.width; x += step)
      for (let y = b.y + step / 2; y < b.y + b.height; y += step) {
        if (!p.isPointInFill(new DOMPoint(x, y))) continue;
        let r = 0;
        for (let radius = step; radius < Math.max(b.width, b.height); radius += step) {
          let inside = true;
          for (let a = 0; a < 16; a++) {
            const theta = (a * Math.PI) / 8;
            if (
              !p.isPointInFill(
                new DOMPoint(x + Math.cos(theta) * radius, y + Math.sin(theta) * radius),
              )
            ) {
              inside = false;
              break;
            }
          }
          if (!inside) break;
          r = radius;
        }
        if (r > best.r) best = { x, y, r };
      }
    return { id: p.id, point: [+best.x.toFixed(3), +best.y.toFixed(3)], clearance: best.r };
  }),
);
for (const p of provinces) {
  p.center = anchors.find((a) => a.id === p.id).point;
  const [x, y] = p.center.map((n, i) => n - [300, 480][i]),
    t = (28 * Math.PI) / 180;
  p.displayCenter = [
    300 + x * Math.cos(t) - y * Math.sin(t),
    480 + x * Math.sin(t) + y * Math.cos(t),
  ];
}
fs.writeFileSync('assets/derived/provinces.json', JSON.stringify(provinces, null, 2));
await page.setContent(fs.readFileSync('assets/source/maps/provinces.svg', 'utf8'));
const waters = await page.evaluate(() =>
  [...document.querySelectorAll('#layer1 path')]
    .filter((p) => getComputedStyle(p).fill === 'rgb(218, 240, 253)')
    .map((p) => {
      const m = p.getCTM();
      return { id: p.id, d: p.getAttribute('d'), matrix: [m.a, m.b, m.c, m.d, m.e, m.f] };
    }),
);
fs.writeFileSync(
  'src/data/waters.json',
  JSON.stringify(
    waters.map((p) => ({
      id: p.id,
      d: svgpath(p.d).matrix(p.matrix).rotate(28, 300, 480).round(2).toString(),
    })),
    null,
    2,
  ),
);
console.log(
  'Verified interior anchors:',
  anchors.length,
  'Water shapes:',
  waters.length,
  'Minimum clearance:',
  Math.min(...anchors.map((a) => a.clearance)),
);
// Each neighbor clue is explicitly recorded here and checked geometrically.
const neighbors = {
  yamashiro: ['omi', 'yamato'],
  yamato: ['kii', 'kawachi'],
  omi: ['mino'],
  ise: ['iga', 'shima'],
  izumo: ['iwami', 'hoki'],
  aki: ['suo', 'bingo'],
  sagami: ['musashi', 'kai'],
  shinano: ['hida', 'kai'],
  kai: ['suruga', 'sagami'],
  echizen: ['wakasa', 'kaga'],
  bizen: ['harima', 'bitchu', 'mimasaka'],
  chikuzen: ['hizen', 'buzen', 'chikugo'],
  mutsu: ['dewa'],
  dewa: ['echigo'],
  echigo: ['shinano'],
  noto: ['kaga', 'etchu'],
  kaga: ['echizen', 'etchu'],
  hida: ['etchu', 'mino', 'shinano'],
  mino: ['omi', 'owari'],
  harima: ['bizen', 'tajima'],
  bitchu: ['bizen', 'bingo'],
  bingo: ['aki'],
  suo: ['aki', 'nagato'],
  iwami: ['izumo', 'aki'],
  iyo: ['tosa', 'sanuki'],
  tosa: ['awa-shikoku'],
  higo: ['satsuma', 'hyuga'],
  satsuma: ['osumi'],
};
await page.setContent(
  '<svg xmlns="http://www.w3.org/2000/svg">' +
    provinces.map((p) => `<path id="${p.id}" d="${p.d}"/>`).join('') +
    '</svg>',
);
const adjacency = await page.evaluate((neighbors) => {
  const report = [];
  for (const [id, ns] of Object.entries(neighbors))
    for (const n of ns) {
      const p = document.getElementById(id),
        q = document.getElementById(n);
      let near = 0;
      const len = p.getTotalLength();
      for (let l = 0; l < len; l += 0.6) {
        const pt = p.getPointAtLength(l);
        for (const [dx, dy] of [
          [0.9, 0],
          [-0.9, 0],
          [0, 0.9],
          [0, -0.9],
        ])
          if (q.isPointInFill(new DOMPoint(pt.x + dx, pt.y + dy))) {
            near++;
            break;
          }
      }
      report.push({ provinces: [id, n], near });
    }
  return report;
}, neighbors);
fs.writeFileSync('docs/map-audit.json', JSON.stringify({ anchors, adjacency }, null, 2));
console.log('Neighbor evidence:', adjacency);
await browser.close();
if (
  anchors.length !== 68 ||
  anchors.some((a) => a.clearance < 0) ||
  adjacency.some((pair) => pair.near <= 0)
)
  throw new Error('Map geometry audit failed');

fs.writeFileSync(
  'src/data/provinces.json',
  JSON.stringify(
    provinces.map(({ id, name, center, displayCenter, displayD }) => ({
      id,
      name,
      center,
      displayCenter,
      displayD,
    })),
    null,
    2,
  ),
);
