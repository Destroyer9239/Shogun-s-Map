# Project handoff

Read this file at the beginning of every work session. Update it before finishing or handing off work. Continue from the recorded state rather than rereading the entire repository.

## User direction

- Use the table in the original garden photograph. Do not draw a second wooden table over it.
- Make the scene feel dimensional, with a camera arrival, an aged ink map and shaded wooden markers.
- Offer Heian, Kamakura, Muromachi and Edo journeys. Keep the 30-day cycle and progress separate for each era.
- Hide technical/status clutter in the playing view. Lighting follows the computer clock.
- Include quiet background music, placement sounds and mute/volume controls.
- Maintain this handoff file and read it each session (explicit user instruction, September 21, 2026).

## Completed implementation

- Plain JavaScript/Vite application; no framework, backend or live AI.
- `src/table.css`: original image framing, perspective paper, contact shadows, ink washes, responsive layout. Synthetic tabletop and tea/ink props removed.
- `src/map.js`, `src/markers.js`, `src/province-names.js`: Japanese province labels, Romanized labels on zoom/selection, ink-style terrain, four shaded wooden marker styles and a translucent selection preview. Markers are original historical-inspired game pieces, not authenticated replicas.
- `src/eras.js`: four 30-journey collections. Muromachi retains the original collection; the other eras combine six featured historical journeys apiece with geographical variants and different schedules. Province geometry is shared; these are not four independently reconstructed boundary maps.
- `src/main.js`: era selector, independent daily/practice progress, era-aware sharing, hidden technical labels, sound controls. Muromachi save keys remain compatible; other eras use `shogun:eras-v1:<era>:<date>`.
- `src/audio.js`: original pentatonic plucked score, wooden taps, discovery chime, music/effects switches, volume, mute and hidden-tab suspension. Click Listen to enable; no autoplay.
- `src/tutorial.js`: isolated interactive rehearsal, now explains era selection and Listen.
- Original 68-province geometry remains unchanged. Cartographic audit has 52 checked relationships.

## Verification already completed

- 16 unit/content tests passed.
- Existing 10 browser gameplay scenarios passed after era integration.
- All 120 era journeys completed in `tests/eras-e2e.mjs`; daily/practice isolation, reload and marker variants passed.
- Browser audio signal tests passed for music, separate effects, mute and hidden-tab suspension.
- Accessibility scan passed for gameplay, settings and all four tutorial steps.
- Presentation tests passed at 1440×900, 1280×720, 820×1180, 390×844 and 320×740 after fixing tablet perspective overflow.
- Production build passed earlier in this revision. The JSON import-attribute warning was corrected afterward.
- `agent-browser` native launcher fails on this Windows host with `spawn EFTYPE`; use installed Playwright Chromium for verification. Do not repeat installation attempts.

## Current status — September 21, 2026

The requested era/photographic-table revision is complete and verified. No required implementation work is pending.

Latest refinements completed:

- Full-quality scenery is the automatic default unless data saving is requested; explicit Lightweight still works.
- Terminal guesses focus and scroll the discovery result within the clue panel.
- Mobile era selector shows the full era and year.
- README, classroom, history, asset and verification docs now describe this revision. `docs/ERAS.md` records the featured historical clues and sources.
- `AGENTS.md` records the mandatory read/update handoff workflow.

Final checks on September 21:

- Production build passed without the previous JSON import warning.
- Presentation suite passed all five viewports plus camera, tutorial, skip/replay and reduced motion.
- Era suite passed all 120 journeys, independent saves/practice, reload, marker variants, actual audio signals, mute and hidden-tab suspension.
- Latest mobile and Edo victory screenshots inspected; selector is readable and the result/share action is visible in the scroll.
- `git diff --check` passed (only Git line-ending notices).
- Earlier 16 unit tests, ten gameplay scenarios and six accessibility views remain passed; no unrelated tests were repeated.

## Next session

Read this file first. Follow the user's next request; do not restart implementation or repeat completed research. The preview was still listening on port 5173 when this session finished. All changes remain uncommitted.

## Commands and artifacts

