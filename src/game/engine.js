export const COLLECTION_VERSION = '1450-v2-30';
export const EPOCH = '2026-09-18';
export const MAX_GUESSES = 5;
export function japanDate(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}
export function puzzleIndex(date, count) {
  const day = Math.floor(
    (Date.parse(`${date}T00:00:00Z`) - Date.parse(`${EPOCH}T00:00:00Z`)) / 86400000,
  );
  return ((day % count) + count) % count;
}
// Muromachi keeps the published namespace; later eras are namespaced separately.
export function storageKey(date, era = 'muromachi') {
  return era === 'muromachi'
    ? `shogun:${COLLECTION_VERSION}:${date}`
    : `shogun:eras-v1:${era}:${date}`;
}
export function newState() {
  return { guesses: [], status: 'playing' };
}
export function restoreState(value, answer, provinceIds) {
  try {
    const parsed = JSON.parse(value);
    if (!parsed || !Array.isArray(parsed.guesses)) return newState();
    const guesses = [];
    for (const id of parsed.guesses) {
      if (
        !provinceIds.includes(id) ||
        guesses.includes(id) ||
        guesses.length >= MAX_GUESSES ||
        guesses.includes(answer)
      )
        return newState();
      guesses.push(id);
    }
    return {
      guesses,
      status: guesses.includes(answer)
        ? 'won'
        : guesses.length === MAX_GUESSES
          ? 'lost'
          : 'playing',
    };
  } catch {
    return newState();
  }
}
export function guess(state, id, answer, provinceIds) {
  if (state.status !== 'playing') return { state, error: 'This journey is complete.' };
  if (!provinceIds.includes(id)) return { state, error: 'Choose a province first.' };
  if (state.guesses.includes(id))
    return { state, error: 'A banner already stands here. Choose another province.' };
  const guesses = [...state.guesses, id];
  return {
    state: {
      guesses,
      status: id === answer ? 'won' : guesses.length >= MAX_GUESSES ? 'lost' : 'playing',
    },
  };
}
// Approximate bearing between representative points on the original north-up map.
// Never infer direction from the rotated presentation coordinates.
export function direction(from, to) {
  const angle = ((Math.atan2(to[0] - from[0], from[1] - to[1]) * 180) / Math.PI + 360) % 360;
  const dirs = [
    ['N', 'north', '↑'],
    ['NE', 'northeast', '↗'],
    ['E', 'east', '→'],
    ['SE', 'southeast', '↘'],
    ['S', 'south', '↓'],
    ['SW', 'southwest', '↙'],
    ['W', 'west', '←'],
    ['NW', 'northwest', '↖'],
  ];
  const [short, name, arrow] = dirs[Math.round(angle / 45) % 8];
  return { short, name, arrow };
}
export function shareText(date, state, mode = 'daily', era = 'Muromachi') {
  return `The Shogun’s Map${mode === 'practice' ? ' · Practice' : ''} · ${era}\n${date} · ${state.status === 'won' ? state.guesses.length : 'X'}/5\n${state.guesses.map((_, i) => (state.status === 'won' && i === state.guesses.length - 1 ? '🟥' : '⬜')).join('')}\nA quiet journey through Japan.`;
}
export function automaticScene(now = new Date()) {
  const md = (now.getMonth() + 1) * 100 + now.getDate();
  // Kyoto-inspired calendar, an illustrative bloom window, not a live forecast.
  const season =
    md >= 325 && md <= 410
      ? 'spring'
      : md >= 411 && md <= 930
        ? 'summer'
        : md >= 1001 && md <= 1130
          ? 'autumn'
          : 'winter';
  const h = now.getHours();
  const time =
    h >= 5 && h < 11
      ? 'morning'
      : h >= 11 && h < 17
        ? 'afternoon'
        : h >= 17 && h < 20
          ? 'evening'
          : 'night';
  return { season, time };
}
