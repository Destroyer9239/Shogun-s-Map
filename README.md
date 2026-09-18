# The Shogun’s Map

A playable daily geography mystery set in Japan circa 1450. Explore 68 historical provinces, follow five progressive clues, and confirm a guess by placing a banner. There is no countdown.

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
- 15 researched puzzles, five clues apiece, linked explanations after completion.
- Deterministic daily date in Japan Standard Time; a clearly disclosed 15-day repeating collection.
- Local daily persistence, validation of saved data, cross-tab updates, and rollover while the page is open.
- Separate practice/presentation mode with a puzzle picker and restart. Practice is held in memory for the current tab.
- Four generated seasonal landscapes, morning/afternoon/evening/night color treatments, mist, drifting particles, gentle camera and canopy motion, banner and victory effects.
- Keyboard-accessible province list and SVG selection, zoom/pan/reset, OS and manual reduced motion, optional synthesized wind off by default.
- Mobile layout with an opening clue above the map; small image variants and graceful image/storage/clipboard fallbacks.

## Documentation

- [Classroom demonstration](docs/CLASSROOM.md)
- [Historical research and boundaries](docs/HISTORY.md)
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
src/style.css          Layout, parchment, light treatments, motion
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
npm run build
```

Browser screenshots and machine-readable test results are written under `test-results/` (ignored by Git). Rebuild optimized images with `node scripts/optimize-assets.mjs`. Rebuild map data with `npm run assets:map`; inspect the output before releasing a changed map.

## Practical limits

The scenery is **1672 × 941**, with **960 × 540** lightweight versions. The image-generation tool did not produce native 4K despite the request. The scene uses still-image layers and real-time CSS effects, not generated video. The map is a shaded vector relief illustration, not a measured 3D elevation model. Night and other lighting modes are artistic treatments of the same seasonal photograph.

Historical boundaries are a documented, simplified reconstruction from reusable cartography, not a survey of every boundary in 1450. The garden is imaginative and makes no claim to reproduce a specific medieval site. Puzzles repeat every 15 days. No observed classroom timing study has yet verified the intended two-to-four-minute average.