- Workspace: `C:/Users/ronan/Desktop/Shogun-s-Map`
- Preview: `http://127.0.0.1:5173/`; check whether the server survived before starting another. Start with `npm run dev -- --port 5173` if needed.
- `npm test`, `npm run test:e2e`, `npm run test:eras`, `npm run test:presentation`, `npm run test:a11y`, `npm run build`.
- Screenshots/reports under ignored `test-results/`. Era victory screenshots: `era-<id>-win.png`; responsive screenshots: `table-<width>.png`.
- Dependencies and Playwright Chromium are already installed.
- Work is uncommitted. Preserve all existing changes; do not reset the repository.

## Future options (not yet requested)

More independently researched historical clues per era; native-resolution scenery; deeper era-specific cartographic reconstruction. Do not claim these are implemented or expand scope without a reason.

## Active request — September 21, music and living map

Implemented this pass: two local licensed performance excerpts rotate automatically (Sakura koto / Kōjō no Tsuki), track skip and credits; exact clipped province selection (removed ghost counter); native themed select popups in browsers supporting appearance:base-select; era timeline; progressive ink terrain/hamlet detail; small sailboats; more detailed banners; tutorial uses the actual province geometry. No extra table was added. Music is atmospheric, not presented as era-authentic; recordings remain unmodified. Build and 16 unit tests pass; gameplay, responsive, accessibility and new music/map checks are in progress. Need inspect results, fix regressions and update this handoff before completing.

### Completed — living map and playlist

- Two local, unmodified licensed excerpts (~30s and ~42s) play sequentially and wrap: Torsodog’s Sakura Sakura koto and ContributorQ’s Kōjō no Tsuki. User-gesture start, next-track control, separate effects/music, volume, hidden-tab pause/resume, bounded error skipping. Sources/license links in Settings → Recording credits and docs/ASSET-CREDITS.md. This is not a long-form album or era-authentic repertoire. Earlier notes about a synth music score are superseded; synthesis remains for placement effects only.
- Selection is a clipped exact province path with an inside-only border; the ghost marker is removed. SVG province focus strokes are clipped too.
- All select popups use native appearance:base-select parchment styling (verified Chromium), preserving keyboard/type-ahead. Older browsers fall back to native select menus with themed options; no dropdown library needed.
- Clickable four-era timeline, dates and current-era indication. Existing separate daily/practice state remains intact.
- Zoom >=1.8 reveals additional ink hills/contours/trees; >=2.6 reveals decorative hamlets. Three folded-sail SVG boats drift offshore; routes were corrected and sampled against province geometry. Reduced-motion mode stops them. These are decorative cartography, not real surveyed sites or shipping routes.
- Refined dimensional wood/cloth markers, folded banner facets, poles, crests and shadows. No second table or new photo backdrop.
- Four-step interactive tutorial now shows the real Ōmi outline and Lake Biwa, a demo banner, compass feedback, zoom guidance and collapsible keyboard instructions. Neighbor clicks prompt the player to find Ōmi. Trimmed repeated captions.
- New `src/map-details.js`, `tests/living-map.mjs`, `npm run test:living-map`.

Verification: 16 unit tests, ten gameplay scenarios, all 120 era victories/state checks, real audio signal/mute/hidden-tab checks, five responsive widths (320–1440), opening movement checks, six accessibility views and production build passed. New living-map check passes real recording-end auto-advance, skip/pause/mute, timeline switching, keyboard menu, clipped selection, progressive zoom and offshore boat extents. Final tutorial spacing and label strokes were refined after screenshot review; final accessibility recheck passed with zero violations in all six views. Current screenshots: test-results/living-map-selection.png, living-map-detail.png, themed-era-menu.png, tutorial-real-map.png. Read this section first next session. All work remains uncommitted. No unfinished implementation planned; follow the next user request.

## September 23 — active zoom, Sengoku and living scenery revision

Current implementation: SVG viewBox zoom (up to 12x, pointer anchoring, adaptive text/marker sizing), province focus outline override, fullscreen map with clue/place controls and fallback, Sengoku 1565 collection, new Kevin MacLeod instrumental playlist (Ishikari Lore / Finding Movement, CC BY4), local-clock night/evening grading with moon/fireflies, schematic era road corridors and packhorses at close zoom, SVG sailing and dock/trade cycle. New src/journeys.js. Build passed. Verification and visual review are in progress. Must update license docs, tests affected by new zoom/music/era count, check fullscreen rendering and animation routes before completion. Roads are approximate province-level corridors, not surveyed routes. Preserve previous work.

