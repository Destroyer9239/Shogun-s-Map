import { automaticScene } from '../game/engine.js';
import { createSoundscape } from './audio.js';
import { assetUrl } from '../utils/asset-url.js';

export function createEnvironment(settings, onChange) {
  const bg = document.querySelector('#landscape');
  const particles = document.querySelector('#particles');
  let token = 0,
    active = null,
    particleKey = null;
  const sound = createSoundscape();
  function update() {
    const auto = automaticScene();
    const season = settings.season === 'auto' ? auto.season : settings.season;
    // Lighting always follows the computer clock, including after tab resume.
    const time = auto.time;
    document.body.dataset.season = season;
    document.body.dataset.time = time;
    document.body.classList.toggle('reduce-motion', settings.motion === 'reduce');
    const labels = {
      spring: 'Spring blossoms',
      summer: 'Green season',
      autumn: 'Autumn leaves',
      winter: 'Winter stillness',
    };
    document.querySelector('#scene-label').textContent = labels[season];
    const light =
      settings.quality === 'light' ||
      (settings.quality === 'auto' && navigator.connection?.saveData);
    const path = assetUrl(`assets/${season}${light ? '-small' : ''}.webp`);
    if (active !== path) {
      active = path;
      const current = ++token;
      const img = new Image();
      img.onload = () => {
        if (current !== token) return;
        bg.style.backgroundImage = `url("${path}")`;
        document.body.classList.remove('asset-fallback');
        document.querySelector('#asset-status').textContent = '';
      };
      img.onerror = () => {
        if (current === token) {
          document.body.classList.add('asset-fallback');
          bg.style.backgroundImage = 'none';
          document.querySelector('#asset-status').textContent = '';
        }
      };
      img.src = path;
    }
    const count = light ? 12 : 26;
    let glow = document.querySelector('#fireflies');
    if (!glow) {
      glow = document.createElement('div');
      glow.id = 'fireflies';
      glow.setAttribute('aria-hidden', 'true');
      bg.parentElement.append(glow);
      glow.innerHTML = Array.from(
        { length: 24 },
        (_, i) =>
          `<i style="--x:${8 + ((i * 37) % 84)}%;--y:${18 + ((i * 13) % 44)}%;--delay:${-i * 1.3}s;--duration:${8 + (i % 7)}s;--drift:${20 + (i % 5) * 12}px"></i>`,
      ).join('');
    }
    let moon = document.querySelector('#moonlight');
    if (!moon) {
      moon = document.createElement('div');
      moon.id = 'moonlight';
      moon.setAttribute('aria-hidden', 'true');
      bg.parentElement.append(moon);
    }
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
  // A small parallax on the photographed garden; mouse only, and never under reduced motion.
  let frame;
  const onPointerMove = (event) => {
    if (
      event.pointerType !== 'mouse' ||
      settings.motion === 'reduce' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty(
        '--look-x',
        `${(event.clientX / innerWidth - 0.5) * -7}px`,
      );
      document.documentElement.style.setProperty(
        '--look-y',
        `${(event.clientY / innerHeight - 0.5) * -3}px`,
      );
    });
  };
  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(update, 150);
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', onResize);
  function dispose() {
    ++token;
    cancelAnimationFrame(frame);
    clearTimeout(resizeTimer);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    sound.dispose();
  }
  update();
  return {
    update,
    toggleSound: sound.toggle,
    playPlacement: sound.place,
    sound,
    dispose,
  };
}
