import { automaticScene } from '../game/engine.js';
export function createEnvironment(settings, onChange) {
  const bg = document.querySelector('#landscape');
  const particles = document.querySelector('#particles');
  let token = 0,
    audio = null,
    active = null,
    particleKey = null;
  function update() {
    const auto = automaticScene();
    const season = settings.season === 'auto' ? auto.season : settings.season;
    const time = settings.time === 'auto' ? auto.time : settings.time;
    document.body.dataset.season = season;
    document.body.dataset.time = time;
    document.body.classList.toggle('reduce-motion', settings.motion === 'reduce');
    const labels = {
      spring: 'Spring blossoms',
      summer: 'Green season',
      autumn: 'Autumn leaves',
      winter: 'Winter stillness',
    };
    document.querySelector('#scene-label').textContent =
      `${labels[season]} · ${time === 'morning' ? 'Sunrise' : time[0].toUpperCase() + time.slice(1)}`;
    const light =
      settings.quality === 'light' ||
      (settings.quality === 'auto' && (innerWidth < 760 || navigator.connection?.saveData));
    const path = `/assets/${season}${light ? '-small' : ''}.webp`;
    if (active !== path) {
      active = path;
      const current = ++token;
      const img = new Image();
      img.onload = () => {
        if (current !== token) return;
        bg.style.backgroundImage = `url("${path}")`;
        document.body.classList.remove('asset-fallback');
        document.querySelector('#asset-status').textContent =
          'A Kyoto-inspired garden · no time limit';
      };
      img.onerror = () => {
        if (current === token) {
          document.body.classList.add('asset-fallback');
          bg.style.backgroundImage = 'none';
          document.querySelector('#asset-status').textContent =
            'Lightweight landscape · scenery image unavailable';
        }
      };
      img.src = path;
    }
    const count = light ? 12 : 26;
    if (particleKey !== `${season}-${count}`) {
      particleKey = `${season}-${count}`;
      particles.innerHTML = Array.from(
        { length: season === 'summer' ? 8 : count },
        (_, i) =>
          `<i style="--x:${(i * 37) % 101}%;--delay:${-i * 1.7}s;--duration:${12 + ((i * 7) % 14)}s;--size:${3 + (i % 4) * 2}px;--drift:${40 + ((i * 29) % 180)}px"></i>`,
      ).join('');
    }
    onChange?.();
  }
  async function toggleSound() {
    if (audio) {
      await audio.close();
      audio = null;
      return false;
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) throw Error('Audio is unavailable in this browser.');
    audio = new Audio();
    await audio.resume();
    const buffer = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate),
      data = buffer.getChannelData(0);
    let previous = 0;
    for (let i = 0; i < data.length; i++) {
      previous = (previous + Math.random() * 0.04 - 0.02) / 1.015;
      data[i] = previous;
    }
    const wind = audio.createBufferSource();
    wind.buffer = buffer;
    wind.loop = true;
    const low = audio.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = 600;
    const gain = audio.createGain();
    gain.gain.value = 0.28;
    wind.connect(low).connect(gain).connect(audio.destination);
    wind.start();
    // A slow, original synthesized wind bed. No external recordings or autoplay.
    return true;
  }
  const onVisibility = () => {
    if (audio) (document.hidden ? audio.suspend() : audio.resume()).catch(() => {});
  };
  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(update, 150);
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('resize', onResize);
  function dispose() {
    ++token;
    clearTimeout(resizeTimer);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('resize', onResize);
    if (audio) {
      audio.close().catch(() => {});
      audio = null;
    }
  }
  update();
  return { update, toggleSound, dispose };
}
