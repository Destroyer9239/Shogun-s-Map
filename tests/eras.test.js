import test from 'node:test';
import assert from 'node:assert/strict';
import { eras, collections } from '../src/data/eras.js';
import { storageKey, puzzleIndex, shareText } from '../src/game/engine.js';
import { japaneseNames } from '../src/data/province-names.js';
import provinces from '../src/data/provinces.json' with { type: 'json' };

test('five eras each offer thirty distinct destinations with era-safe history', () => {
  const ids = new Set(provinces.map((p) => p.id));
  for (const era of eras) {
    const collection = collections[era.id];
    assert.equal(collection.length, 30);
    assert.equal(new Set(collection.map((p) => p.answer)).size, 30);
    for (const puzzle of collection) {
      assert.ok(ids.has(puzzle.answer));
      assert.equal(puzzle.clues.length, 5);
      assert.ok(puzzle.sources.length);
      if (puzzle.eventYear) assert.ok(puzzle.eventYear <= era.year);
    }
    if (era.id !== 'muromachi')
      assert.ok(collection.filter((p) => p.kind === 'history').length >= 6);
    assert.equal(puzzleIndex('2026-10-18', collection.length), 0);
  }
  assert.equal(new Set(eras.map((era) => JSON.stringify(collections[era.id]))).size, 5);
});
test('era save keys are isolated while the existing Muromachi namespace survives', () => {
  const date = '2026-09-18';
  assert.equal(new Set(eras.map((era) => storageKey(date, era.id))).size, 5);
  assert.equal(storageKey(date, 'muromachi'), 'shogun:1450-v2-30:2026-09-18');
  assert.match(
    shareText(date, { guesses: ['sagami'], status: 'won' }, 'daily', 'Kamakura'),
    /Kamakura/,
  );
});
test('all playable provinces have Japanese labels and later landmarks stay in later eras', () => {
  for (const province of provinces) assert.ok(japaneseNames[province.id], province.id);
  const heian = collections.heian.map((p) => p.clues.join(' ')).join(' ');
  assert.doesNotMatch(heian, /1252|1244|1330|1607|Ashikaga|Kamakura’s great bronze/);
  assert.match(collections.edo.find((p) => p.answer === 'higo').clues[3], /1607/);
  assert.doesNotMatch(
    collections.kamakura.find((p) => p.answer === 'higo').clues.join(' '),
    /1607/,
  );
});
