# Verification and limitations

Verified October 13, 2026 (America/Phoenix), using Node.js 24.14.0, Vite 8.3.4, and Playwright
Chromium on Windows. This revision merges the five-era exploration edition onto the refactored
module layout, so every suite below was re-run against the merged tree rather than carried over.

## Results

- `npm run verify`: lint, formatting, 31 unit/session/era tests, production build, 14 browser flow
  groups, and seven accessibility scans passed.
- `npm test`: 31 tests. Engine and content coverage includes 30 distinct answers, the 30-date
  rotation, all eight bearings, exact calendar boundaries, malformed saves, and per-era save
  namespaces. Session coverage includes blocked storage across dates, stale selections at midnight,
  cross-tab reconciliation, every practice answer, invalid settings, locked clues, per-era daily and
  practice isolation, and legacy-save adoption. Era coverage checks that each of the five
  collections holds 30 distinct destinations with era-safe dates and sources.
- `npm run test:e2e`: 14 browser scenarios. Covers the interactive four-step tutorial and source
  spoiler protection; free pointer and keyboard inspection; confirmation, wrong guesses, duplicate
  prevention, compass feedback, wins and losses; refresh persistence; JST rollover and the
  next-cycle rollover on day 31; practice switching and restarting across all 30 journeys; every
  seasonal selector, clock-driven lighting, reduced motion and sound; phone, tablet and laptop
  layouts; image, storage and clipboard fallbacks; viewBox drag/zoom/reset; stable banner and
  victory elements; progress synchronization across tabs; legacy-save carry-forward; and per-era
  daily isolation.
- `npm run test:eras`: all 150 era journeys completed. Era save/practice isolation, reload, period
  marker styles, and actual Web Audio output passed, including mute, separate effects, and
  hidden-tab suspension.
- `npm run test:exploration`: 12x viewBox zoom, province-shaped focus, fullscreen gameplay and its
  accessibility scan, native and fallback fullscreen exit, per-era roads, ship routes and docking,
  motion preferences, local evening/night grading, and mobile fullscreen passed.
- `npm run test:living-map`: era timeline, clipped selection, progressive zoom detail, keyboard
  menus, real end-of-track playlist advance, skip, music pause and mute passed.
- `npm run test:presentation`: alignment and overflow checked at 1440 x 900, 1280 x 720, 820 x 1180,
  390 x 844, and 320 x 740, plus camera arrival, tutorial sequencing, skip, replay, and reduced
  motion.
- `npm run test:a11y`: axe found zero WCAG A/AA violations in all four tutorial steps, the desktop
  game, settings, and the mobile layout. This is automated evidence, not a claim of complete
  accessibility certification.
- `docs/map-audit.json` records 68 interior anchors and positive boundary-proximity evidence for all
  52 explicitly used neighbor relationships; a unit test asserts this on every run. Province
  geometry was unchanged by this merge, so `npm run assets:map` was not re-run.

Machine-readable results and screenshots are written to ignored `test-results/`. Selected previews
are retained in `docs/previews/`. The GitHub workflow runs the same verification after a push; that
hosted CI run has not been observed locally.

## Merge verification

The refactored architecture and the exploration edition were developed in parallel and rewrote the
same files. The merge keeps the module layout and tooling, and ports the era, audio, zoom, journey,
and tutorial work into it. Equivalence was checked directly where it mattered: the merged
`src/data/puzzles.js` is byte-identical in value to the 30-journey collection, and merged
`storageKey`, `shareText`, and `COLLECTION_VERSION` outputs were compared against the pre-merge
implementations before the old modules were removed.

Two behaviors changed deliberately during the merge. The map, scenery, soundscape, and controller
now expose `dispose()` so observers, media listeners, and the audio context are released on hot
replacement; and lighting is no longer a stored preference, so a saved `time` value is ignored.

## Cleanup and efficiency

The controller is separated into game sessions, UI rendering, dialogs, the tutorial, map
interaction, markers, journeys, scenery, soundscape, and storage. Formatting, linting, architectural
notes, and reproducible asset commands make future changes easier to review.

Research geometry and source IDs stay in `assets/derived/`; only necessary map data reaches the
browser. Production JavaScript is approximately 127 KB (48 KB gzip) and the CSS approximately 49 KB
(13 KB gzip). That is larger than the 84 KB measured before this edition, and the growth is the era
collections, markers, journeys, map vignettes, and tutorial rather than tooling. These are build
sizes, not measured frame-rate claims. The two music files are about 11 MB combined and are fetched
only after a viewer selects Listen.

The game loads one active seasonal image, with lightweight variants on request or under data saving.
Banner markup and completed-result panels are preserved when their data has not changed, and banners
are keyed so unchanged markers are not re-dropped. Scenery request tokens prevent stale image loads.
SVG animation pauses for hidden tabs and reduced motion. Decorative terrain, hamlets, roads, and
caravans are revealed by zoom thresholds rather than drawn at every scale. Original scene
dimensions, all 150 journeys, all 68 provinces, the schedule, and saved-game keys are retained.

## Remaining limits

- Source backgrounds are **1672 x 941**, not native 4K. Lightweight images are **960 x 540**. The
  generator returned smaller images than requested; no upscaled image is claimed as native 4K.
- Depth comes from camera framing of the original photograph, an affine paper tilt, contact shadows,
  and shaded wooden markers. No second table is drawn. This is not a WebGL world or a measured
  terrain model. Relief is decorative SVG shading, not measured 3D elevation.
- Night and evening are artistic gradings of the same seasonal photographs, driven by clock hours
  rather than astronomical sunrise and sunset. There is no geolocation or weather service.
- Road corridors are approximate province-level connections, not surveyed road alignments. Sailing,
  docking, and caravan scenes are decorative; the Kii dock is not a named historical port. Scope and
  uncertainty are documented in [ERAS.md](ERAS.md).
- The five ages share one provincial outline. Clue collections, schedules, palettes, and markers
  vary, but these are not five independently reconstructed boundary maps, and they do not model
  changing clan control. Sengoku overlaps late Muromachi by convention.
- Muromachi retains the original 15 researched journeys; journeys 16-30 teach map reading from the
  bundled cartography. The other four ages pair six or seven featured historical journeys each with
  geographical variants, so this is not 150 independent historical investigations.
- Music is contemporary instrumental work used under CC BY 4.0, not era-authentic repertoire or a
  historical recording. Marker sounds are original Web Audio synthesis.
- Each collection repeats every 30 days. Extending the deployed schedule requires deliberate
  versioning, documented in [Adding puzzles](ADDING-PUZZLES.md).
- The intended two-to-four-minute completion time has not been measured with a classroom group.
- Local saves depend on the browser and device. Blocked storage retains progress only while the tab
  stays open. Practice is intentionally session-only. Perfectly simultaneous guesses in two tabs are
  not transactionally locked.
- Browser automation was run in Chromium. The build preserves the Chrome 107, Edge 107, Firefox 104,
  and Safari 16 target, but physical-device testing and separate Firefox/Safari runs have not been
  performed.
- Automated accessibility checks do not replace screen-reader user testing.
- A working local preview is provided; no public deployment is claimed.
- The `agent-browser` native launcher fails with `spawn EFTYPE` on this Windows host; Playwright
  Chromium provides all browser checks and screenshots. The dependency has been removed.