### September 23 — completed implementation and verification

Read this latest section first next session. The user's attached screenshot showed a rectangular browser focus ring on Shimotsuke; SVG province `:focus` and `:focus-visible` now explicitly suppress CSS/UA outlines and preserve clipped province-shaped focus strokes.

- Zoom now changes the SVG viewBox, up to **12x**, with pointer anchoring, pan and reset. Text uses regular-sized glyphs positioned in map coordinates; label collision suppression prioritizes the selected province. Marker and decorative detail sizes adapt. Removed the CSS perspective/filter rasterization responsible for blurred text, using a slight affine paper tilt and tighter contact shadows on the original photographic tabletop. This is still the same background table, not a second table.
- Fullscreen map includes the current clue, zoom controls and Place banner. Native Fullscreen API with fixed-layout fallback; Escape exits fallback. Outside controls become inert while expanded. ResizeObserver recalculates label scale on resize/fullscreen.
- **Sengoku (1565)** added, conventional c.1467–1600 timeline span explicitly overlapping late Muromachi. Thirty distinct destinations; seven featured historical clues (including Okehazama and Asakura Ichijōdani) plus geographical days. Separate saves/practice. All five eras share provincial geometry; no clan control simulation.
- At >=4x zoom, era-specific schematic road corridors and moving packhorse caravans appear. `src/journeys.js` holds routes and vignettes. Lines connect province anchors, clipped to land; not surveyed road alignments. Field notes and docs/ERAS.md explain scope and cite JNTO / National Museum of Japanese History.
- Three ships travel across the map. A distinct merchant vessel approaches a south-coast Kii dock, stays while cargo appears, then leaves; 80-second repeat. SVG motion pauses for hidden tabs and reduced motion. All sailing centerlines sampled against actual land paths; no crossings. Dock is decorative, not a named historical port.
- Automatic computer-clock scene lighting remains minute-updated and updates on tab resume: 05–11 morning, 11–17 afternoon, 17–20 evening, otherwise night. Stronger evening/night grading, shaded moon, animated fireflies. Existing photos are graded, not new actual night photographs; no geolocation/sunset service. Reduced motion suppresses fireflies.
- Replaced active short music clips with **Ishikari Lore (2:44)** and **Finding Movement (1:56)**, Kevin MacLeod, CC BY4.0. Full unmodified local MP3s (~11MB combined), automatic sequence, next, mute/volume and separate placement sounds. Contemporary koto/flute/strings compositions, not claimed historical recordings. Visible/source/license credits updated. Old .ogg assets remain available but inactive.
- Markers have lacquered/brass-toned bases, engraved highlights and era-specific original crests; not replicas of actual clan emblems. Simplified settings/transition copy.

Checks this turn: production build and 16 unit tests passed; ten gameplay scenarios passed; five responsive sizes and intro/replay/reduced-motion checks passed; six standard accessibility views passed; new full-screen axe check passed. `npm run test:living-map` verifies real new-track auto-advance, mute/pause and keyboard menus. `npm run test:exploration` verifies 12x zoom/focus, fullscreen guessing and native/fallback exit, era roads, ship movement/docking/unloading/departure, route water checks, hidden/reduced motion, local evening/night changes and mobile fullscreen. All passed. Final 150-journey suite passed, including actual music signal, separate marker sounds, mute and hidden-tab audio suspension.

Screenshots: test-results/september-zoom.png (improved label rendering); exploration-fullscreen.png, exploration-night.png, exploration-evening.png, exploration-mobile.png. Earlier screenshots may predate final label collision handling. Temporary inspect scripts removed. `npm run test:exploration` is the new focused regression command. No new dependencies or plugin installs. Work remains uncommitted; preserve it. No further feature work planned unless the user asks. Known limits: illustrative roads/traffic, shared borders, clock-hour lighting rather than astronomical sunrise/sunset, and graded existing photo assets.

Final verification note: the first parallel full-suite rerun exceeded the old 5-second audio-start threshold during full MP3 decoding. A focused real-analyser check confirmed both running playback and nonzero samples; the era suite now allows 20 seconds for cold audio startup and passed in full. A reduced-motion test initially checked before the browser dispatched its media-query change event; it now polls for the resulting state and passes. Native and fallback fullscreen, including Escape fallback exit, passed on the final exploration run. Final production build and git diff --check passed (only existing Git CRLF notices). No unfinished work remains for this request.

