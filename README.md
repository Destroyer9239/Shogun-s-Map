# The Shogun’s Map

A playable daily geography mystery across five ages of Japan: Heian (1150), Kamakura (1300), Muromachi (1450), Sengoku (1565), and Edo (1700). Explore 68 historical provinces, follow five progressive clues, and confirm each guess by placing a banner. There is no countdown.

![The game's map on a garden table in spring](docs/previews/spring-desktop.png)

## Play locally

Use Node.js 22.13+ on the 22.x line, or Node.js 24+. Development and verification use Node 24.

```sh
npm ci
npm run dev
```

Open [the local game](http://127.0.0.1:5173). For a production preview, run `npm run build`, then `npm run preview` and open [port 4173](http://127.0.0.1:4173).

The `dist/` directory is a complete static website. Serve it over HTTP from a site root or any folder; `.github/workflows/pages.yml` publishes it to GitHub Pages. No backend, account, API key, paid service, or live AI call is required. A public deployment is not included.

## Included

- 68 independently selectable provinces, both Awa provinces distinguished, and undivided medieval Mutsu and Dewa.
- Five collections of 30 journeys, mixing researched historical clues with map-reading variants; five clues, an explanation, and source links per journey.
- A deterministic Japan Standard Time daily puzzle, saved locally, with midnight rollover and cross-tab updates. Each collection repeats every 30 days.
- Separate practice mode with a puzzle picker, per-era session progress, and restart. Practice is held in memory for the current tab.
- An ink-and-wash map resting on the table in the original garden photograph, with perspective paper, Japanese labels, shaded wooden markers, and a skippable camera arrival.
- Redraw-based SVG zoom to 12x with pointer anchoring, collision-managed labels, progressive terrain detail, and a fullscreen map that keeps the current clue and Place banner.
- Era-specific schematic road corridors, packhorse caravans, and sailing and dock vignettes that appear as you zoom in.
- An interactive four-step tutorial with its own practice banner, available again from Help.
- Four generated seasonal landscapes, automatic local-clock morning/afternoon/evening/night treatments, moonlight and fireflies, mist, drifting particles, banner and victory effects.
- Keyboard-accessible province list and SVG selection, zoom/pan/reset, OS and manual reduced motion, a rotating licensed music playlist and original marker sounds — off until Listen is selected — with separate controls and volume.
- Responsive layouts with an opening clue above the map on mobile, lightweight images, and graceful image, storage, and clipboard fallbacks.

## Project layout

```text
src/
  main.js                 Entry point and styles
  app.js                  Wire services, events, and lifecycle
  game/                   Pure rules and session/persistence coordination
  data/                   Authored puzzles, era collections, and generated map data
  map/                    SVG provinces, camera, interaction, markers, and journeys
  scene/                  Scenery, settings, and the music/effects soundscape
  ui/                     Document template, rendering, dialogs, and tutorial
  styles/                 Styles grouped by purpose; index.css defines order
  utils/                  DOM and resilient storage helpers
assets/
  source/maps/            Licensed originals and locator references
  source/scenes/          Original generated PNGs
  derived/                Intermediate cartography; never sent to players
  manifest.json           Optimized image dimensions and sizes
public/assets/            Optimized WebP scenery, music, and original game mark
scripts/                  Reproducible processing and verification
scripts/lib/              Shared browser-test server
tests/                   Game rules, sessions, and browser flows
docs/                    Research, credits, guides, and selected previews
```

## Verify and maintain

```sh
npx playwright install chromium
npm run verify
npm run test:eras
npm run test:exploration
npm run test:living-map
npm run test:presentation
```

Verification runs lint, formatting, unit tests, a production build, browser gameplay, and accessibility scans. Browser suites start and stop their own servers. Reports and screenshots go to ignored `test-results/`.

| Command                 | Purpose                                                  |
| ----------------------- | -------------------------------------------------------- |
| `npm run format`        | Apply consistent formatting                              |
| `npm test`              | Test game rules and sessions                             |
| `npm run test:e2e`      | Exercise the game against a temporary development server |
| `npm run test:a11y`     | Scan tutorial, game, settings, and mobile accessibility  |
| `npm run test:visual`   | Capture desktop and mobile previews                      |
| `npm run assets:map`    | Rebuild and audit map data from retained SVG sources     |
| `npm run assets:images` | Encode scene variants and update the image manifest      |
| `npm run docs:sources`  | Regenerate the puzzle source guide                       |

## Guides

- [Developer architecture and maintenance](docs/DEVELOPMENT.md)
- [Classroom demonstration](docs/CLASSROOM.md)
- [Historical scope and boundaries](docs/HISTORY.md)
- [Era collections and evidence](docs/ERAS.md) — contains answers
- [Puzzle sources and clues](docs/PUZZLE-SOURCES.md) — contains answers
- [Adding researched puzzles](docs/ADDING-PUZZLES.md)
- [Asset credits](docs/ASSET-CREDITS.md) and [generation prompts](docs/GENERATION-PROMPTS.md)
- [Verification and remaining limitations](docs/VERIFICATION.md)

The scenery is 1672 x 941, with 960 x 540 lightweight versions; the generator did not return native 4K. Motion uses still-image layers and real-time CSS effects, not generated video. The map is a playable ink-style vector illustration: perspective and shaded markers create depth, but it is not a WebGL world or a measured terrain model. Night and other lighting modes are artistic treatments of the same seasonal photograph. Relief is decorative rather than measured elevation, and the historical boundaries are a documented small-scale reconstruction. The intended two-to-four-minute completion time has not been validated in a classroom study.

## Thirty-day collection release

The expanded collection uses save namespace `1450-v2-30` and retains the September 18, 2026 epoch. This is an explicit collection reset: old `1450-v1` saves remain on the device. A save carries forward only when its date still maps to the same province; dates assigned a different province start fresh. The first 15 journeys are retained; journeys 16-30 add map-reading destinations. Lighting always follows the computer's local clock; old manual light settings are ignored. Daily puzzle dates still use Japan Standard Time.

## Era edition

Choose an age above the map. Each age keeps independent daily and practice progress. Muromachi retains the `1450-v2-30` save namespace; other ages use `shogun:eras-v1:<era>:<date>`. Province geometry is shared, while clue collections, schedules, palettes, and markers vary. The four non-Muromachi collections each include six or seven featured historical journeys plus geographical variants; they are not 150 wholly independent historical investigations. Sengoku overlaps late Muromachi, and its dates mark a conventional span.

Schematic road corridors follow province-level geography, not surveyed road alignments, and the sailing, docking, and caravan scenes are decorative. Historical scope and route limitations are documented in `docs/ERAS.md`; soundtrack attribution is in `docs/ASSET-CREDITS.md` and the in-game sound preferences.

Read and update [handoff.md](handoff.md) when continuing development.
