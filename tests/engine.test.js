import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { puzzles } from '../src/data/puzzles.js';
import {
  japanDate,
  puzzleIndex,
  newState,
  restoreState,
  guess,
  direction,
  shareText,
  automaticScene,
  storageKey,
} from '../src/game/engine.js';
const provinces = JSON.parse(
  fs.readFileSync(new URL('../src/data/provinces.json', import.meta.url)),
);
const ids = provinces.map((p) => p.id);
test('one global puzzle date at midnight JST, independent of local timezone', () => {
  assert.equal(japanDate(new Date('2026-09-17T14:59:59Z')), '2026-09-17');
  assert.equal(japanDate(new Date('2026-09-17T15:00:00Z')), '2026-09-18');
  assert.notEqual(storageKey('2026-09-17'), storageKey('2026-09-18'));
});
test('published collection repeats predictably and supports dates before epoch', () => {
  assert.equal(puzzleIndex('2026-09-18', 30), 0);
  assert.equal(puzzleIndex('2026-10-18', 30), 0);
  assert.equal(puzzleIndex('2026-09-17', 30), 29);
});
test('inspection never requires an engine mutation; unknown and duplicate guesses do not count', () => {
  const first = guess(newState(), 'aki', 'yamashiro', ids);
  assert.equal(first.state.guesses.length, 1);
  const duplicate = guess(first.state, 'aki', 'yamashiro', ids);
  assert.ok(duplicate.error);
  assert.deepEqual(duplicate.state, first.state);
  assert.ok(guess(first.state, 'not-a-province', 'yamashiro', ids).error);
});
test('correct answer wins, including on fifth guess, and terminal states cannot change', () => {
  let state = newState();
  for (const id of ['aki', 'kii', 'omi', 'ise', 'yamashiro'])
    state = guess(state, id, 'yamashiro', ids).state;
  assert.equal(state.status, 'won');
  assert.equal(state.guesses.length, 5);
  assert.ok(guess(state, 'mutsu', 'yamashiro', ids).error);
});
test('exactly five wrong guesses reveal the answer', () => {
  let state = newState();
  for (const id of ['aki', 'kii', 'omi', 'ise', 'mutsu'])
    state = guess(state, id, 'yamashiro', ids).state;
  assert.equal(state.status, 'lost');
  assert.ok(guess(state, 'yamashiro', 'yamashiro', ids).error);
});
test('saved state is validated and status is derived rather than trusted', () => {
  assert.deepEqual(restoreState('{oops', 'yamashiro', ids), newState());
  assert.deepEqual(
    restoreState(JSON.stringify({ guesses: ['aki', 'aki'] }), 'yamashiro', ids),
    newState(),
  );
  assert.deepEqual(
    restoreState(JSON.stringify({ guesses: ['unknown'] }), 'yamashiro', ids),
    newState(),
  );
  assert.equal(
    restoreState(JSON.stringify({ guesses: ['aki'], status: 'won' }), 'yamashiro', ids).status,
    'playing',
  );
  assert.equal(
    restoreState(JSON.stringify({ guesses: ['yamashiro'] }), 'yamashiro', ids).status,
    'won',
  );
  assert.deepEqual(
    restoreState(JSON.stringify({ guesses: ['yamashiro', 'aki'] }), 'yamashiro', ids),
    newState(),
  );
});
test('all eight compass bearings use unrotated coordinates', () => {
  for (const [to, expected] of [
    [[0, -10], 'N'],
    [[10, -10], 'NE'],
    [[10, 0], 'E'],
    [[10, 10], 'SE'],
    [[0, 10], 'S'],
    [[-10, 10], 'SW'],
    [[-10, 0], 'W'],
    [[-10, -10], 'NW'],
  ])
    assert.equal(direction([0, 0], to).short, expected);
  const p = (id) => provinces.find((p) => p.id === id).center;
  assert.equal(direction(p('satsuma'), p('yamashiro')).short, 'NE');
  assert.equal(direction(p('mutsu'), p('yamashiro')).short, 'SW');
});
test('share result contains no province or clue and marks practice', () => {
  const state = { guesses: ['aki', 'yamashiro'], status: 'won' };
  const text = shareText('2026-09-18', state);
  assert.match(text, /2\/5/);
  assert.ok(!text.toLowerCase().includes('yamashiro'));
  assert.ok(!text.toLowerCase().includes('aki'));
  assert.match(shareText('2026-09-18', state, 'practice'), /Practice/);
});
test('Kyoto-inspired bloom window and local light boundaries are explicit', () => {
  const local = (m, d, h) => new Date(2026, m - 1, d, h);
  for (const [m, d, s] of [
    [3, 24, 'winter'],
    [3, 25, 'spring'],
    [4, 10, 'spring'],
    [4, 11, 'summer'],
    [9, 30, 'summer'],
    [10, 1, 'autumn'],
    [11, 30, 'autumn'],
    [12, 1, 'winter'],
  ])
    assert.equal(automaticScene(local(m, d, 8)).season, s);
  for (const [h, t] of [
    [4, 'night'],
    [5, 'morning'],
    [10, 'morning'],
    [11, 'afternoon'],
    [16, 'afternoon'],
    [17, 'evening'],
    [19, 'evening'],
    [20, 'night'],
  ])
    assert.equal(automaticScene(local(4, 1, h)).time, t);
});
test('all 30 authored puzzles have five clues, distinct valid answers and source links', () => {
  assert.equal(puzzles.length, 30);
  assert.equal(new Set(puzzles.map((p) => p.answer)).size, 30);
  for (const p of puzzles) {
    assert.ok(ids.includes(p.answer));
    assert.equal(p.clues.length, 5);
    assert.ok(p.explanation.length > 80);
    assert.ok(p.sources.length);
    for (const s of p.sources) assert.equal(new URL(s.url).protocol, 'https:');
  }
});
test('68 unique provinces, both Awas, and no anachronistic northern subdivisions', () => {
  assert.equal(ids.length, 68);
  assert.equal(new Set(ids).size, 68);
  assert.ok(ids.includes('awa-boso'));
  assert.ok(ids.includes('awa-shikoku'));
  for (const id of ['rikuchu', 'rikuzen', 'iwashiro', 'iwaki', 'ugo', 'uzen', 'hokkaido'])
    assert.ok(!ids.includes(id));
});
test('recorded border evidence supports every explicitly used neighbor pair', () => {
  const audit = JSON.parse(fs.readFileSync(new URL('../docs/map-audit.json', import.meta.url)));
  assert.equal(audit.anchors.length, 68);
  for (const pair of audit.adjacency) assert.ok(pair.near > 0, pair.provinces.join('/'));
});

test('thirty consecutive dates visit every destination before repeating', () => {
  const indices = Array.from({ length: 30 }, (_, i) =>
    puzzleIndex(new Date(Date.UTC(2026, 8, 18 + i)).toISOString().slice(0, 10), puzzles.length),
  );
  assert.equal(new Set(indices).size, 30);
  assert.equal(puzzleIndex('2026-10-18', puzzles.length), indices[0]);
  assert.notEqual(storageKey('2026-09-18'), 'shogun:1450-v1:2026-09-18');
});

test('each era namespaces its own daily save', () => {
  assert.equal(storageKey('2026-09-18'), storageKey('2026-09-18', 'muromachi'));
  assert.equal(storageKey('2026-09-18', 'edo'), 'shogun:eras-v1:edo:2026-09-18');
  assert.notEqual(storageKey('2026-09-18', 'edo'), storageKey('2026-09-18', 'heian'));
});