## October 13, 2026 — GitHub publication

User requested committing and pushing all completed project work to GitHub. Consolidated the tabletop presentation, five-era/150-journey collections, 12x zoom and fullscreen, living-map traffic, local-clock scenery, licensed soundtrack, tests and documentation into the current `main` branch. Target: `origin/main` at https://github.com/Destroyer9239/Shogun-s-Map . The remote was fetched and had no intervening changes. Fresh verification: all 16 unit tests, production build and git diff --check passed. Browser suites remain documented above; no gameplay code changed during publication. Generated builds, node_modules and screenshots remain ignored. Earlier “uncommitted” notes describe the previous sessions; use Git status/log for current commit and push state. No pending implementation work.

## October 13, 2026 — merge of the refactor and the exploration edition

Read this section first. Two parallel lines of work had rewritten the same files and the repository
was left mid-merge with 14 conflicts, including four files deleted on one side and rewritten on the
other. The user chose to keep the refactored architecture and port the exploration edition into it.
That is now done; nothing was discarded from either side.

What moved where:

- `src/engine.js` → `src/game/engine.js` (era-aware `storageKey`, `shareText`, `1450-v2-30`).
- `src/puzzles.js` → `src/data/puzzles.js` (all 30 journeys; values byte-identical to the edition).
- `src/eras.js` → `src/data/eras.js`; `src/province-names.js` → `src/data/province-names.js`.
- `src/map.js` → `src/map/create-map.js`; `markers.js`, `map-details.js`, `journeys.js` → `src/map/`.
- `src/audio.js` → `src/scene/audio.js`; `src/environment.js` → `src/scene/environment.js`.
- `src/tutorial.js` → `src/ui/tutorial.js`; `src/table.css` → `src/styles/table.css`, imported last
  from `src/styles/index.css` so it still overrides the base layers.
- The era/daily/practice state machine from the old `main.js` now lives in `src/game/session.js`
  (DOM-free); its view code is split across `src/ui/app-template.js`, `render.js`, and `dialogs.js`;
  wiring, fullscreen, and the opening camera live in `src/app.js`.

Deliberate changes made while merging:

- `dispose()` added to the map, scenery, soundscape, and controller, so observers, media listeners,
  and the audio context are released on hot replacement. Nothing else about their behavior changed.
- `time` removed from stored settings; lighting follows the computer clock only.
- JSON imports now carry `with { type: 'json' }` so the Node test runner can load the data modules.
- `agent-browser` dropped from devDependencies; it was unused in code and its launcher fails here.
- The four browser suites from the edition now start and stop their own Vite server through
  `scripts/lib/test-server.mjs` instead of expecting a dev server on port 5173.

Verification run against the merged tree, all passing: `npm run verify` (lint, format, 31 unit tests,
production build, 14 browser scenarios, seven axe views), `npm run test:eras` (all 150 journeys,
marker styles, real audio signal, mute, hidden-tab suspension), `npm run test:exploration`,
`npm run test:living-map`, `npm run test:presentation` (five viewports plus camera/skip/replay).
Zero WCAG A/AA violations. `docs/PUZZLE-SOURCES.md` was regenerated with `npm run docs:sources`;
`docs/VERIFICATION.md` and the README were rewritten to describe the merged state.

New regression coverage added for the merged seam: per-era daily and practice isolation, saved-era
restoration, rejection of unknown eras, cross-tab updates scoped to the current era, legacy-save
adoption only where a date keeps the same destination, and a browser scenario that switches era and
reloads.

Next session: the merge is complete and committed; there is no pending implementation work from it.
The pasted six-stage visual-overhaul brief describes work this edition already contains (see the
September 21 and September 23 sections above) — confirm with the user what remains wanted before
starting new feature work, rather than rebuilding it.

## December 27, 2026 — GitHub Pages

The game can now be served from a folder as well as a site root. `src/utils/asset-url.js` builds every public file path from Vite's `BASE_URL`, and `vite.config.js` uses `base: './'`. `.github/workflows/pages.yml` publishes `main`. It needs Settings → Pages → Source set to GitHub Actions once, before the first run. Verification results are in the pull request. The README now shows a preview image.
