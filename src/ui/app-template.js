import { assetUrl } from '../utils/asset-url.js';

// Static document structure; dynamic game state is rendered separately.
export function appTemplate({ provinces, puzzles, eras, storageAvailable }) {
  return /* HTML */ `
    <div class="environment" aria-hidden="true">
      <div id="landscape"></div>
      <div class="light-wash"></div>
      <div class="mist mist-one"></div>
      <div class="mist mist-two"></div>
      <div id="particles"></div>
    </div>
    <a class="skip-link" href="#province-picker">Skip to province selection</a>
    <header class="masthead">
      <a class="brand" href="${assetUrl('')}" aria-label="The Shogun’s Map home"
        ><img src="${assetUrl('assets/seal.svg')}" alt="" />
        <div>
          <h1>The Shogun’s Map</h1>
          <span>A JOURNEY THROUGH JAPAN</span>
        </div></a
      >
      <nav aria-label="Game controls">
        <button id="sound" class="round" aria-label="Enable music and sounds" aria-pressed="false">
          ♫<span class="sound-label">Listen</span></button
        ><button id="scene-button" class="round" aria-label="Scene settings">☼</button
        ><button id="help" class="round" aria-label="How to play">?</button
        ><button id="about" class="text-button">
          Field notes <span aria-hidden="true">↗</span>
        </button>
      </nav>
    </header>
    <div class="scene-caption" role="region" aria-label="Historical period">
      <span class="era-glyph" id="era-glyph" aria-hidden="true"></span>
      <div class="era-choice">
        <label for="era-picker">CHOOSE YOUR AGE</label
        ><select id="era-picker" aria-label="Historical era">
          ${eras
            .map((era) => /* HTML */ `<option value="${era.id}">${era.name} · ${era.year}</option>`)
            .join('')}
        </select>
        <p id="era-caption"></p>
      </div>
      <nav class="era-timeline" aria-label="Timeline of playable eras">
        ${eras
          .map(
            (era) =>
              /* HTML */ `<button
                data-era-choice="${era.id}"
                aria-label="Travel to ${era.name}, ${era.years}"
              >
                <span class="timeline-dot"></span><span>${era.name}</span
                ><small>${era.years}</small>
              </button>`,
          )
          .join('')}
      </nav>
    </div>
    <main id="table-scene">
      <div class="journey-bar">
        <div class="mode-tabs" aria-label="Game mode">
          <button id="daily-mode" class="active" aria-pressed="true">Daily journey</button
          ><button id="practice-mode" aria-pressed="false">Practice</button>
        </div>
        <div class="journey-meta">
          <span id="journey-number"></span><span id="puzzle-date"></span>
        </div>
      </div>
      <p id="mobile-clue" class="mobile-clue"></p>
      <div class="game-table">
        <section class="parchment" aria-label="Interactive province map">
          <div class="paper-grain" aria-hidden="true"></div>
          <div class="map-heading">
            <div>
              <span class="eyebrow">THE SIXTY-EIGHT PROVINCES</span>
              <h2 aria-label="Map of Japan">
                <span class="map-calligraphy" lang="ja">日本國圖</span
                ><span id="map-year">circa 1450</span>
              </h2>
            </div>
            <span class="map-era" id="map-era"></span>
          </div>
          <div class="compass" aria-label="North is toward the upper right on this rotated map">
            <span>北</span
            ><svg viewBox="0 0 64 64" aria-hidden="true">
              <path
                d="M32 5 39 29 59 32 39 36 32 59 25 36 5 32 25 29Z"
                fill="none"
                stroke="currentColor"
              />
              <path d="M32 5 39 29 32 32Z" fill="currentColor" />
              <circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" opacity=".4" />
            </svg>
          </div>
          <p id="fullscreen-clue" class="fullscreen-clue"></p>
          <div id="map-host"></div>
          <div id="map-hover" aria-live="off">Explore the provinces</div>
          <div class="map-toolbar">
            <label><input id="names" type="checkbox" checked /> Names</label
            ><button id="fullscreen-place" disabled>Place banner</button>
            <div class="map-view-actions">
              <button id="fullscreen-map" aria-label="Expand map" title="Expand map">⛶</button
              ><output id="zoom-level" aria-label="Map zoom">1.0×</output>
            </div>
            <div class="zoom-controls">
              <button id="zoom-out" aria-label="Zoom out">−</button
              ><button id="reset-view" aria-label="Reset map view">Reset</button
              ><button id="zoom-in" aria-label="Zoom in">+</button>
            </div>
          </div>
          <div class="map-footnote">
            <span>Inspect freely. Place a banner when you’re ready.</span
            ><button id="map-notes">About this map</button>
          </div>
        </section>
        <aside class="clue-scroll" aria-label="Clues and guesses">
          <div class="scroll-cap" aria-hidden="true"></div>
          <div class="scroll-content">
            <div class="clue-top">
              <span class="eyebrow" id="journey-label">TODAY’S JOURNEY</span
              ><span class="tiny-seal" aria-hidden="true">探</span>
            </div>
            <div id="practice-controls" hidden>
              <label for="practice-puzzle">Practice journey</label
              ><select id="practice-puzzle">
                ${puzzles.map((p, i) => /* HTML */ `<option value="${i}">${String(i + 1).padStart(2, '0')} · ${p.title}</option>`).join('')}</select
              ><button id="restart-practice" class="text-button">Start this practice again</button>
            </div>
            <h2 id="puzzle-title"></h2>
            <p class="intro">Five markers. One hidden province.</p>
            <div id="clue-region">
              <div class="clue-counter">
                <span id="clue-label">CLUE 01</span>
                <div id="clue-dots" aria-label="Revealed clues"></div>
              </div>
              <p id="clue-text"></p>
            </div>
            <div class="guess-count">
              <span id="remaining"></span><span id="banner-count" aria-hidden="true"></span>
            </div>
            <ol id="guess-history" aria-label="Guess history"></ol>
            <div id="selection-controls">
              <label for="province-picker">Your destination</label
              ><select id="province-picker">
                <option value="">Choose a province…</option>
                ${[...provinces]
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((p) => /* HTML */ `<option value="${p.id}">${p.name}</option>`)
                  .join('')}
              </select>
              <p id="selection-hint">Choose on the map or below.</p>
              <button id="place-banner" class="primary" disabled>
                <span aria-hidden="true">⚑</span> Place banner
              </button>
            </div>
            <div id="result" hidden></div>
            <p id="feedback" role="status" aria-live="polite"></p>
            <p id="save-status" class="sr-only">
              ${storageAvailable ? 'Daily progress saved on this device' : 'Saving unavailable · keep this tab open'}
            </p>
          </div>
          <div class="scroll-cap bottom" aria-hidden="true"></div>
        </aside>
      </div>
      <footer>
        <button id="scene-footer">
          <span class="scene-dot"></span><span id="scene-label"></span></button
        ><span id="asset-status"></span><button id="sources-footer">History & sources</button>
      </footer>
    </main>
    <button id="skip-intro" class="skip-intro">Skip opening movement</button>
    <dialog id="modal" aria-labelledby="modal-title">
      <button class="close-modal" aria-label="Close dialog">×</button>
      <div id="modal-content"></div>
    </dialog>
  `;
}
