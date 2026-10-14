import { $, escapeHtml as esc } from '../utils/dom.js';
import { provincesById as byId } from '../data/provinces.js';
import { eraById } from '../data/eras.js';
import { DEFAULT_SETTINGS } from '../scene/settings.js';
import { tracks } from '../scene/audio.js';
import { showTutorial as runTutorial } from './tutorial.js';

export function createDialogs({
  storage,
  settings,
  sound,
  onSceneChange,
  onEndIntro,
  onReplayIntro,
  getGame,
}) {
  const modal = $('#modal');
  const soundOptions = { music: true, effects: true, volume: 0.32 };
  let previousFocus;
  // The tutorial redraws itself into an already-open dialog between steps.
  function openModal(html) {
    if (!modal.open) previousFocus = document.activeElement;
    $('#modal-content').innerHTML = html;
    if (!modal.open) modal.showModal();
  }
  function closeModal() {
    modal.close();
    previousFocus?.focus();
  }
  $('.close-modal').onclick = closeModal;
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      const r = modal.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        closeModal();
    }
  });
  function showTutorial() {
    runTutorial(openModal, closeModal, () => storage.write('shogun:tutorial', 'table-v2'));
  }
  function showSettings() {
    openModal(
      /* HTML */ `<span class="eyebrow">PREFERENCES</span>
        <h2 id="modal-title">Scene &amp; sound</h2>
        <div class="settings-grid">
          <label
            >Season<select id="season-setting">
              <option value="auto">Follow the seasons</option>
              <option value="spring">Spring · cherry blossoms</option>
              <option value="summer">Summer · green foliage</option>
              <option value="autumn">Autumn · red &amp; gold</option>
              <option value="winter">Winter · frost &amp; snow</option>
            </select></label
          ><label
            >Motion<select id="motion-setting">
              <option value="system">Follow device preference</option>
              <option value="reduce">Reduced motion</option>
            </select></label
          ><label
            >Landscape detail<select id="quality-setting">
              <option value="auto">Automatic</option>
              <option value="full">Full image</option>
              <option value="light">Lightweight</option>
            </select></label
          >
        </div>
        <div class="sound-settings">
          <label><input type="checkbox" id="music-setting" checked /> Quiet music</label
          ><label><input type="checkbox" id="effects-setting" checked /> Marker sounds</label>
          <label for="volume-setting">Volume</label
          ><input id="volume-setting" type="range" min="0" max="100" value="32" />
        </div>
        <div class="playlist">
          <span id="now-playing" role="status">${esc(sound.track.title)}</span
          ><button id="next-track" class="text-button" aria-label="Next music track">
            Next track →
          </button>
        </div>
        <details class="music-credits">
          <summary>Recording credits</summary>
          <p>
            Two instrumental pieces rotate automatically. Koto, flute and strings accompany the
            journey. Contemporary compositions; unmodified recordings.
          </p>
          ${tracks
            .map(
              (track) =>
                /* HTML */ `<p>
                  <a href="${track.source}" target="_blank" rel="noopener">${track.title}</a> —
                  ${track.author} ·
                  <a href="${track.licenseUrl}" target="_blank" rel="noopener">${track.license}</a>.
                  Unmodified recording.
                </p>`,
            )
            .join('')}
        </details>
        <button id="replay-opening" class="text-button">Replay the arrival at the table ↗</button>
        <p class="note">
          Use Listen to invite music into the garden. Reduced motion keeps the scene still.
        </p>`,
    );
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      $(`#${key}-setting`).value = settings[key];
      $(`#${key}-setting`).onchange = (e) => {
        settings[key] = e.target.value;
        storage.write('shogun:settings', JSON.stringify(settings));
        onSceneChange();
        if (key === 'motion' && settings.motion === 'reduce') onEndIntro();
      };
    }
    for (const key of ['music', 'effects']) {
      $(`#${key}-setting`).checked = soundOptions[key];
      $(`#${key}-setting`).onchange = (e) => {
        soundOptions[key] = e.target.checked;
        sound.configure(soundOptions);
      };
    }
    $('#volume-setting').value = String(soundOptions.volume * 100);
    $('#volume-setting').oninput = (e) => {
      soundOptions.volume = Number(e.target.value) / 100;
      sound.configure(soundOptions);
    };
    $('#next-track').onclick = () => sound.next();
    $('#replay-opening').onclick = () => {
      closeModal();
      onReplayIntro();
    };
  }
  function showSources() {
    const { state, puzzle, eraId } = getGame();
    const era = eraById[eraId];
    openModal(
      /* HTML */ `<span class="eyebrow">FIELD NOTES</span>
        <h2 id="modal-title">${era.name} · ${era.year}</h2>
        <p>${era.description}</p>
        <h3>
          ${state.status === 'playing' ? 'A story yet to be found' : esc(byId[puzzle.answer].name)}
        </h3>
        ${
          state.status === 'playing'
            ? '<p>The explanation and source links unlock at the end of the journey.</p>'
            : /* HTML */ `<p>${esc(puzzle.explanation)}</p>
                <ul class="source-list">
                  ${puzzle.sources.map((s) => /* HTML */ `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a></li>`).join('')}
                </ul>`
        }
        <h3>About the map</h3>
        <p>
          A playable interpretation of an ink-and-wash province map. The ${era.name} collection
          pairs geographical journeys with stories appropriate to ${era.year}. The provincial
          outline remains shared across the five ages; it does not show changing clan control or
          claim exact boundaries for every year.
        </p>
        <p>
          Paper, ink and wooden markers evoke historical materials. The markers are original game
          pieces, not replicas of documented map pins. Readable coastlines and province selection
          take priority over reproducing a particular surviving manuscript.
        </p>
        <ul class="source-list">
          <li>
            <a target="_blank" rel="noopener" href="${era.source}">The ${era.name} setting ↗</a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener"
              href="https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg"
              >Cartography · Ash Crow, based on 百楽兎 ↗</a
            >
          </li>
          <li>
            <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/2.5/"
              >Map attribution · CC BY 2.5 ↗</a
            >
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener"
              href="https://blogs.loc.gov/loc/2023/08/the-scenic-route-the-librarys-117-foot-map-from-17th-century-japan/"
              >Historical ink-map reference · Library of Congress ↗</a
            >
          </li>
        </ul>
        <h3>Roads and voyages</h3>
        <p>
          Close zoom reveals simplified travel corridors for the chosen age. They follow
          province-level geography, not surveyed road alignments. Sailing, port trading and
          packhorse scenes are decorative. Sengoku overlaps late Muromachi; dates mark a
          conventional span.
        </p>
        <ul class="source-list">
          <li>
            <a
              href="https://www.japan.travel/en/my/story/nakasendo-trail-train-guide/"
              target="_blank"
              rel="noopener"
              >Edo roads · JNTO</a
            >
          </li>
          <li>
            <a
              href="https://www.rekihaku.ac.jp/assets/upload/book_kenkyu_202402_houkoku_245_pdf_en_245002.pdf"
              target="_blank"
              rel="noopener"
              >Medieval Tōkaidō · National Museum of Japanese History</a
            >
          </li>
        </ul>
        <h3>Returning tomorrow</h3>
        <p>
          Each age has thirty journeys, repeating in order. A new daily journey begins at midnight
          in Japan. Progress is kept separately for each age. Practice is a place to explore freely.
        </p>`,
    );
  }

  return { showTutorial, showSettings, showSources };
}
