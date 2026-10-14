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
function fixture(blocked = false, seed = {}) {
  const saved = new Map(Object.entries(seed));
  let date = new Date('2026-09-18T00:00:00Z');
  const storage = createStorage(() => {
    if (blocked) throw new Error('Storage blocked');
    return {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
    };
  });
  const session = createSession({ provinceIds, storage, now: () => date });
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
  const f = fixture(false, {
    [storageKey('2026-09-18')]: JSON.stringify({ guesses: ['satsuma'], status: 'playing' }),
  });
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

test('a legacy save is adopted only where the date keeps the same destination', () => {
  // 2026-09-18 is journey 1 in both the old 15-day and new 30-day collections.
  const carried = fixture(false, {
    'shogun:1450-v1:2026-09-18': JSON.stringify({ guesses: ['satsuma'], status: 'playing' }),
  });
  assert.deepEqual(carried.session.current.state.guesses, ['satsuma']);
  // 2026-10-03 was journey 1 of 15 but is journey 16 of 30, so its save is ignored.
  const dropped = fixture(false, {
    'shogun:1450-v1:2026-10-03': JSON.stringify({ guesses: ['satsuma'], status: 'playing' }),
  });
  dropped.setDate('2026-10-03T00:00:00Z');
  assert.equal(dropped.session.checkDate(), true);
  assert.equal(dropped.session.current.index, 15);
  assert.deepEqual(dropped.session.current.state.guesses, []);
});
test('a current save always wins over a legacy save for the same date', () => {
  const f = fixture(false, {
    [storageKey('2026-09-18')]: JSON.stringify({ guesses: ['higo'], status: 'playing' }),
    'shogun:1450-v1:2026-09-18': JSON.stringify({ guesses: ['satsuma'], status: 'playing' }),
  });
  assert.deepEqual(f.session.current.state.guesses, ['higo']);
});
test('each era keeps its own daily progress, practice journey and save key', () => {
  const f = fixture();
  f.place('satsuma');
  assert.equal(f.session.switchEra('edo'), true);
  assert.equal(f.session.current.eraId, 'edo');
  assert.deepEqual(f.session.current.state.guesses, []);
  f.place('higo');
  f.session.switchMode('practice');
  f.session.choosePractice(4);
  assert.equal(f.session.switchEra('muromachi'), true);
  assert.equal(f.session.current.index, 0, 'each era remembers its own practice journey');
  f.session.switchMode('daily');
  assert.deepEqual(f.session.current.state.guesses, ['satsuma']);
  assert.ok(f.saved.has(storageKey('2026-09-18')));
  assert.ok(f.saved.has(storageKey('2026-09-18', 'edo')));
  assert.equal(f.storage.read('shogun:era'), 'muromachi');
});
test('an unknown or unchanged era is rejected without disturbing the journey', () => {
  const f = fixture();
  assert.equal(f.session.switchEra('showa'), false);
  assert.equal(f.session.switchEra('muromachi'), false);
  assert.equal(f.session.current.eraId, 'muromachi');
  assert.equal(f.session.current.puzzles.length, 30);
});
test('a saved era is restored on the next visit', () => {
  const f = fixture(false, { 'shogun:era': 'sengoku' });
  assert.equal(f.session.current.eraId, 'sengoku');
  assert.equal(f.session.current.puzzles.length, 30);
  const invalid = fixture(false, { 'shogun:era': 'nara' });
  assert.equal(invalid.session.current.eraId, 'muromachi');
});
test('cross-tab updates are ignored for another era’s save key', () => {
  const f = fixture();
  const value = JSON.stringify({ guesses: ['aki'], status: 'playing' });
  assert.equal(f.session.receiveStorage(storageKey('2026-09-18', 'edo'), value), false);
  assert.deepEqual(f.session.current.state.guesses, []);
  assert.equal(f.session.receiveStorage(storageKey('2026-09-18'), value), true);
  assert.deepEqual(f.session.current.state.guesses, ['aki']);
});
