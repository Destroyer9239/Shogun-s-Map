import { provinces, provinceIds, provincesById } from './data/provinces.js';
import { eras, eraById } from './data/eras.js';
import { direction } from './game/engine.js';
import { createSession } from './game/session.js';
import { createMap } from './map/create-map.js';
import { createEnvironment } from './scene/environment.js';
import { loadSettings } from './scene/settings.js';
import { createStorage } from './utils/storage.js';
import { $, escapeHtml as esc } from './utils/dom.js';
import { appTemplate } from './ui/app-template.js';
import { createDialogs } from './ui/dialogs.js';
import { createRenderer } from './ui/render.js';

export function startGame() {
  const storage = createStorage();
  const settings = loadSettings(storage);
  const session = createSession({ provinceIds, storage });
  const getGame = () => session.current;
  $('#app').innerHTML = appTemplate({
    provinces,
    puzzles: getGame().puzzles,
    eras,
    storageAvailable: storage.available,
  });
  const announce = (text) => {
    $('#feedback').textContent = text;
    if (document.body.classList.contains('map-expanded')) $('#map-hover').textContent = text;
  };
  const map = createMap(
    $('#map-host'),
    (id) => {
      session.select(id);
      renderer.updateSelection();
      map.update(getGame().state, getGame().puzzle.answer, getGame().selection, getGame().eraId);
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
    sound: environment.sound,
    onSceneChange: environment.update,
    onEndIntro: () => endIntro(),
    onReplayIntro: () => startIntro(false),
    getGame,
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
    map.update(getGame().state, getGame().puzzle.answer, getGame().selection, getGame().eraId);
  };
  const placeBanner = () => {
    const result = session.confirm();
    if (result.rolledOver) {
      render();
      return announce('A new day has begun in Japan. Your new journey is ready.');
    }
    if (result.error) {
      render();
      return announce(result.error);
    }
    const { state, selection, puzzle } = getGame();
    environment.playPlacement(state.status === 'won');
    render();
    if (state.status !== 'playing') {
      // Bring the discovery into view inside the scrolling clue panel.
      const content = $('.scroll-content'),
        resultPanel = $('#result');
      content.scrollTo({
        top: resultPanel.offsetTop - content.offsetTop - 12,
        behavior:
          settings.motion === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
      });
      resultPanel.setAttribute('tabindex', '-1');
      resultPanel.focus({ preventScroll: true });
    }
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
  $('#place-banner').onclick = placeBanner;
  $('#fullscreen-place').onclick = placeBanner;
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
  $('#era-picker').onchange = (event) => {
    if (!session.switchEra(event.target.value)) return;
    const { eraId, puzzles } = getGame();
    environment.sound.setEra(eraId);
    $('#practice-puzzle').innerHTML = puzzles
      .map(
        (p, i) =>
          `<option value="${i}">${String(i + 1).padStart(2, '0')} · ${esc(p.title)}</option>`,
      )
      .join('');
    map.reset();
    render();
    announce(`${eraById[eraId].name} · ${eraById[eraId].year}`);
  };
  $('.era-timeline').onclick = (event) => {
    const button = event.target.closest('[data-era-choice]');
    if (!button) return;
    $('#era-picker').value = button.dataset.eraChoice;
    $('#era-picker').dispatchEvent(new Event('change'));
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
  const onSoundtrackChange = (event) => {
    const label = $('#now-playing');
    if (label)
      label.textContent = event.detail.failed
        ? 'Recordings unavailable. Try Next track.'
        : event.detail.title;
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('storage', onStorage);
  window.addEventListener('soundtrackchange', onSoundtrackChange);
  $('#zoom-in').onclick = map.zoomIn;
  $('#zoom-out').onclick = map.zoomOut;
  $('#reset-view').onclick = map.reset;
  $('#names').onchange = (event) => map.names(event.target.checked);
  $('#help').onclick = () => {
    tutorialAfterIntro = false;
    endIntro();
    dialogs.showTutorial();
  };
  for (const id of ['scene-button', 'scene-footer']) $(`#${id}`).onclick = dialogs.showSettings;
  for (const id of ['about', 'map-notes', 'sources-footer'])
    $(`#${id}`).onclick = dialogs.showSources;
  $('#sound').onclick = async () => {
    const button = $('#sound');
    button.disabled = true;
    try {
      const enabled = await environment.toggleSound();
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', `${enabled ? 'Mute' : 'Enable'} music and sounds`);
      $('#sound .sound-label').textContent = enabled ? 'Mute' : 'Listen';
      announce(enabled ? 'Music and marker sounds on.' : 'The garden is quiet.');
    } catch (error) {
      announce(error.message);
    } finally {
      button.disabled = false;
    }
  };

  // The map can take over the viewport; outside controls become inert while it does.
  const mapPaper = $('.parchment');
  let fullscreenFallback = false;
  function syncFullscreen() {
    const active = !!document.fullscreenElement || fullscreenFallback;
    document.body.classList.toggle('map-expanded', active);
    for (const el of document.querySelectorAll(
      '.masthead,.scene-caption,.journey-bar,.mobile-clue,.clue-scroll,footer,.skip-link',
    ))
      el.inert = active;
    $('#fullscreen-map').setAttribute('aria-label', active ? 'Exit full screen map' : 'Expand map');
    $('#fullscreen-map').textContent = active ? '×' : '⛶';
  }
  $('#fullscreen-map').onclick = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    if (fullscreenFallback) {
      fullscreenFallback = false;
      syncFullscreen();
      return;
    }
    try {
      if (!mapPaper.requestFullscreen) throw Error();
      await mapPaper.requestFullscreen();
    } catch {
      fullscreenFallback = true;
      syncFullscreen();
    }
  };
  const onFullscreenChange = syncFullscreen;
  const onKeydown = (event) => {
    if (event.key === 'Escape' && fullscreenFallback) {
      fullscreenFallback = false;
      syncFullscreen();
    }
  };
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('keydown', onKeydown);

  let introTimer;
  let tutorialAfterIntro = false;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  function endIntro() {
    clearTimeout(introTimer);
    document.body.classList.remove('opening');
    $('#skip-intro').hidden = true;
    if (tutorialAfterIntro) {
      tutorialAfterIntro = false;
      if (!$('#modal').open) dialogs.showTutorial();
    }
  }
  function startIntro(withTutorial = false) {
    clearTimeout(introTimer);
    tutorialAfterIntro = withTutorial;
    if (settings.motion === 'reduce' || motionPreference.matches) {
      endIntro();
      return;
    }
    document.body.classList.remove('opening');
    void document.body.offsetWidth;
    document.body.classList.add('opening');
    $('#skip-intro').hidden = false;
    introTimer = setTimeout(endIntro, 2800);
  }
  const onMotionChange = () => {
    if (motionPreference.matches) endIntro();
  };
  $('#skip-intro').onclick = endIntro;
  motionPreference.addEventListener('change', onMotionChange);
  render();
  startIntro(storage.read('shogun:tutorial') !== 'table-v2');

  // Dispose long-lived listeners during Vite hot replacement as well as future embedding.
  const dispose = () => {
    clearInterval(calendarTimer);
    clearTimeout(introTimer);
    document.removeEventListener('visibilitychange', onVisibility);
    document.removeEventListener('fullscreenchange', onFullscreenChange);
    document.removeEventListener('keydown', onKeydown);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('soundtrackchange', onSoundtrackChange);
    motionPreference.removeEventListener('change', onMotionChange);
    environment.dispose();
    map.dispose();
  };
  import.meta.hot?.dispose(dispose);
  return dispose;
}
