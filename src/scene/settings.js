// Lighting is no longer a preference: it always follows the computer's clock.
export const DEFAULT_SETTINGS = Object.freeze({
  season: 'auto',
  motion: 'system',
  quality: 'auto',
});
const OPTIONS = {
  season: ['auto', 'spring', 'summer', 'autumn', 'winter'],
  motion: ['system', 'reduce'],
  quality: ['auto', 'full', 'light'],
};

export function loadSettings(storage) {
  const settings = { ...DEFAULT_SETTINGS };
  try {
    const saved = JSON.parse(storage.read('shogun:settings'));
    for (const key of Object.keys(settings)) {
      if (OPTIONS[key].includes(saved?.[key])) settings[key] = saved[key];
    }
  } catch {
    /* Corrupt preferences fall back to device/calendar defaults. */
  }
  return settings;
}
