# Adding researched journeys

Puzzle content lives in `src/data/puzzles.js`. Rendering and date selection are separate. No AI service is called by the game.

Each record has this shape:

```js
{
  id: 'a-unique-stable-slug',
  answer: 'yamashiro', // an existing id in provinces.json
  title: 'An evocative, non-spoiling title',
  clues: [
    'Broad island or coastal/inland information.',
    'A large visible geographical feature or position.',
    'A checked neighboring province or more specific shape.',
    'A sourced site or event established by circa 1450.',
    'A beginner-friendly final clue that explicitly identifies the name.'
  ],
  explanation: 'A concise explanation connecting the place to its historical context.',
  sources: [{ title: 'Institution · Specific page', url: 'https://…' }]
}
```

Do not use later Edo roads, famous later castle towers, nineteenth-century imagery, or current shrine buildings as if they existed in 1450. An institution's foundation can precede its surviving structure by centuries. Attribute sacred origin stories as traditions; do not turn them into proven dates.

Start with a museum, university, heritage authority, or the institution itself. Record exactly which fact each source supports in `docs/PUZZLE-SOURCES.md`. Use the province map to locate it and check every neighbor clue. Add new neighbor pairs to `scripts/audit-map.mjs`, rerun it, and review the geometric evidence alongside historical references. Automated adjacency is a consistency check on the supplied map, not independent historical validation.

Try solving with only the first three clues and the map. A beginner should be able to narrow the search without already knowing a specific battle or temple. Keep exactly five clues because one opens initially and another opens after each of the first four wrong guesses.

## Scheduling safely

The current schedule uses `EPOCH = 2026-09-18`, `COLLECTION_VERSION = 1450-v2-30`, and the array's fixed order. It repeats after 30 days. Before the epoch, positive modulo provides a deterministic backward cycle.

**Do not silently reorder or append to a deployed collection.** Modulo changes could alter the answer for an already published date. For a new release, preserve the old collection and route dates to a new version from a declared start date, or make an explicit collection reset by setting a declared `EPOCH` and changing `COLLECTION_VERSION` and publishing that policy. The local save key includes the version to avoid interpreting old guesses against a new answer.

Update the declared collection size in the content test when intentionally introducing a new collection. Run `npm test`, `npm run test:e2e`, and the production build. Test new puzzles in Practice before changing the daily schedule. Review all source URLs and the explanation at the win and loss screens.

The 30-day edition is an explicit reset under `1450-v2-30`, using the original epoch. Journeys 16–30 focus on observable geography and cite the labeled source map. They do not introduce unsourced medieval landmark claims.
