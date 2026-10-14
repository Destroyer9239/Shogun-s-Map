# Verification and limitations

Verified October 13, 2026 (America/Phoenix), using Node.js 24.14.0, Vite 8.3.4, and Playwright Chromium on Windows.

## Results

- `npm run verify`: lint, formatting, 20 unit/session tests, production build, 11 browser flow groups, and four accessibility scans passed.
- Browser flows cover tutorial and source spoiler protection; free pointer and keyboard inspection; confirmation, wrong guesses, duplicate prevention, compass feedback, wins and losses; refresh persistence; JST rollover; practice switching/restarting; every seasonal/light selector, reduced motion and sound; phone, tablet and laptop layouts; image/storage/clipboard fallbacks; drag/zoom/reset; stable banner and victory elements; and progress synchronization across tabs.
- Unit tests additionally cover all eight bearings, exact calendar boundaries, malformed saves, blocked storage across dates, stale selections at midnight, every practice answer, invalid settings, and locked clues.
- Axe scans found zero WCAG A/AA violations in tutorial, desktop game, settings, and mobile views. This is automated evidence, not a claim of complete accessibility certification.
- Production layouts were rendered at 1440 × 900, 1366 × 768, 768 × 1024, and 390 × 844. Desktop and phone screenshots were visually inspected. A clipped ocean label was corrected.
- `npm run assets:map` successfully regenerated the same province geometry and anchors. All 124 shared source paths match; all 68 provinces have interior anchors; all 26 checked adjacency relationships have positive geometric evidence.
- `npm run assets:images` reproduced the original optimized image sizes and dimensions with the updated encoder.
- `npm outdated` reports no outdated direct dependencies; `npm audit` reports zero known vulnerabilities at verification time.

Machine-readable results and screenshots are written to ignored `test-results/`. Selected previews are retained in `docs/previews/`. The GitHub workflow runs the same verification after a push; that hosted CI run has not been observed locally.

## Cleanup and efficiency

The controller is separated into game sessions, UI rendering, dialogs, map interaction, scenery, and storage. Formatting, linting, architectural notes, and reproducible asset commands make future changes easier to review.

Research geometry and source IDs stay in `assets/derived/`; only necessary map data reaches the browser. Production JavaScript is approximately 84 KB (34 KB gzip), compared with approximately 114 KB (45 KB gzip) before cleanup. The CSS is approximately 22 KB (7 KB gzip). These are build sizes, not measured frame-rate claims.

The game loads one active seasonal image, with lightweight variants for small screens or data saving. Banner markup and completed-result panels are preserved when their data has not changed. Scenery request tokens prevent stale image loads; resized viewports update image quality. Global listeners, timers, and audio have lifecycle cleanup. Original scene dimensions, all 15 puzzles, all 68 provinces, the schedule, and saved-game keys are retained.

## Remaining limits

- Source backgrounds are **1672 × 941**, not native 4K. Lightweight images are **960 × 540**. The generator returned smaller images than requested; no upscaled image is claimed as native 4K.
- Environmental motion uses still images, camera movement, mist, particles, and CSS light treatments. It is not generated video or independently simulated branches. Relief is decorative SVG shading, not measured 3D terrain.
- The 15 authored daily puzzles repeat. Extending the deployed schedule requires deliberate versioning, documented in [Adding puzzles](ADDING-PUZZLES.md).
- Medieval boundaries are simplified reusable cartography with documented uncertainty, not a cadastral survey for 1450. Garden imagery does not establish historical facts.
- The intended two-to-four-minute completion time has not been measured with a classroom group.
- Local saves depend on the browser and device. Blocked storage retains progress only while the tab stays open. Practice is intentionally session-only. Perfectly simultaneous guesses in two tabs are not transactionally locked.
- Browser automation was run in Chromium. The build preserves the previous Chrome 107, Edge 107, Firefox 104, and Safari 16 target, but physical-device testing and separate Firefox/Safari test runs have not been performed.
- A working local preview is provided; no public deployment is claimed.
