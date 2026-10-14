import fs from 'node:fs';
import svgpath from 'svgpath';
const a = JSON.parse(fs.readFileSync('assets/derived/normalized.json'));
const overrides = {
  g7742: 'Chikugo',
  g1627: 'Hizen',
  g9577: 'Iki',
  g10465: 'Tsushima',
  g4351: 'Bitchū',
  g10567: 'Oki',
  g15898: 'Izumi',
  g23010: 'Yamashiro',
  g23919: 'Kawachi',
  g30924: 'Wakasa',
  g8010: 'Shima',
  g11562: 'Suruga',
  g36333: 'Mutsu',
};
const corrections = {
  Chizuken: 'Chikuzen',
  Mimakasa: 'Mimasaka',
  Ibana: 'Inaba',
  Suwo: 'Suō',
  Kasuza: 'Kazusa',
  Shimofusa: 'Shimōsa',
};
const groups = {};
for (const p of a) {
  if (p.cy < 210 && p.group !== 'g27492') continue;
  let name = overrides[p.group] || p.labels[0];
  if (!name) {
    const other = a.find((q) => q.group === p.group && q.labels.length);
    name = other?.labels[0];
  }
  if (p.group === 'g16002') name = 'Awa (Bōsō)';
  if (p.group === 'g12244') name = 'Awa (Shikoku)';
  if (!name) throw Error('Unmapped ' + p.id);
  name = corrections[name] || name;
  let id = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')
    .replace(/-$/, '');
  const g = (groups[id] ||= { id, name, paths: [], sourceIds: [], center: [p.cx, p.cy] });
  g.paths.push(p.d);
  g.sourceIds.push(p.id);
}
for (const g of Object.values(groups)) {
  g.d = g.paths.join(' ');
  delete g.paths;
  g.displayD = svgpath(g.d).rotate(28, 300, 480).round(2).toString();
  const ang = (28 * Math.PI) / 180,
    x = g.center[0] - 300,
    y = g.center[1] - 480;
  g.displayCenter = [
    300 + x * Math.cos(ang) - y * Math.sin(ang),
    480 + x * Math.sin(ang) + y * Math.cos(ang),
  ];
}
fs.writeFileSync('assets/derived/provinces.json', JSON.stringify(Object.values(groups), null, 2));
console.log(
  Object.values(groups)
    .map((g) => g.name)
    .join(', '),
  Object.keys(groups).length,
);
