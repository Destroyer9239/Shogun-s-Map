export const DEFAULT_SETTINGS = Object.freeze({
  season: 'auto',
  time: 'auto',
  motion: 'system',
  quality: 'auto',
});
const OPTIONS = {
  season: ['auto', 'spring', 'summer', 'autumn', 'winter'],
  time: ['auto', 'morning', 'afternoon', 'evening', 'night'],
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
