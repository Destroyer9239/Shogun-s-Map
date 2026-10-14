# The Shogun’s Map

A playable daily geography mystery across Heian (1150), Kamakura (1300), Muromachi (1450), and Edo (1700) Japan. Explore 68 historical provinces, follow five progressive clues, and confirm a guess by placing a banner. There is no countdown.

## Play locally

Requires Node.js 20.19+ or 22.12+ (developed with Node 24).

```powershell
npm install
npm run dev -- --port 5173
```

Open **http://127.0.0.1:5173/**. The development preview is already running in the delivery session. Closing that session may stop it; the commands above restart it.

For a production build:

```powershell
npm run build
npm run preview -- --port 4173
```

Open http://127.0.0.1:4173/. `dist/` is a complete static website that can be served by a static host. Use an HTTP server, not a double-clicked `file://` page. No backend, accounts, API keys, paid services, or live AI calls are required.

This delivery provides a local preview. No public deployment has been created and no GitHub changes have been pushed.

## Included

- 68 independently selectable provinces, both Awa provinces distinguished, undivided medieval Mutsu and Dewa.
- Four collections of 30 journeys, mixing historical clues and map-reading variants, with five clues and linked explanations per journey.
- Deterministic daily date in Japan Standard Time; a clearly disclosed 30-day repeating collection.
- Local daily persistence, validation of saved data, cross-tab updates, and rollover while the page is open.
- Separate practice/presentation mode with a puzzle picker and restart. Practice is held in memory for the current tab.
- An ink-and-wash map resting on the table in the original garden photograph, with perspective paper, Japanese labels, shaded wooden markers and a skippable camera arrival.
- An interactive four-step tutorial with a separate practice banner, available again from Help.
- Four generated seasonal landscapes, automatic local-clock morning/afternoon/evening/night color treatments, mist, drifting particles, gentle camera and canopy motion, banner and victory effects.
- Keyboard-accessible province list and SVG selection, zoom/pan/reset, OS and manual reduced motion, a rotating licensed music playlist and original marker sounds, off until Listen is selected, with separate controls and volume.
- Mobile layout with an opening clue above the map; small image variants and graceful image/storage/clipboard fallbacks.

## Documentation

- [Classroom demonstration](docs/CLASSROOM.md)
- [Historical research and boundaries](docs/HISTORY.md)
- [Era collections and evidence](docs/ERAS.md) **contains answers**
- [Puzzle sources and evidence](docs/PUZZLE-SOURCES.md) **contains answers**
- [Adding puzzles](docs/ADDING-PUZZLES.md)
- [Asset credits and dimensions](docs/ASSET-CREDITS.md)
- [Generation prompts](docs/GENERATION-PROMPTS.md)
- [Verification and limitations](docs/VERIFICATION.md)

## Project layout

```text
src/engine.js          Pure date, state, guess, bearing, and sharing logic
src/puzzles.js         Authored puzzle collection and individual sources
src/provinces.json     Historical vector paths, display paths, interior anchors
src/waters.json        Source map lake/water geometry
src/map.js             SVG map interaction and banners
src/environment.js     Scene loading, seasonal defaults, ambient sound
src/main.js            Accessible game interface and persistence
src/style.css          Base layout, parchment, light treatments
src/table.css          Photographic scene integration, paper perspective and motion
src/eras.js            Era definitions, schedules and historical clue variants
src/audio.js           Recorded playlist, marker sounds, mute and volume
src/markers.js         Shaded wooden game markers
src/province-names.js  Japanese province labels
src/tutorial.js        Isolated interactive onboarding
assets/source/         Original scene PNGs and map research sources
assets/manifest.json   Actual optimized dimensions and byte sizes
public/assets/        Optimized WebP images and original seal artwork
scripts/              Reproducible asset/map processing and verification
tests/                Engine and browser gameplay tests
docs/                 Credits, historical notes, guides, selected previews
```

## Verify

Keep the development server running for browser tests.

```powershell
npm test
npx playwright install chromium
npm run test:e2e
npm run test:a11y
npm run test:presentation
npm run test:eras
npm run build
```

Browser screenshots and machine-readable test results are written under `test-results/` (ignored by Git). Rebuild optimized images with `node scripts/optimize-assets.mjs`. Rebuild map data with `npm run assets:map`; inspect the output before releasing a changed map.

## Practical limits

The scenery is **1672 × 941**, with **960 × 540** lightweight versions. The image-generation tool did not produce native 4K despite the request. The scene uses still-image layers and real-time CSS effects, not generated video. The map is a playable ink-style vector illustration. Perspective and shaded markers create depth; it is not a WebGL world or a measured terrain model. Night and other lighting modes are artistic treatments of the same seasonal photograph.

Historical boundaries are a documented, simplified reconstruction from reusable cartography, not a survey of every boundary in 1450. The garden is imaginative and makes no claim to reproduce a specific medieval site. Puzzles repeat every 30 days. No observed classroom timing study has yet verified the intended two-to-four-minute average.

## Thirty-day collection release

The expanded collection uses save namespace `1450-v2-30` and retains the September 18, 2026 epoch. This is an explicit collection reset: old `1450-v1` saves remain on the device. A save carries forward only when its date still maps to the same province; dates assigned a different province start fresh. The first 15 journeys are retained; journeys 16–30 add map-reading destinations. Lighting always follows the computer’s local clock; old manual light settings are ignored. Daily puzzle dates still use Japan Standard Time.

## Era edition

Choose an age above the map. Each age keeps independent daily and practice progress. Muromachi retains the `1450-v2-30` save namespace; other ages use `shogun:eras-v1:<era>:<date>`. Province geometry is shared, while clue collections, schedules, palettes and markers vary. The other three collections each include six featured historical journeys plus geographical variants; they are not 150 wholly independent historical investigations.

Read and update [handoff.md](handoff.md) when continuing development.


September 23 exploration update: redraw-based SVG zoom up to 12x with collision-managed labels, fullscreen map play, Sengoku (1565), local-clock moonlight/fireflies, longer licensed instrumental tracks, era-specific schematic road overlays, packhorse caravans and sailing/docking vignettes. `npm run test:exploration` verifies these flows. Historical scope and route limitations are documented in `docs/ERAS.md`; soundtrack attribution is in `docs/ASSET-CREDITS.md` and the in-game sound preferences.
