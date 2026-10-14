# The Shogun’s Map

A daily geography mystery set in Japan circa 1450. Explore 68 historical provinces, follow five progressive clues, and confirm each guess by placing a banner. There is no countdown.

## Play locally

Use Node.js 22.13+ on the 22.x line, or Node.js 24+. Development and verification use Node 24.

```sh
npm ci
npm run dev
```

Open [the local game](http://127.0.0.1:5173). For a production preview, run `npm run build`, then `npm run preview` and open [port 4173](http://127.0.0.1:4173).

The `dist/` directory is a complete static website. Serve it over HTTP at the site root. No backend, account, API key, paid service, or live AI call is required. A public deployment is not included.

## Included

- 68 selectable provinces, with both Awas distinguished and medieval Mutsu and Dewa undivided.
- 15 researched puzzles with five clues, historical explanations, and source links.
- A deterministic Japan Standard Time daily puzzle, saved locally, with midnight rollover and cross-tab updates. The collection repeats every 15 days.
- Separate practice mode with a puzzle picker, session progress, and restart.
- Four seasonal landscapes, four lighting treatments, mist and particles, opening movement, animated banners, and a victory reveal.
- Keyboard selection, zoom/pan/reset, reduced motion, and optional synthesized wind.
- Responsive layouts, lightweight images, and graceful image, storage, and clipboard fallbacks.

## Project layout

```text
src/
  main.js                 Entry point and styles
  app.js                  Wire services, events, and lifecycle
  game/                   Pure rules and session/persistence coordination
  data/                   Authored puzzles and generated browser map data
  map/                    SVG provinces, camera, interaction, and banners
  scene/                  Scenery, settings, and ambient sound
  ui/                     Document template, rendering, and dialogs
  styles/                 Styles grouped by purpose; index.css defines order
  utils/                  DOM and resilient storage helpers
assets/
  source/maps/            Licensed originals and locator references
  source/scenes/          Original generated PNGs
  derived/                Intermediate cartography; never sent to players
  manifest.json           Optimized image dimensions and sizes
public/assets/            Optimized WebP scenery and original game mark
scripts/                  Reproducible processing and verification
scripts/lib/              Shared browser-test server
tests/                   Game rules, sessions, and browser flows
docs/                    Research, credits, guides, and selected previews
```

## Verify and maintain

```sh
npx playwright install chromium
npm run verify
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
- [Puzzle sources and clues](docs/PUZZLE-SOURCES.md) — contains answers
- [Adding researched puzzles](docs/ADDING-PUZZLES.md)
- [Asset credits](docs/ASSET-CREDITS.md) and [generation prompts](docs/GENERATION-PROMPTS.md)
- [Verification and remaining limitations](docs/VERIFICATION.md)

The scenery is 1672 × 941, with 960 × 540 lightweight versions; the generator did not return native 4K. Motion uses images and CSS effects, not generated video. Relief is decorative rather than measured elevation, and the historical boundaries are a documented small-scale reconstruction. The intended two-to-four-minute completion time has not been validated in a classroom study.
