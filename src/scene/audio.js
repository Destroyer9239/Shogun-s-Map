import { assetUrl } from '../utils/asset-url.js';

export const tracks = [
  {
    title: 'Ishikari Lore',
    src: assetUrl('assets/music/ishikari-lore.mp3'),
    author: 'Kevin MacLeod (incompetech.com)',
    source: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100192',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
  {
    title: 'Finding Movement',
    src: assetUrl('assets/music/finding-movement.mp3'),
    author: 'Kevin MacLeod (incompetech.com)',
    source: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100693',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
];

// Locally hosted, unmodified recordings; independently controlled wooden effects.
export function createSoundscape() {
  let context, master, musicBus, effectsBus;
  let enabled = false,
    music = true,
    effects = true,
    volume = 0.32,
    trackIndex = 0,
    failures = 0;
  const player = new Audio();
  player.preload = 'none';
  function notify() {
    window.dispatchEvent(
      new CustomEvent('soundtrackchange', {
        detail: { title: tracks[trackIndex].title, failed: failures >= tracks.length },
      }),
    );
  }
  function loadTrack() {
    player.src = tracks[trackIndex].src;
    notify();
  }
  async function play() {
    if (enabled && music && !document.hidden && failures < tracks.length) {
      try {
        await player.play();
      } catch (error) {
        if (error.name !== 'AbortError') notify();
      }
    }
  }
  function next() {
    player.pause();
    trackIndex = (trackIndex + 1) % tracks.length;
    loadTrack();
    void play();
  }
  player.addEventListener('ended', () => {
    failures = 0;
    next();
  });
  // Skip at most one full pass of the playlist before reporting the failure.
  player.addEventListener('error', () => {
    failures++;
    if (failures < tracks.length) next();
    else notify();
  });
  loadTrack();
  function levels() {
    if (!context) return;
    master.gain.setTargetAtTime(enabled ? volume : 0, context.currentTime, 0.12);
    musicBus.gain.setTargetAtTime(music ? 0.7 : 0, context.currentTime, 0.15);
    effectsBus.gain.setTargetAtTime(effects ? 1 : 0, context.currentTime, 0.03);
  }
  async function toggle() {
    if (!context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) throw Error('Sound is unavailable in this browser.');
      context = new AudioContext();
      master = context.createGain();
      musicBus = context.createGain();
      effectsBus = context.createGain();
      master.gain.value = 0;
      musicBus.connect(master);
      effectsBus.connect(master);
      master.connect(context.destination);
      context.createMediaElementSource(player).connect(musicBus);
    }
    if (!enabled) await context.resume();
    enabled = !enabled;
    levels();
    if (enabled) {
      failures = 0;
      void play();
    } else player.pause();
    return enabled;
  }
  function tone(frequency, when, duration, strength = 0.2, bright = false) {
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, when);
    gain.gain.linearRampToValueAtTime(strength, when + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    gain.connect(effectsBus);
    for (const [multiple, amplitude] of [
      [1, 1],
      [2, 0.22],
      [3, 0.08],
    ]) {
      const osc = context.createOscillator(),
        partial = context.createGain();
      osc.type = bright ? 'triangle' : 'sine';
      osc.frequency.value = frequency * multiple;
      partial.gain.value = amplitude;
      osc.connect(partial).connect(gain);
      osc.start(when);
      osc.stop(when + duration + 0.03);
      osc.onended = () => {
        osc.disconnect();
        partial.disconnect();
      };
    }
    setTimeout(() => gain.disconnect(), (duration + 1) * 1000);
  }
  // Original synthesized wooden tap, with a short chord on a discovery.
  function place(won = false) {
    if (!enabled || !effects || !context || document.hidden) return;
    if (context.state === 'suspended') context.resume().catch(() => {});
    const t = context.currentTime;
    tone(170, t, 0.095, 0.42, true);
    tone(480, t + 0.015, 0.07, 0.09);
    if (won)
      [0, 4, 7, 12].forEach((n, i) => tone(261.63 * 2 ** (n / 12), t + 0.12 + i * 0.18, 1.7, 0.17));
    else tone(196, t + 0.08, 0.6, 0.09);
  }
  const onVisibility = () => {
    if (!context) return;
    if (document.hidden) {
      player.pause();
      context.suspend().catch(() => {});
    } else if (enabled)
      context
        .resume()
        .then(play)
        .catch(() => {});
  };
  const onPageHide = () => {
    player.pause();
    context?.suspend().catch(() => {});
  };
  const onPageShow = () => {
    if (enabled)
      context
        .resume()
        .then(play)
        .catch(() => {});
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('pageshow', onPageShow);
  return {
    toggle,
    place,
    next() {
      failures = 0;
      next();
    },
    setEra() {},
    configure(options) {
      music = options.music ?? music;
      effects = options.effects ?? effects;
      volume = Math.max(0, Math.min(1, options.volume ?? volume));
      levels();
      if (!music) player.pause();
      else void play();
    },
    get enabled() {
      return enabled;
    },
    get track() {
      return tracks[trackIndex];
    },
    dispose() {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
      player.pause();
      player.removeAttribute('src');
      enabled = false;
      context?.close().catch(() => {});
      context = null;
    },
  };
}
