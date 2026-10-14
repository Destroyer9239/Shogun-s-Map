import { provinces } from '../data/provinces.js';
import waters from '../data/waters.json' with { type: 'json' };
import { marker } from '../map/markers.js';
// An isolated rehearsal: tutorial actions never touch daily or practice saves.
export function showTutorial(openModal, closeModal, complete) {
  const omi = provinces.find((p) => p.id === 'omi'),
    [cx, cy] = omi.displayCenter;
  let step = 0;
  let selected = false;
  let placed = false;
  const pages = [
    [
      'A place to pause.',
      'Choose one of five ages on the timeline, then find one hidden province using five clues. Each age has thirty journeys. Take your time.',
    ],
    [
      'Read. Explore. Choose.',
      'Try this clue: “The province surrounding Lake Biwa.” Select Ōmi on the little practice map below. Selecting is always free.',
    ],
    [
      'Make your mark.',
      'A selection is only a possibility. Place a banner to spend one guess. Try it now—this rehearsal won’t affect your daily journey.',
    ],
    [
      'Your journey begins.',
      'Missed? Follow the compass direction and read the next clue. You have five guesses. Zoom in to uncover names, hills and hamlets.',
    ],
  ];
  function draw() {
    const [title, copy] = pages[step];
    openModal(`<div class="tutorial-progress" role="group" aria-label="Step ${step + 1} of 4">${pages.map((_, i) => `<span class="${i <= step ? 'complete' : ''}"></span>`).join('')}</div>
      <span class="eyebrow">YOUR FIRST JOURNEY · ${String(step + 1).padStart(2, '0')} / 04</span>
      <h2 id="modal-title">${title}</h2><p>${copy}</p>
      <div class="tutorial-map real-tutorial-map ${selected ? 'has-selection' : ''} ${placed ? 'has-banner' : ''}" aria-label="Tutorial map">
        <button id="tutorial-province" aria-label="Select Ōmi in the tutorial" aria-pressed="${selected}" ${step !== 1 ? 'disabled' : ''}>
          <svg viewBox="${cx - 40} ${cy - 35} 80 70" aria-hidden="true"><g>${provinces.map((p) => `<path data-tutorial-province="${p.id}" d="${p.displayD}" fill="${p.id === 'omi' ? (selected ? '#c28c58' : '#d7bd8d') : '#dacfaa'}" stroke="#7d6b49" stroke-width=".6"/>`).join('')}${waters.map((w) => `<path d="${w.d}" fill="#94a99c"/>`).join('')}<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="7" fill="#453827">Ōmi</text>${placed ? `<g transform="translate(${cx + 3} ${cy - 3}) scale(.7)">${marker('muromachi', 1, true)}</g>` : ''}</g></svg>
        </button>
        <span class="tutorial-map-label">${step === 1 ? 'Tap Ōmi to select' : placed ? 'A banner placed' : 'Lake Biwa · Ōmi'}</span>
      </div>
      <p id="tutorial-feedback" role="status">${placed ? 'Province discovered. Your first banner is planted.' : selected ? 'Ōmi selected. No banner spent.' : 'Explore freely. Every journey starts with a clue.'}</p>
      ${step === 2 ? `<button class="primary" id="tutorial-place" ${placed ? 'disabled' : ''}>⚑ Place a practice banner</button>` : ''}
      ${step === 3 ? '<div class="tutorial-compass-tip"><span aria-hidden="true">↗</span><p><strong>Seek northeast</strong><br>Example feedback after a wrong guess. Use the compass printed on the rotated map.</p></div>' : ''}
      <div class="tutorial-actions"><button id="tutorial-back" class="text-button" ${step === 0 ? 'disabled' : ''}>Back</button><button id="${step === 3 ? 'begin' : 'tutorial-next'}" class="primary" ${(step === 1 && !selected) || (step === 2 && !placed) ? 'disabled' : ''}>${step === 3 ? 'Unfold the map' : 'Continue'} <span aria-hidden="true">→</span></button></div>
      ${step === 3 ? '<details class="tutorial-keyboard"><summary>Map controls</summary><p>Drag to explore · + / − to zoom · Reset to return.<br>Keyboard: Tab and Enter to choose, arrows to pan, 0 to reset.<br>Listen starts the music. Sound options are in the sun menu.</p></details>' : ''}`);
    document.querySelector('#tutorial-back').onclick = () => {
      step--;
      draw();
    };
    document.querySelector('#tutorial-province').onclick = (event) => {
      const province = event.target.closest('[data-tutorial-province]');
      if (event.detail && province && province.dataset.tutorialProvince !== 'omi') {
        document.querySelector('#tutorial-feedback').textContent = 'Find Ōmi around the blue lake.';
        return;
      }
      selected = true;
      draw();
      document.querySelector('#tutorial-next').focus();
    };
    const place = document.querySelector('#tutorial-place');
    if (place)
      place.onclick = () => {
        placed = true;
        draw();
        document.querySelector('#tutorial-next').focus();
      };
    const next = document.querySelector('#tutorial-next');
    if (next)
      next.onclick = () => {
        step++;
        draw();
        nextFocus();
      };
    const begin = document.querySelector('#begin');
    if (begin)
      begin.onclick = () => {
        complete();
        closeModal();
      };
  }
  function nextFocus() {
    document.querySelector('#modal-title').setAttribute('tabindex', '-1');
    document.querySelector('#modal-title').focus();
  }
  draw();
}
