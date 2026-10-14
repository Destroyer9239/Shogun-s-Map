import { puzzles } from './data/puzzles.js';
import { provinces, provinceIds, provincesById } from './data/provinces.js';
import { direction } from './game/engine.js';
import { createSession } from './game/session.js';
import { createMap } from './map/create-map.js';
import { createEnvironment } from './scene/environment.js';
import { loadSettings } from './scene/settings.js';
import { createStorage } from './utils/storage.js';
import { $ } from './utils/dom.js';
import { appTemplate } from './ui/app-template.js';
import { createDialogs } from './ui/dialogs.js';
import { createRenderer } from './ui/render.js';

export function startGame() {
  const storage = createStorage();
  const settings = loadSettings(storage);
  const session = createSession({ puzzles, provinceIds, storage });
  const getGame = () => session.current;
  $('#app').innerHTML = appTemplate({ provinces, puzzles, storageAvailable: storage.available });
  const announce = (text) => {
    $('#feedback').textContent = text;
  };
  const map = createMap(
    $('#map-host'),
    (id) => {
      session.select(id);
      renderer.updateSelection();
      map.update(getGame().state, getGame().puzzle.answer, getGame().selection);
    },
    (name) => {
      $('#map-hover').textContent =
        name || provincesById[getGame().selection]?.name || 'Explore the provinces';
    },
  );
  const environment = createEnvironment(settings);
  const dialogs = createDialogs({
    storage,
    settings,
    onSceneChange: environment.update,
    getGame,
    puzzles,
  });
  const renderer = createRenderer({
    getGame,
    storage,
    map,
    onSources: dialogs.showSources,
    announce,
  });
  const render = renderer.render;

  $('#province-picker').onchange = (event) => {
    session.select(event.target.value);
    renderer.updateSelection();
    map.update(getGame().state, getGame().puzzle.answer, getGame().selection);
  };
  $('#place-banner').onclick = () => {
    const result = session.confirm();
    render();
    if (result.rolledOver)
      return announce('A new day has begun in Japan. Your new journey is ready.');
    if (result.error) return announce(result.error);
    const { state, selection, puzzle } = getGame();
    const bearing = direction(provincesById[selection].center, provincesById[puzzle.answer].center);
    announce(
      state.status === 'won'
        ? `You found ${provincesById[puzzle.answer].name} in ${state.guesses.length} guesses.`
        : state.status === 'lost'
          ? `The answer is ${provincesById[puzzle.answer].name}. Read its story below.`
          : `Your destination lies ${bearing.name} of ${provincesById[selection].name}. A new clue is open.`,
    );
    // Restart the short transition only when a new clue is earned.
    $('#clue-region').classList.remove('unroll');
    void $('#clue-region').offsetWidth;
    $('#clue-region').classList.add('unroll');
  };
  $('#clue-dots').onclick = (event) => {
    const button = event.target.closest('[data-clue]');
    if (!button || button.disabled) return;
    session.readClue(Number(button.dataset.clue));
    render();
    $(`[data-clue="${getGame().cluePage}"]`).focus();
  };
  for (const mode of ['daily', 'practice'])
    $(`#${mode}-mode`).onclick = () => {
      session.switchMode(mode);
      announce('');
      render();
    };
  $('#practice-puzzle').onchange = (event) => {
    session.choosePractice(Number(event.target.value));
    announce('');
    render();
  };
  $('#restart-practice').onclick = () => {
    session.restartPractice();
    announce('Practice journey restarted.');
    render();
  };

  const checkCalendar = () => {
    if (session.checkDate()) {
      render();
      announce('A new day has begun in Japan. Your new journey is ready.');
    }
    environment.update();
  };
  const calendarTimer = setInterval(checkCalendar, 60000);
  const onVisibility = () => {
    if (!document.hidden) checkCalendar();
  };
  const onStorage = (event) => {
    checkCalendar();
    if (session.receiveStorage(event.key, event.newValue)) {
      render();
      announce('Daily progress updated from another tab.');
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('storage', onStorage);
  $('#zoom-in').onclick = map.zoomIn;
  $('#zoom-out').onclick = map.zoomOut;
  $('#reset-view').onclick = map.reset;
  $('#names').onchange = (event) => map.names(event.target.checked);
  $('#help').onclick = dialogs.showTutorial;
  for (const id of ['scene-button', 'scene-footer']) $(`#${id}`).onclick = dialogs.showSettings;
  for (const id of ['about', 'map-notes', 'sources-footer'])
    $(`#${id}`).onclick = dialogs.showSources;
  $('#sound').onclick = async () => {
    const button = $('#sound');
    button.disabled = true;
    try {
      const enabled = await environment.toggleSound();
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', `${enabled ? 'Disable' : 'Enable'} ambient sound`);
      announce(enabled ? 'Ambient wind enabled.' : 'Ambient sound off.');
    } catch (error) {
      announce(error.message);
    } finally {
      button.disabled = false;
    }
  };
  const endIntro = () => {
    document.body.classList.remove('opening');
    $('#skip-intro').hidden = true;
  };
  $('#skip-intro').onclick = endIntro;
  document.body.classList.add('opening');
  const introTimer = setTimeout(endIntro, 2000);
  render();
  if (!storage.read('shogun:tutorial')) dialogs.showTutorial();

  // Dispose long-lived listeners during Vite hot replacement as well as future embedding.
  const dispose = () => {
    clearInterval(calendarTimer);
    clearTimeout(introTimer);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('storage', onStorage);
    environment.dispose();
  };
  import.meta.hot?.dispose(dispose);
  return dispose;
}
