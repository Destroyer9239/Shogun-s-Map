import { $, escapeHtml as esc } from '../utils/dom.js';
import { provincesById as byId } from '../data/provinces.js';
import { DEFAULT_SETTINGS } from '../scene/settings.js';

export function createDialogs({ storage, settings, onSceneChange, getGame, puzzles }) {
  const modal = $('#modal');
  let previousFocus;
  function openModal(html) {
    previousFocus = document.activeElement;
    $('#modal-content').innerHTML = html;
    modal.showModal();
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
    openModal(
      /* HTML */ `<span class="eyebrow">WELCOME, TRAVELER</span>
        <h2 id="modal-title">A small mystery.<br />A whole world to explore.</h2>
        <p>
          You have five banners to find a province in Japan, circa 1450. There is no clock to race.
        </p>
        <ol class="tutorial-steps">
          <li>
            <b>Read the landscape.</b
            ><span>Each clue narrows your search. New clues appear after a wrong guess.</span>
          </li>
          <li>
            <b>Explore without spending a guess.</b
            ><span
              >Select any province on the map or in the list. Zoom with + and −; drag to pan.</span
            >
          </li>
          <li>
            <b>Place your banner.</b
            ><span
              >Only “Place banner” spends a guess. A wrong banner points you toward the
              answer.</span
            >
          </li>
        </ol>
        <p class="note">
          Arrows use compass directions between province centers. The map is rotated; follow its
          north arrow. Keyboard: Tab to inspect, Enter to select, then Tab to Place banner.
        </p>
        <button class="primary" id="begin">
          Unfold the map <span aria-hidden="true">→</span>
        </button>`,
    );
    $('#begin').onclick = () => {
      storage.write('shogun:tutorial', 'seen');
      closeModal();
    };
  }
  function showSettings() {
    openModal(
      /* HTML */ `<span class="eyebrow">YOUR QUIET CORNER</span>
        <h2 id="modal-title">Change the light.</h2>
        <p>
          A garden inspired by Kyoto’s foothills. Choose a season, or let the scene follow your
          local calendar and clock.
        </p>
        <button class="primary" id="spring-sunrise">✿ Demonstrate Spring Sunrise</button>
        <div class="settings-grid">
          <label
            >Season<select id="season-setting">
              <option value="auto">Automatic · local calendar</option>
              <option value="spring">Spring · cherry blossoms</option>
              <option value="summer">Summer · green foliage</option>
              <option value="autumn">Autumn · red & gold</option>
              <option value="winter">Winter · frost & snow</option>
            </select></label
          ><label
            >Light<select id="time-setting">
              <option value="auto">Automatic · local time</option>
              <option value="morning">Morning · sunrise</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select></label
          ><label
            >Motion<select id="motion-setting">
              <option value="system">Follow device preference</option>
              <option value="reduce">Reduced motion</option>
            </select></label
          ><label
            >Scenery quality<select id="quality-setting">
              <option value="auto">Automatic</option>
              <option value="full">Full image</option>
              <option value="light">Lightweight</option>
            </select></label
          >
        </div>
        <p class="note">
          Illustrative Kyoto bloom window: March 25–April 10. Green foliage: April 11–September;
          autumn: October–November; bare branches: December–March 24. Actual bloom and snow vary.
          Light changes are artistic color treatments, not astronomical simulation.
        </p>`,
    );
    for (const k of Object.keys(DEFAULT_SETTINGS)) {
      $(`#${k}-setting`).value = settings[k];
      $(`#${k}-setting`).onchange = (e) => {
        settings[k] = e.target.value;
        storage.write('shogun:settings', JSON.stringify(settings));
        onSceneChange();
      };
    }
    $('#spring-sunrise').onclick = () => {
      settings.season = 'spring';
      settings.time = 'morning';
      storage.write('shogun:settings', JSON.stringify(settings));
      onSceneChange();
      closeModal();
    };
  }
  function showSources() {
    const { state, puzzle } = getGame();
    openModal(
      /* HTML */ `<span class="eyebrow">THE HISTORIAN’S NOTEBOOK</span>
        <h2 id="modal-title">Places, not prefectures.</h2>
        <p>
          Our setting is <b>circa 1450, in the Muromachi period</b>: before the Ōnin War and the
          later unification campaigns. Provinces are enduring geographical divisions, not a picture
          of clan control.
        </p>
        <h3>
          ${state.status === 'playing' ? 'Your puzzle’s sources' : 'The story of ' + esc(byId[puzzle.answer].name)}
        </h3>
        ${
          state.status === 'playing'
            ? '<p>The explanation and its source links unlock at the end of the journey, to keep the answer a mystery.</p>'
            : /* HTML */ `<p>${esc(puzzle.explanation)}</p>
                <ul class="source-list">
                  ${puzzle.sources.map((s) => /* HTML */ `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a></li>`).join('')}
                </ul>`
        }
        <h3>A carefully simplified map</h3>
        <p>
          The boundaries come from Ash Crow’s historical province map, based on work by 百楽兎,
          licensed CC BY 2.5. Labels were checked against a second labeled map, with central and
          western positions compared against a historical map hosted by the University of South
          Florida. Coastlines are simplified and are not a cadastral reconstruction of a particular
          year. Mutsu and Dewa remain undivided; Ezo and Ryūkyū are outside the playable map.
        </p>
        <p>
          Raised shading and miniature hills are decorative, not measured elevation. Generic banners
          and the red discovery seal are original game symbols, not authenticated clan emblems. The
          garden is imaginative scenery.
        </p>
        <ul class="source-list">
          <li>
            <a
              target="_blank"
              rel="noopener"
              href="https://commons.wikimedia.org/wiki/File:Provinces_of_Japan.svg"
              >Map · Ash Crow / 百楽兎 ↗</a
            >
          </li>
          <li>
            <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/2.5/"
              >Map license · CC BY 2.5 ↗</a
            >
          </li>
          <li>
            <a target="_blank" rel="noopener" href="https://maproom.org/00/05/present.php?m=0001"
              >Murdoch–Yamagata · Historical province atlas ↗</a
            >
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener"
              href="https://www.metmuseum.org/essays/muromachi-period-1392-1573"
              >The Met · Muromachi period ↗</a
            >
          </li>
        </ul>
        <h3>The daily calendar</h3>
        <p>
          Everyone receives the same puzzle on the same Japan Standard Time date. Our
          ${puzzles.length} researched journeys repeat in order every ${puzzles.length} days,
          beginning September 18, 2026. There are no generated daily clues. Practice progress is
          separate and lasts for this tab’s session.
        </p>
        <p class="note">
          Scenery: original AI-generated images with layered mist, drift, and light effects. Source
          images are 1672 × 941, not native 4K. No video generation was available. Full research
          notes, credits, and classroom instructions are included in the project’s docs folder.
        </p>`,
    );
  }

  return { showTutorial, showSettings, showSources };
}
