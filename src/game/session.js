import { japanDate, puzzleIndex, storageKey, newState, restoreState, guess } from './engine.js';

/** Owns game state and persistence; deliberately independent of the DOM. */
export function createSession({ puzzles, provinceIds, storage, now = () => new Date() }) {
  const practiceStates = new Map();
  let practiceIndex = 0;
  const game = {
    date: japanDate(now()),
    mode: 'daily',
    index: 0,
    puzzle: null,
    state: newState(),
    selection: null,
    cluePage: 0,
  };

  function load() {
    game.index = game.mode === 'daily' ? puzzleIndex(game.date, puzzles.length) : practiceIndex;
    game.puzzle = puzzles[game.index];
    game.state =
      game.mode === 'daily'
        ? restoreState(storage.read(storageKey(game.date)), game.puzzle.answer, provinceIds)
        : (practiceStates.get(game.index) ?? newState());
    game.selection = null;
    game.cluePage = Math.min(game.state.guesses.length, 4);
  }

  function persist() {
    if (game.mode === 'daily') storage.write(storageKey(game.date), JSON.stringify(game.state));
    else practiceStates.set(game.index, game.state);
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
      if (game.mode === 'daily') {
        // Reconcile another tab's completed guesses before accepting a new one.
        game.state = restoreState(
          storage.read(storageKey(game.date)),
          game.puzzle.answer,
          provinceIds,
        );
      }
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
      game.mode = mode;
      load();
    },
    choosePractice(index) {
      if (game.mode !== 'practice' || !Number.isInteger(index) || !puzzles[index]) return;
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
      if (game.mode !== 'daily' || key !== storageKey(game.date)) return false;
      game.state = restoreState(value, game.puzzle.answer, provinceIds);
      game.cluePage = Math.min(game.state.guesses.length, 4);
      return true;
    },
  };
}
