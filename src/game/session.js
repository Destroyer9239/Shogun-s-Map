import { japanDate, puzzleIndex, storageKey, newState, restoreState, guess } from './engine.js';
import { eraById, collections } from '../data/eras.js';

const DEFAULT_ERA = 'muromachi';
// The published 15-journey collection; a save survives only where the day still maps to it.
const LEGACY_LENGTH = 15;

/** Owns game state and persistence; deliberately independent of the DOM. */
export function createSession({ provinceIds, storage, now = () => new Date() }) {
  const practiceStates = new Map();
  const practiceIndices = new Map();
  const savedEra = storage.read('shogun:era');
  const game = {
    date: japanDate(now()),
    mode: 'daily',
    eraId: eraById[savedEra] ? savedEra : DEFAULT_ERA,
    puzzles: [],
    index: 0,
    puzzle: null,
    state: newState(),
    selection: null,
    cluePage: 0,
  };
  let practiceIndex = 0;

  const practiceKey = () => `${game.eraId}:${game.index}`;

  function loadDailyState() {
    const dailyIndex = puzzleIndex(game.date, game.puzzles.length);
    const current = storage.read(storageKey(game.date, game.eraId));
    // Carry an old save forward only when that date still has the same destination.
    const legacy =
      game.eraId === DEFAULT_ERA && dailyIndex === puzzleIndex(game.date, LEGACY_LENGTH)
        ? storage.read(`shogun:1450-v1:${game.date}`)
        : null;
    return restoreState(current ?? legacy, game.puzzles[dailyIndex].answer, provinceIds);
  }

  function load() {
    game.puzzles = collections[game.eraId];
    game.index =
      game.mode === 'daily' ? puzzleIndex(game.date, game.puzzles.length) : practiceIndex;
    game.puzzle = game.puzzles[game.index];
    game.state =
      game.mode === 'daily' ? loadDailyState() : (practiceStates.get(practiceKey()) ?? newState());
    game.selection = null;
    game.cluePage = Math.min(game.state.guesses.length, 4);
  }

  function persist() {
    if (game.mode === 'daily')
      storage.write(storageKey(game.date, game.eraId), JSON.stringify(game.state));
    else practiceStates.set(practiceKey(), game.state);
  }

  function checkDate() {
    const nextDate = japanDate(now());
    if (nextDate === game.date) return false;
    game.date = nextDate;
    if (game.mode === 'daily') {
      load();
      return true;
    }
    return false;
  }

  load();
  return {
    get current() {
      return game;
    },
    checkDate,
    select(id) {
      game.selection = provinceIds.includes(id) ? id : null;
    },
    readClue(index) {
      const revealed =
        game.state.status === 'playing' ? Math.min(5, game.state.guesses.length + 1) : 5;
      if (Number.isInteger(index) && index >= 0 && index < revealed) game.cluePage = index;
    },
    confirm() {
      if (checkDate()) return { rolledOver: true };
      // Reconcile another tab's completed guesses before accepting a new one.
      if (game.mode === 'daily') game.state = loadDailyState();
      const result = guess(game.state, game.selection, game.puzzle.answer, provinceIds);
      if (result.error) return result;
      game.state = result.state;
      game.cluePage = Math.min(game.state.guesses.length, 4);
      persist();
      return result;
    },
    switchMode(mode) {
      if (!['daily', 'practice'].includes(mode)) return;
      checkDate();
      persist();
      game.mode = mode;
      load();
    },
    switchEra(eraId) {
      if (!eraById[eraId] || eraId === game.eraId) return false;
      checkDate();
      persist();
      practiceIndices.set(game.eraId, practiceIndex);
      game.eraId = eraId;
      storage.write('shogun:era', eraId);
      practiceIndex = practiceIndices.get(eraId) ?? 0;
      load();
      return true;
    },
    choosePractice(index) {
      if (game.mode !== 'practice' || !Number.isInteger(index) || !game.puzzles[index]) return;
      persist();
      practiceIndex = index;
      load();
    },
    restartPractice() {
      if (game.mode !== 'practice') return;
      game.state = newState();
      game.selection = null;
      game.cluePage = 0;
      persist();
    },
    receiveStorage(key, value) {
      if (game.mode !== 'daily' || key !== storageKey(game.date, game.eraId)) return false;
      game.state = restoreState(value, game.puzzle.answer, provinceIds);
      game.cluePage = Math.min(game.state.guesses.length, 4);
      return true;
    },
  };
}
