import { $, escapeHtml as esc } from '../utils/dom.js';
import { provincesById as byId } from '../data/provinces.js';
import { eraById } from '../data/eras.js';
import { direction, shareText, MAX_GUESSES } from '../game/engine.js';

export function createRenderer({ getGame, storage, map, onSources, announce }) {
  let previousResultKey = null;
  function updateSelection() {
    const { state, selection } = getGame();
    $('#province-picker').value = selection || '';
    const duplicated = state.guesses.includes(selection);
    $('#place-banner').disabled = !selection || duplicated || state.status !== 'playing';
    $('#fullscreen-place').disabled = $('#place-banner').disabled;
    $('#selection-hint').textContent = duplicated
      ? 'A banner already stands here. Choose another province.'
      : selection
        ? `${byId[selection].name} · ready to place`
        : 'Choose on the map or below.';
  }
  function render() {
    const { date, mode, eraId, puzzles, index, puzzle, state, selection } = getGame();
    let { cluePage } = getGame();
    const era = eraById[eraId];
    document.body.dataset.era = eraId;
    $('#era-picker').value = eraId;
    $('#era-glyph').textContent = era.kanji;
    $('#era-caption').textContent = era.subtitle;
    $('#map-era').textContent = `${era.name.toUpperCase()} · ${era.year}`;
    $('#map-year').textContent = `${era.name} · ${era.year}`;
    for (const button of document.querySelectorAll('[data-era-choice]'))
      button.setAttribute('aria-pressed', String(button.dataset.eraChoice === eraId));
    $('#journey-number').textContent =
      `JOURNEY ${String(index + 1).padStart(2, '0')} / ${puzzles.length}`;
    document.body.dataset.journey = String(index + 1);
    $('#puzzle-date').textContent = mode === 'daily' ? date : 'Free exploration';
    $('#journey-label').textContent = mode === 'daily' ? 'TODAY’S JOURNEY' : 'A PRACTICE JOURNEY';
    $('#puzzle-title').textContent = puzzle.title;
    $('#practice-controls').hidden = mode !== 'practice';
    $('#practice-puzzle').value = String(index);
    $('#daily-mode').classList.toggle('active', mode === 'daily');
    $('#practice-mode').classList.toggle('active', mode === 'practice');
    $('#daily-mode').setAttribute('aria-pressed', String(mode === 'daily'));
    $('#practice-mode').setAttribute('aria-pressed', String(mode === 'practice'));
    const revealed = state.status === 'playing' ? Math.min(5, state.guesses.length + 1) : 5;
    cluePage = Math.min(cluePage, revealed - 1);
    $('#clue-label').textContent = `CLUE ${String(cluePage + 1).padStart(2, '0')} / 05`;
    $('#clue-text').textContent = puzzle.clues[cluePage];
    $('#fullscreen-clue').textContent = `${era.name} · ${era.year} — ${puzzle.clues[cluePage]}`;
    $('#mobile-clue').textContent = `Clue ${cluePage + 1} · ${puzzle.clues[cluePage]}`;
    $('#clue-dots').innerHTML = Array.from(
      { length: 5 },
      (_, i) =>
        /* HTML */ `<button
          aria-label="${i < revealed ? 'Read' : 'Locked'} clue ${i + 1}"
          ${i >= revealed ? 'disabled' : ''}
          aria-pressed="${i === cluePage}"
          data-clue="${i}"
          class="${i === cluePage ? 'active' : ''}"
        ></button>`,
    ).join('');
    $('#remaining').textContent =
      state.status === 'playing'
        ? `${MAX_GUESSES - state.guesses.length} banners remaining`
        : `${state.guesses.length} of 5 banners placed`;
    $('#banner-count').innerHTML = Array.from(
      { length: 5 },
      (_, i) => /* HTML */ `<span class="${i < state.guesses.length ? 'used' : ''}">⚑</span>`,
    ).join('');
    $('#guess-history').innerHTML = state.guesses
      .map((id, i) => {
        const d = direction(byId[id].center, byId[puzzle.answer].center);
        const won = id === puzzle.answer;
        return /* HTML */ `<li>
          <span class="guess-number">${i + 1}</span><span>${esc(byId[id].name)}</span
          ><span class="guess-direction"
            >${won ? 'Found ✓' : /* HTML */ `<span aria-hidden="true">${d.arrow}</span> ${d.short}`}<span
              class="sr-only"
              >${won ? '' : ` · seek ${d.name}`}</span
            ></span
          >
        </li>`;
      })
      .join('');
    $('#selection-controls').hidden = state.status !== 'playing';
    $('#result').hidden = state.status === 'playing';
    const resultKey = JSON.stringify([mode, eraId, puzzle.id, state]);
    if (state.status === 'playing') previousResultKey = null;
    if (state.status !== 'playing' && resultKey !== previousResultKey) {
      previousResultKey = resultKey;
      $('#result').innerHTML = /* HTML */ `<div class="result-heading">
          <div class="victory-seal ${state.status === 'won' ? 'stamp' : ''}" aria-hidden="true">
            ${state.status === 'won' ? '見<br>事' : '旅<br>終'}
          </div>
          <div>
            <span class="eyebrow"
              >${state.status === 'won' ? 'PROVINCE DISCOVERED' : 'THE JOURNEY REVEALED'}</span
            >
            <h3>${esc(byId[puzzle.answer].name)}</h3>
            <p>
              ${state.status === 'won' ? `Found in ${state.guesses.length} of 5 guesses.` : 'Five banners placed. A new place learned.'}
            </p>
          </div>
        </div>
        <p class="explanation">${esc(puzzle.explanation)}</p>
        <button id="result-sources" class="text-button">Read the historical sources ↗</button
        ><button id="share" class="primary">
          Copy ${mode === 'practice' ? 'practice ' : ''}result <span aria-hidden="true">↗</span>
        </button>
        <p class="share-note">Your shared result keeps the answer a mystery.</p>
        <div id="share-fallback" hidden>
          <label for="share-text">Select and copy your result</label
          ><textarea id="share-text" readonly></textarea>
        </div>`;
      $('#share').onclick = async () => {
        const game = getGame();
        const text = shareText(game.date, game.state, game.mode, eraById[game.eraId].name);
        try {
          await navigator.clipboard.writeText(text);
          announce('Result copied. The province name is kept secret.');
        } catch {
          $('#share-fallback').hidden = false;
          $('#share-text').value = text;
          $('#share-text').focus();
          $('#share-text').select();
          announce('Select and copy the result below.');
        }
      };
      $('#result-sources').onclick = onSources;
    }
    $('#save-status').textContent = !storage.available
      ? 'Saving unavailable · keep this tab open'
      : mode === 'practice'
        ? 'Practice only · daily progress is untouched'
        : 'Daily progress saved on this device';
    updateSelection();
    map.update(state, puzzle.answer, selection, eraId);
  }

  return { render, updateSelection };
}
