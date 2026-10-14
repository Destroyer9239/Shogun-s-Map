# Photographic table and era edition: verification

Verified locally on September 21, 2026 using Chromium through Playwright.

- `npm test`: 16 passing engine/content tests, including 30 distinct answers, 30-date rotation, save validation and seasonal clock boundaries.
- `npm run test:e2e`: 10 passing browser scenarios. Covers the interactive tutorial, keyboard selection, wrong/duplicate guesses, win/loss, daily persistence, practice isolation, date rollover, automatic local lighting, image/storage/clipboard fallbacks, and compatible legacy saves.
- `npm run test:presentation`: all 30 puzzles completed in practice; alignment and overflow checked at 1440×900, 1280×720, 820×1180, 390×844 and 320×740. Checks camera arrival, delayed tutorial, skip, replay and reduced motion. Screenshots are in `test-results/`.
- `npm run test:a11y`: no automated WCAG A/AA violations in gameplay, settings or the four tutorial steps.
- `npm run test:eras`: all 120 era journeys completed. Era save/practice isolation, reload, marker styles and actual Web Audio output passed, including mute, separate effects and hidden-tab suspension.
- `npm run build`: production build succeeds without import-attribute warnings.
- `node scripts/audit-map.mjs`: 68 interior anchors and positive boundary-proximity evidence for 52 recorded relationships.

The agent-browser native launcher failed with `spawn EFTYPE` on this Windows host. Playwright Chromium provided the browser checks and screenshots instead.

## Practical limits

Depth comes from camera framing of the original photograph, CSS paper perspective, contact shadows and shaded wooden markers. No second table is drawn. This is not a WebGL world or a measured terrain model. Mobile layouts use a gentler static paper angle and stack the map and scroll. Reduced motion removes camera and ambient animation.

The scenery uses four seasonal images. Lighting follows local computer time automatically; the daily puzzle date remains Japan Standard Time. Each of four eras has thirty destinations repeating every thirty days. Muromachi retains the previous collection; each other era has six featured historical journeys and geographical variants with its own schedule.

The new collection uses `1450-v2-30`. Old saves are retained and read only where the old and new schedules assign the same province to the saved date. No browser data is deleted.

Automated accessibility checks do not replace screen-reader user testing. Historical cartography is simplified, and no classroom timing study or public deployment was performed for this update.


## September 23 exploration pass

`test:exploration` covers native/fullscreen fallback gameplay and accessibility, adaptive 12x SVG viewport zoom, no rectangular province focus ring, Sengoku switching, per-era roads, real SVG ship travel and dock cargo states, route centerlines on water, animation pause/resume, local-time night/evening and mobile fullscreen. Unit, gameplay, presentation, music and accessibility suites passed. Source screenshots are under test-results/. Historic corridors and traffic are illustrative; see ERAS.md.
