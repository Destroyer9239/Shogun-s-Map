import { provinces, provincesById } from '../data/provinces.js';
import waters from '../data/waters.json';
const major = new Set([
  'mutsu',
  'dewa',
  'shinano',
  'echigo',
  'kai',
  'mino',
  'omi',
  'kii',
  'yamato',
  'harima',
  'izumo',
  'aki',
  'tosa',
  'iyo',
  'higo',
  'hyuga',
  'satsuma',
  'musashi',
  'sagami',
  'noto',
]);

const NS = 'http://www.w3.org/2000/svg';
export function createMap(host, onSelect, onInspect) {
  host.innerHTML = /* HTML */ `<svg
    id="province-map"
    viewBox="-65 315 735 360"
    aria-label="Historical provinces of Japan. Select a province to inspect it, then use Place banner to guess."
    role="group"
  >
    <defs>
      <linearGradient id="land" x1="0" y1="0" x2=".7" y2="1">
        <stop stop-color="#d7d5ab" />
        <stop offset=".5" stop-color="#bec29a" />
        <stop offset="1" stop-color="#a5ac82" />
      </linearGradient>
      <linearGradient id="reveal" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#b8bd80" />
        <stop offset="1" stop-color="#6c885e" />
      </linearGradient>
      <filter id="raised" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow dx="0" dy="3" stdDeviation="1.2" flood-color="#5b513a" flood-opacity=".38" />
      </filter>
      <pattern id="terrain" width="29" height="23" patternUnits="userSpaceOnUse">
        <path d="M2 17 11 5 22 18 11 13Z" fill="#6b7752" opacity=".16" />
        <path d="m11 5 1 9 10 4" fill="#eef0cb" opacity=".6" />
        <path d="m20 7 4-5 5 7" fill="none" stroke="#687452" stroke-width=".5" opacity=".25" />
      </pattern>
    </defs>
    <g id="map-camera">
      <text x="242" y="362" class="ocean-label" transform="rotate(28 242 362)">SEA OF JAPAN</text>
      <text
        x="570"
        y="630"
        text-anchor="middle"
        textLength="140"
        lengthAdjust="spacingAndGlyphs"
        class="ocean-label"
        transform="rotate(28 570 630)"
      >
        PACIFIC OCEAN
      </text>
      <text x="196" y="602" class="sea-small" transform="rotate(28 196 602)">Inland Sea</text>
      <g id="landmass" filter="url(#raised)"></g>
      <g id="relief" aria-hidden="true"></g>
      <g id="waters" aria-hidden="true">
        ${waters.map((w) => /* HTML */ `<path d="${w.d}" />`).join('')}
      </g>
      <g id="map-labels" aria-hidden="true"></g>
      <g id="banners" aria-hidden="true"></g>
    </g>
  </svg>`;
  const svg = host.querySelector('svg'),
    land = host.querySelector('#landmass'),
    relief = host.querySelector('#relief'),
    labels = host.querySelector('#map-labels'),
    banners = host.querySelector('#banners'),
    camera = host.querySelector('#map-camera');
  const elements = new Map();
  let zoom = 1,
    pan = { x: 0, y: 0 },
    drag = null,
    moved = false,
    showNames = true,
    previousBanners = null;
  for (const p of provinces) {
    const el = document.createElementNS(NS, 'path');
    el.id = `province-shape-${p.id}`;
    el.setAttribute('d', p.displayD);
    el.dataset.id = p.id;
    el.classList.add('province');
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `Inspect ${p.name}`);
    el.setAttribute('aria-pressed', 'false');
    el.addEventListener('click', () => {
      if (!moved) onSelect(p.id);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(p.id);
      }
    });
    el.addEventListener('pointerenter', () => onInspect(p.name));
    el.addEventListener('focus', () => onInspect(p.name));
    el.addEventListener('pointerleave', () => onInspect(null));
    land.append(el);
    elements.set(p.id, el);
    const texture = document.createElementNS(NS, 'path');
    texture.setAttribute('d', p.displayD);
    texture.setAttribute('fill', 'url(#terrain)');
    relief.append(texture);
    const t = document.createElementNS(NS, 'text');
    t.textContent = p.name;
    t.dataset.id = p.id;
    t.setAttribute('x', p.displayCenter[0]);
    t.setAttribute('y', p.displayCenter[1]);
    t.classList.add('province-name');
    t.dataset.major = String(major.has(p.id));
    labels.append(t);
  }
  function updateCamera() {
    camera.setAttribute(
      'transform',
      `translate(${pan.x} ${pan.y}) translate(327 527) scale(${zoom}) translate(-327 -527)`,
    );
    host.dataset.zoom = zoom.toFixed(1);
    labels.classList.toggle('all-names', zoom >= 1.8);
    labels.style.display = showNames ? '' : 'none';
  }
  function setZoom(value) {
    zoom = Math.min(4, Math.max(1, value));
    if (zoom === 1) pan = { x: 0, y: 0 };
    updateCamera();
  }
  function move(dx, dy) {
    pan.x = Math.max(-800, Math.min(800, pan.x + dx));
    pan.y = Math.max(-650, Math.min(650, pan.y + dy));
    updateCamera();
  }
  svg.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        setZoom(zoom + (e.deltaY > 0 ? -0.2 : 0.2));
      }
    },
    { passive: false },
  );
  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
    moved = false;
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) {
      moved = true;
      svg.setPointerCapture(e.pointerId);
      const scale = 1 / svg.getScreenCTM().a;
      pan = {
        x: Math.max(-800, Math.min(800, drag.px + dx * scale)),
        y: Math.max(-650, Math.min(650, drag.py + dy * scale)),
      };
      updateCamera();
    }
  });
  const endDrag = () => {
    drag = null;
    setTimeout(() => {
      moved = false;
    }, 0);
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);
  svg.addEventListener('keydown', (e) => {
    const dirs = {
      ArrowLeft: [35, 0],
      ArrowRight: [-35, 0],
      ArrowUp: [0, 35],
      ArrowDown: [0, -35],
    };
    if (dirs[e.key]) {
      e.preventDefault();
      move(...dirs[e.key]);
    }
    if (e.key === '+' || e.key === '=') setZoom(zoom + 0.3);
    if (e.key === '-') setZoom(zoom - 0.3);
    if (e.key === '0') reset();
  });
  function reset() {
    zoom = 1;
    pan = { x: 0, y: 0 };
    updateCamera();
  }
  updateCamera();
  return {
    zoomIn: () => setZoom(zoom + 0.4),
    zoomOut: () => setZoom(zoom - 0.4),
    reset,
    move,
    names(value) {
      showNames = value;
      updateCamera();
    },
    update(state, answer, selection) {
      for (const [id, el] of elements) {
        el.classList.toggle('selected', id === selection);
        el.classList.toggle('guessed', state.guesses.includes(id));
        el.classList.toggle('answer', state.status !== 'playing' && id === answer);
        el.setAttribute('aria-pressed', String(id === selection));
      }
      land.classList.toggle('victory', state.status === 'won');
      labels
        .querySelectorAll('text')
        .forEach((t) => t.classList.toggle('chosen', t.dataset.id === selection));
      const bannerKey = JSON.stringify([answer, state.guesses]);
      if (bannerKey === previousBanners) return;
      previousBanners = bannerKey;
      banners.innerHTML = state.guesses
        .map((id, i) => {
          const p = provincesById[id];
          const [x, y] = p.displayCenter;
          const won = id === answer;
          return /* HTML */ `<g
            class="banner ${won ? 'winning' : ''}"
            transform="translate(${x} ${y})"
            ><g class="banner-drop"
              ><ellipse cx="3" cy="3" rx="8" ry="2" fill="#493c2a" opacity=".2" /><path
                d="M0 2V-27"
                stroke="#54462d"
                stroke-width="1.8"
              /><path
                class="banner-cloth"
                d="M1-27H15L13-16H1Z"
                fill="${won ? '#963c32' : '#777565'}"
              /><text x="7" y="-19" fill="#fff6e1" font-size="7" text-anchor="middle"
                >${i + 1}</text
              ></g
            ></g
          >`;
        })
        .join('');
    },
  };
}
