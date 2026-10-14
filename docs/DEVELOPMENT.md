# Development guide

## Responsibilities and data flow

`main.js` loads styles and starts `app.js`. The app connects services and DOM events. It owns timers and global listeners, disposing them during hot replacement. Keep new game rules out of event handlers.

- `game/engine.js` contains pure date, guess, restoration, bearing, scene-calendar, and sharing functions.
- `game/session.js` owns the current puzzle, selection, revealed clue, daily saves, and in-memory practice journeys. Its clock and storage are injected for deterministic tests. Mutate play state through this module.
- `utils/storage.js` caches values by key and switches to memory if browser storage fails. This keeps separate dates separate even when saving is blocked.
- `ui/app-template.js` defines the initial accessible document. `ui/render.js` renders state; `ui/dialogs.js` handles modal content and focus. Large result panels are replaced only when their content changes, preserving focus and avoiding repeated victory animation.
- `map/create-map.js` owns SVG interaction and camera state. Inspection is free; only the app’s confirmation button calls the session’s guess operation. Banner markup changes only when the guess list or answer changes.
- `scene/environment.js` owns image requests, particle layers, and audio. Request tokens prevent old image loads replacing a newer selection. The scene initially requests only its active season, responds to resizing, and respects manual/device reduced motion.

The app has no runtime framework or external service dependency. Direct dependencies are build, testing, and asset tools. Avoid adding a state framework or network service unless a feature actually needs one.

## Safe changes

Preserve the `1450-v1` collection version, epoch, puzzle order, and storage keys unless deliberately releasing a new schedule. See [Adding puzzles](ADDING-PUZZLES.md). Saved status is always derived from validated guesses, never trusted from stored JSON. Practice never writes a daily save.

Browser storage events refresh an open daily game. Each confirmed daily guess rereads persisted progress before applying the next move. Switching modes must not write a stale snapshot over another tab’s newer result. This local-storage design does not provide transactional locking for perfectly simultaneous guesses in two tabs.

When introducing timers or global listeners, add teardown in the owning module. Scope visual changes to the appropriate CSS file. `styles/index.css` establishes cascade order; responsive overrides load last. Templates carry Prettier’s HTML marker so markup stays readable.

## Generated data and assets

Edit original map processing inputs or scripts, then run `npm run assets:map`. Do not hand-edit generated JSON. The pipeline compares 124 shared source paths, normalizes transforms and labels, builds 68 provinces, chooses interior anchors, checks 26 clue adjacency pairs, and extracts lake geometry. Review all generated changes.

The full geometry, source IDs, and original paths remain in `assets/derived/`. Browser data contains only IDs, names, display paths, and original/display anchors. Original anchors are essential: directional hints must use the north-up map, not the rotated display.

Keep map attribution in the game and credits. Put scene source PNGs in `assets/source/scenes/`, then run `npm run assets:images`. Optimized images are served from `public/assets/`. Generated screenshots belong in ignored `test-results/`; only selected delivery previews belong in `docs/previews/`.

## Verification

Run `npm run format` and `npm run verify` before committing. The verification command tests the built production site. Individual browser scripts use their own temporary Vite server unless passed `--production` after a build. CI installs dependencies from the lockfile and runs the same verification.

Tests cover actual rules and user flows, not every internal helper. Add regression tests when changing persistence, date policy, guessing, or interactions. Inspect screenshots after visual changes; automated accessibility checks complement keyboard and visual inspection but cannot replace them.

Dependencies are development-only and locked. Use `npm ci` to reproduce the environment. For intentional upgrades, inspect `npm outdated`, update the lockfile, run `npm audit`, and verify. Vite’s output browser target is explicit so a tooling upgrade does not silently raise the game’s browser baseline.
