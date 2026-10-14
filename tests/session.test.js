import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createSession } from '../src/game/session.js';
import { createStorage } from '../src/utils/storage.js';
import { loadSettings, DEFAULT_SETTINGS } from '../src/scene/settings.js';
import { storageKey } from '../src/game/engine.js';
import { puzzles } from '../src/data/puzzles.js';
const provinceIds = JSON.parse(
  fs.readFileSync(new URL('../src/data/provinces.json', import.meta.url)),
).map((p) => p.id);
function fixture(blocked = false) {
  const saved = new Map();
  let date = new Date('2026-09-18T00:00:00Z');
  const storage = createStorage(() => {
    if (blocked) throw new Error('Storage blocked');
    return {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
    };
  });
  const session = createSession({ puzzles, provinceIds, storage, now: () => date });
  const place = (id) => {
    session.select(id);
    return session.confirm();
  };
  return {
    session,
    storage,
    saved,
    place,
    setDate: (value) => {
      date = new Date(value);
    },
  };
}
test('existing daily saves survive the module migration', () => {
  const f = fixture();
  f.saved.set(
    storageKey('2026-09-18'),
    JSON.stringify({ guesses: ['satsuma'], status: 'playing' }),
  );
  f.session.switchMode('daily');
  assert.deepEqual(f.session.current.state.guesses, ['satsuma']);
});
test('storage fallback keeps independent dates and practice progress', () => {
  const f = fixture(true);
  f.place('satsuma');
  f.place('higo');
  f.session.switchMode('practice');
  f.place('aki');
  f.session.switchMode('daily');
  assert.deepEqual(f.session.current.state.guesses, ['satsuma', 'higo']);
  f.setDate('2026-09-18T15:00:01Z');
  assert.equal(f.session.checkDate(), true);
  assert.deepEqual(f.session.current.state.guesses, []);
  f.place('omi');
  assert.deepEqual(JSON.parse(f.storage.read(storageKey('2026-09-18'))).guesses, [
    'satsuma',
    'higo',
  ]);
  assert.deepEqual(JSON.parse(f.storage.read(storageKey('2026-09-19'))).guesses, ['omi']);
});
test('a stale selection cannot spend a guess on the next daily puzzle', () => {
  const f = fixture();
  f.session.select('satsuma');
  f.setDate('2026-09-18T15:00:01Z');
  assert.equal(f.session.confirm().rolledOver, true);
  assert.equal(f.session.current.selection, null);
  assert.deepEqual(f.session.current.state.guesses, []);
});
test('practice stays open at midnight and switching back loads the new date', () => {
  const f = fixture();
  f.place('satsuma');
  f.session.switchMode('practice');
  f.place('aki');
  f.setDate('2026-09-18T15:00:01Z');
  assert.equal(f.session.checkDate(), false);
  assert.deepEqual(f.session.current.state.guesses, ['aki']);
  f.session.switchMode('daily');
  assert.equal(f.session.current.puzzle.answer, 'omi');
  assert.deepEqual(f.session.current.state.guesses, []);
});
test('a guess reconciles newer progress written by another tab', () => {
  const f = fixture();
  f.place('satsuma');
  f.saved.set(storageKey('2026-09-18'), JSON.stringify({ guesses: ['satsuma', 'higo'] }));
  f.place('yamashiro');
  assert.deepEqual(f.session.current.state.guesses, ['satsuma', 'higo', 'yamashiro']);
  assert.equal(f.session.current.state.status, 'won');
});
test('invalid practice choices and locked clues cannot change the journey', () => {
  const f = fixture();
  f.session.readClue(4);
  assert.equal(f.session.current.cluePage, 0);
  f.session.choosePractice(1);
  assert.equal(f.session.current.index, 0);
  f.session.switchMode('practice');
  for (const index of [-1, 99, 0.5]) f.session.choosePractice(index);
  assert.equal(f.session.current.index, 0);
  f.place('aki');
  f.session.readClue(0);
  assert.equal(f.session.current.cluePage, 0);
});
test('every practice puzzle remains independently solvable and restartable', () => {
  const f = fixture();
  f.session.switchMode('practice');
  for (const [index, puzzle] of puzzles.entries()) {
    f.session.choosePractice(index);
    f.place(puzzle.answer);
    assert.equal(f.session.current.state.status, 'won');
  }
  for (let index = 0; index < puzzles.length; index++) {
    f.session.choosePractice(index);
    assert.equal(f.session.current.state.status, 'won');
  }
  f.session.restartPractice();
  assert.deepEqual(f.session.current.state.guesses, []);
});
test('invalid saved settings fall back without losing valid preferences', () => {
  const f = fixture();
  f.storage.write(
    'shogun:settings',
    JSON.stringify({ season: 'winter', time: 'invalid', motion: 'reduce', quality: null }),
  );
  assert.deepEqual(loadSettings(f.storage), {
    ...DEFAULT_SETTINGS,
    season: 'winter',
    motion: 'reduce',
  });
});
