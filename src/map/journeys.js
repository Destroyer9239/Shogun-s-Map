// Schematic historical corridors, drawn through provinces rather than surveyed roads.
const corridors = {
  heian: [
    ['Pilgrim road', ['yamashiro', 'yamato', 'kii']],
    ['Eastern road', ['yamashiro', 'omi', 'mino', 'owari', 'mikawa', 'totomi', 'suruga']],
  ],
  kamakura: [
    [
      'Road to Kamakura',
      ['yamashiro', 'omi', 'mino', 'owari', 'mikawa', 'totomi', 'suruga', 'sagami'],
    ],
    ['Mountain road', ['musashi', 'kozuke', 'shinano']],
  ],
  muromachi: [
    ['Eastern road', ['yamashiro', 'omi', 'mino', 'owari', 'mikawa', 'totomi', 'suruga', 'sagami']],
    ['Capital road', ['settsu', 'yamashiro', 'omi']],
  ],
  sengoku: [
    [
      'Eastern corridor',
      ['yamashiro', 'omi', 'mino', 'owari', 'mikawa', 'totomi', 'suruga', 'sagami'],
    ],
    ['Mountain passes', ['sagami', 'kai', 'shinano', 'kozuke']],
  ],
  edo: [
    [
      'Tōkaidō',
      ['yamashiro', 'omi', 'ise', 'owari', 'mikawa', 'totomi', 'suruga', 'sagami', 'musashi'],
    ],
    ['Nakasendō', ['yamashiro', 'omi', 'mino', 'shinano', 'kozuke', 'musashi']],
  ],
};
export function roads(era, provinces) {
  const byId = Object.fromEntries(provinces.map((p) => [p.id, p]));
  return `<g class="road-network" data-road-era="${era}" aria-hidden="true" clip-path="url(#all-land)">${corridors[
    era
  ]
    .map(([name, ids], index) => {
      const d = ids.map((id, i) => `${i ? 'L' : 'M'}${byId[id].displayCenter.join(' ')}`).join(' ');
      return `<path id="road-${index}" d="${d}" class="historic-road"><title>${name} · approximate corridor</title></path>${ids.map((id) => `<circle cx="${byId[id].displayCenter[0]}" cy="${byId[id].displayCenter[1]}" r=".8" class="waystation"/>`).join('')}
   <g class="caravan"><animateMotion dur="${70 + index * 23}s" repeatCount="indefinite" path="${d}"/><g transform="scale(.32)"><ellipse rx="14" ry="2" cy="4" fill="#493821" opacity=".15"/><path d="M-5 0H2L5-5 7-4 6 0H4V5M-4 0-5 5M0 0 1 5M-6-1-8-3" fill="none" stroke="#59442c" stroke-width="1.1"/><path d="M-5-4H1V0H-5Z" fill="#937146" stroke="#4b3c29" stroke-width=".6"/><path d="M-3-4V0" stroke="#dbc08e"/><circle cx="-11" cy="-3" r="1.3" fill="#56452d"/><path d="M-14-4-11-6-8-4Z" fill="#b49663"/><path d="M-11-1V2M-11 2-13 5M-11 2-9 5M-11 0-7 1" stroke="#56452d" fill="none"/></g></g>`;
    })
    .join('')}</g>`;
}
function vessel(merchant = false) {
  return `<ellipse cy="4" rx="14" ry="2.2" fill="#5e614b" opacity=".15"/><path d="M-18 7Q-10 8-3 7" fill="none" stroke="#84866a" stroke-width=".5"/><path d="M-13 0Q0 4 14-1L8 5H-8Z" fill="${merchant ? '#604b32' : '#84704c'}" stroke="#443b2b" stroke-width=".6"/><path d="M-7 2H9" stroke="#bd9d64" stroke-width=".6"/><path d="M0 1V-23" stroke="#615034" stroke-width=".9"/><path d="M1-22Q14-20 11-4L1-3Z" fill="${merchant ? '#c9b17f' : '#eee0b9'}" stroke="#88724c" stroke-width=".55"/><path d="M4-21 5-4M8-20 9-4M1-16H12M1-10H12" stroke="#a58e62" stroke-width=".5"/>${merchant ? '<path d="M-9 0V-15M-9-15-2-13-3-5-9-5Z" fill="#ddd0a9" stroke="#77613f" stroke-width=".6"/><path d="M-7-3H-2V1H-7ZM3-2H8V1H3Z" fill="#a57d48" stroke="#514129" stroke-width=".5"/>' : ''}`;
}
export function voyages(svg) {
  const kii = svg.querySelector('[data-id="kii"]'),
    box = kii.getBBox();
  let dock = { x: 250, y: 615 };
  for (let y = box.y; y < box.y + box.height; y += 0.5)
    for (let x = box.x; x < box.x + box.width; x += 0.5)
      if (kii.isPointInFill(new DOMPoint(x, y))) dock = { x, y };
  const route = `M510 655 Q390 661 ${dock.x + 22} 651 Q${dock.x} 642 ${dock.x} ${dock.y + 7}`;
  return `<g class="voyages" aria-hidden="true" pointer-events="none">
  <g class="sailing-ship"><animateMotion dur="95s" repeatCount="indefinite" path="M85 413 Q240 386 450 393" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/><g transform="scale(.55)">${vessel()}</g></g>
  <g class="sailing-ship"><animateMotion dur="110s" begin="-35s" repeatCount="indefinite" path="M65 650 Q160 668 380 657" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/><g transform="scale(.48)">${vessel()}</g></g>
  <g class="merchant-ship"><animateMotion dur="80s" repeatCount="indefinite" path="${route}" keyPoints="0;1;1;0" keyTimes="0;.38;.58;1" calcMode="linear"/><g transform="scale(.55)">${vessel(true)}</g></g>
  <g class="trade-dock" transform="translate(${dock.x} ${dock.y})"><path d="M-3-1V9M3-1V9M-4 2H4M-4 5H4M-4 8H4" fill="none" stroke="#796039" stroke-width=".7"/><g class="trade-cargo" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.38;.43;.54;.58;1" dur="80s" repeatCount="indefinite"/><path d="M-8-3H-4V1H-8ZM-9-7H-5V-3H-9Z" fill="#a77b41" stroke="#624a2d" stroke-width=".5"/><path d="M-6-3V1M-7-7V-3" stroke="#e7c994" stroke-width=".4"/></g></g>
 </g>`;
}
