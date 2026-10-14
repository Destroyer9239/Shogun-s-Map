import fs from 'node:fs';
import { puzzles } from '../src/data/puzzles.js';
const provinces = JSON.parse(fs.readFileSync('src/data/provinces.json'));
const names = Object.fromEntries(provinces.map((p) => [p.id, p.name]));
const lines = [
  '# Puzzle sources and evidence',
  '',
  '**Contains all answers.** Generated from the authored collection with `npm run docs:sources`. Historical sources were reviewed September 17–18, 2026.',
  '',
  'The broad geographical clues use the licensed province geometry and the neighbor checks described in [HISTORY.md](HISTORY.md). The institutional links below support the landmark and historical explanation for each puzzle. Sacred origins are traditions; surviving buildings are not automatically dated to an institution’s foundation.',
];
for (const [i, puzzle] of puzzles.entries()) {
  lines.push(
    '',
    '## ' + (i + 1) + '. ' + names[puzzle.answer] + ' — ' + puzzle.title,
    '',
    puzzle.explanation,
    '',
    'Clue progression:',
    '',
    ...puzzle.clues.map((clue, i) => i + 1 + '. ' + clue),
    '',
    'Historical references:',
    '',
    ...puzzle.sources.map((source) => '- [' + source.title + '](' + source.url + ')'),
  );
}
fs.writeFileSync('docs/PUZZLE-SOURCES.md', lines.join('\n') + '\n');
console.log('Documented ' + puzzles.length + ' researched puzzles.');
