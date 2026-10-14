import { roads, voyages } from './journeys.js';
import { mapDetails } from './map-details.js';
import { provinces, provincesById } from '../data/provinces.js';
import waters from '../data/waters.json' with { type: 'json' };
import { marker, markerDefs } from './markers.js';
import { japaneseNames } from '../data/province-names.js';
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
  host.innerHTML = `<svg id="province-map" viewBox="-65 315 735 360" aria-label="Historical provinces of Japan. Select a province to inspect it, then use Place banner to guess." role="group">
    <defs>${markerDefs}<clipPath id="all-land">${provinces.map((p) => `<path d="${p.displayD}"/>`).join('')}</clipPath>${provinces.map((p) => `<clipPath id="province-clip-${p.id}"><path d="${p.displayD}"/></clipPath>`).join('')}
      <linearGradient id="land" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#d7d5ab"/><stop offset=".5" stop-color="#bec29a"/><stop offset="1" stop-color="#a5ac82"/></linearGradient>
      <linearGradient id="reveal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b8bd80"/><stop offset="1" stop-color="#6c885e"/></linearGradient>
      <filter id="raised" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="3" stdDeviation="1.2" flood-color="#5b513a" flood-opacity=".38"/></filter>
      <pattern id="terrain" width="37" height="29" patternUnits="userSpaceOnUse"><path d="M3 22Q8 19 13 9Q16 16 22 21M9 20Q13 17 13 12M24 10Q27 8 30 3Q32 8 36 10" fill="none" stroke="#615b3b" stroke-width=".55"/><path d="m14 13 4 7m-3-3 3 3" stroke="#75694b" stroke-width=".4"/></pattern>
    </defs>
    <g id="map-camera"><text x="242" y="362" class="ocean-label" transform="rotate(28 242 362)">海</text><text x="370" y="610" class="ocean-label" transform="rotate(28 370 610)">大海</text><text x="196" y="602" class="sea-small" transform="rotate(28 196 602)">内海</text>
    <g id="land-depth" aria-hidden="true" transform="translate(0 3)">${provinces.map((p) => `<path d="${p.displayD}"/>`).join('')}</g><g id="landmass" filter="url(#raised)"></g><g id="relief" aria-hidden="true"></g><g id="waters" aria-hidden="true">${waters.map((w) => `<path d="${w.d}"/>`).join('')}</g>${mapDetails(provinces)}<g id="voyage-layer"></g><g id="road-layer"></g><g id="map-labels" aria-hidden="true"></g><g id="selection-marker" aria-hidden="true"></g><g id="banners" aria-hidden="true"></g></g>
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
    selectedId = null;
  let view = { x: -65, y: 315, w: 735, h: 360 };
  let bannerSignature = '';
  for (const p of provinces) {
    const el = document.createElementNS(NS, 'path');
    el.setAttribute('d', p.displayD);
    el.setAttribute('clip-path', `url(#province-clip-${p.id})`);
    el.dataset.id = p.id;
    el.dataset.tone = String(provinces.indexOf(p) % 4);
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
    t.textContent = japaneseNames[p.id] || p.name;
    t.dataset.id = p.id;
    t.setAttribute('x', p.displayCenter[0]);
    t.setAttribute('y', p.displayCenter[1]);
    t.classList.add('province-name');
    t.dataset.major = String(major.has(p.id));
    labels.append(t);
    const roman = document.createElementNS(NS, 'text');
    roman.textContent = p.name;
    roman.dataset.id = p.id;
    roman.setAttribute('x', p.displayCenter[0]);
    roman.setAttribute('y', p.displayCenter[1] + 7);
    roman.classList.add('province-roman');
    labels.append(roman);
  }
  host.querySelector('#voyage-layer').innerHTML = voyages(svg);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function syncMotion() {
    if (document.hidden || motion.matches || document.body.classList.contains('reduce-motion'))
      svg.pauseAnimations();
    else svg.unpauseAnimations();
  }
  motion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  const bodyClassObserver = new MutationObserver(syncMotion);
  bodyClassObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  syncMotion();
  let roadEra;
  host.querySelectorAll('.close-detail,.nearest-detail').forEach((g) => {
    g.innerHTML = `<g class="detail-art">${g.innerHTML}</g>`;
  });
  const hostObserver = new ResizeObserver(() => updateCamera());
  hostObserver.observe(host);
  function updateCamera() {
    view = {
      x: 302.5 - pan.x - 367.5 / zoom,
      y: 495 - pan.y - 180 / zoom,
      w: 735 / zoom,
      h: 360 / zoom,
    };
    svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
    camera.removeAttribute('transform');
    host.dataset.zoom = zoom.toFixed(1);
    host.classList.toggle('zoom-detail', zoom >= 1.8);
    host.classList.toggle('zoom-near', zoom >= 2.6);
    host.classList.toggle('zoom-roads', zoom >= 4);
    host.style.setProperty('--marker-scale', String(Math.pow(zoom, -0.58)));
    host.style.setProperty('--detail-scale', String(Math.min(1, Math.pow(3 / zoom, 0.7))));
    svg
      .querySelector('#terrain')
      .setAttribute('patternTransform', `scale(${Math.min(1, Math.sqrt(2 / zoom))})`);
    labels.classList.toggle('all-names', zoom >= 1.8);
    labels.style.display = showNames ? '' : 'none';
    // Keep glyphs at a real font size, then place them in map coordinates.
    // This avoids sub-pixel font rasterization inside a tilted SVG at deep zoom.
    const pixelsPerUnit = Math.min(svg.clientWidth / view.w, svg.clientHeight / view.h) || 1;
    const fontSize = zoom >= 1.8 ? 14 : 10;
    labels.querySelectorAll('text').forEach((t) => {
      const roman = t.classList.contains('province-roman'),
        p = provincesById[t.dataset.id];
      t.setAttribute('x', '0');
      t.setAttribute('y', roman ? '16' : '0');
      t.setAttribute(
        'transform',
        `translate(${p.displayCenter.join(' ')}) scale(${1 / pixelsPerUnit})`,
      );
      t.style.fontSize = `${fontSize * (roman ? 0.8 : 1)}px`;
      t.style.strokeWidth = '1.2px';
    });
    // Prefer the selected province and larger labels; suppress collisions at each scale.
    const occupied = [];
    const candidates = provinces
      .map((p) => {
        const nodes = [...labels.querySelectorAll(`[data-id="${p.id}"]`)];
        nodes.forEach((t) => (t.style.visibility = 'visible'));
        return {
          p,
          nodes,
          priority: p.id === selectedId ? 2 : nodes[0].dataset.major === 'true' ? 1 : 0,
        };
      })
      .sort((a, b) => b.priority - a.priority);
    for (const { nodes } of candidates) {
      const visible = nodes.filter((t) => getComputedStyle(t).display !== 'none');
      if (!visible.length) continue;
      const boxes = visible.map((t) => t.getBoundingClientRect()),
        r = {
          left: Math.min(...boxes.map((b) => b.left)) - 3,
          right: Math.max(...boxes.map((b) => b.right)) + 3,
          top: Math.min(...boxes.map((b) => b.top)) - 2,
          bottom: Math.max(...boxes.map((b) => b.bottom)) + 2,
        };
      if (
        occupied.some(
          (b) => r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top,
        )
      )
        nodes.forEach((t) => (t.style.visibility = 'hidden'));
      else occupied.push(r);
    }
    document.querySelector('#zoom-level')?.replaceChildren(`${zoom.toFixed(1)}×`);
  }
  function setZoom(value, anchor) {
    const oldZoom = zoom;
    zoom = Math.min(12, Math.max(1, value));
    if (zoom === 1) pan = { x: 0, y: 0 };
    else if (anchor) {
      const ratio = oldZoom / zoom;
      pan.x = 302.5 - (anchor.x + (302.5 - pan.x - anchor.x) * ratio);
      pan.y = 495 - (anchor.y + (495 - pan.y - anchor.y) * ratio);
    } else if (oldZoom === 1 && selectedId) {
      const p = provincesById[selectedId];
      pan = { x: 302.5 - p.displayCenter[0], y: 495 - p.displayCenter[1] };
    }
    updateCamera();
  }
  function move(dx, dy) {
    pan.x = Math.max(-365, Math.min(365, pan.x + dx / zoom));
    pan.y = Math.max(-180, Math.min(180, pan.y + dy / zoom));
    updateCamera();
  }
  svg.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        setZoom(zoom * (e.deltaY > 0 ? 0.87 : 1.15), svgPoint(e));
      }
    },
    { passive: false },
  );
  function svgPoint(e) {
    return new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  }
  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const point = svgPoint(e);
    drag = {
      x: e.clientX,
      y: e.clientY,
      sx: point.x,
      sy: point.y,
      px: pan.x,
      py: pan.y,
      ctm: svg.getScreenCTM().inverse(),
    };
    moved = false;
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) {
      moved = true;
      svg.setPointerCapture(e.pointerId);
      const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(drag.ctm);
      pan = {
        x: Math.max(-365, Math.min(365, drag.px + point.x - drag.sx)),
        y: Math.max(-180, Math.min(180, drag.py + point.y - drag.sy)),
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
    if (e.key === '+' || e.key === '=') setZoom(zoom * 1.35);
    if (e.key === '-') setZoom(zoom / 1.35);
    if (e.key === '0') reset();
  });
  function reset() {
    zoom = 1;
    pan = { x: 0, y: 0 };
    updateCamera();
  }
  // Release the observers and media listener when the map is torn down.
  function dispose() {
    motion.removeEventListener('change', syncMotion);
    document.removeEventListener('visibilitychange', syncMotion);
    bodyClassObserver.disconnect();
    hostObserver.disconnect();
  }
  return {
    dispose,
    zoomIn: () => setZoom(zoom * 1.4),
    zoomOut: () => setZoom(zoom / 1.4),
    reset,
    move,
    names(value) {
      showNames = value;
      updateCamera();
    },
    update(state, answer, selection, era = 'muromachi') {
      selectedId = selection;
      if (roadEra !== era) {
        host.querySelector('#road-layer').innerHTML = roads(era, provinces);
        roadEra = era;
      }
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
      const ghost = host.querySelector('#selection-marker');
      const selected = provincesById[selection];
      ghost.innerHTML =
        selected && state.status === 'playing' && !state.guesses.includes(selection)
          ? `<path class="province-selection" d="${selected.displayD}" clip-path="url(#province-clip-${selected.id})"/>`
          : '';
      updateCamera();
      const signature = JSON.stringify([era, answer, state.guesses]);
      if (signature === bannerSignature) return;
      bannerSignature = signature;
      const existing = new Set([...banners.children].map((b) => b.dataset.id));
      banners.innerHTML = state.guesses
        .map((id, i) => {
          const p = provincesById[id];
          const [x, y] = p.displayCenter;
          const won = id === answer;
          return `<g data-id="${id}" class="banner ${won ? 'winning' : ''}" transform="translate(${x} ${y})"><g class="${existing.has(id) ? '' : 'marker-drop'}"><g class="marker-art">${marker(era, i + 1, won)}</g></g></g>`;
        })
        .join('');
    },
  };
}
