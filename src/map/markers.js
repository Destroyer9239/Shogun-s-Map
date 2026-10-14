// Original shaded wooden counters; inspired materials, not historical replicas.
export const markerDefs = `<linearGradient id="marker-wood" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#a47b43"/><stop offset=".28" stop-color="#e3c991"/><stop offset=".7" stop-color="#c8a567"/><stop offset="1" stop-color="#aa8149"/></linearGradient><linearGradient id="marker-lacquer" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a65942"/><stop offset="1" stop-color="#542f25"/></linearGradient>`;
export function marker(era, number, won = false) {
  const crests = {
    heian: '<path d="M0-26Q-4-23 0-20Q4-23 0-26Z" fill="#eddbaf"/>',
    kamakura: '<path d="M0-26 3-21H-3Z" fill="#eddbaf"/>',
    muromachi: '<path d="M-3-24H3M-3-22H3" stroke="#eddbaf" stroke-width=".8"/>',
    sengoku: '<path d="m0-27 2 2-2 2-2-2Zm-2 3 2 2-2 2-2-2Zm4 0 2 2-2 2-2-2Z" fill="#e3c47f"/>',
    edo: '<circle cy="-23" r="2" fill="none" stroke="#eddbaf" stroke-width=".8"/>',
  };
  const numerals = ['一', '二', '三', '四', '五'];
  const shape =
    era === 'heian'
      ? 'M-6 0V-20Q-6-28 0-28Q6-28 6-20V0Z'
      : era === 'edo'
        ? 'M-7 0-6-20 0-26 6-20 7 0Z'
        : 'M-6 0-6-25 6-25 6 0Z';
  return `<g class="wood-marker" data-marker-era="${era}"><ellipse cx="4" cy="3" rx="10" ry="2.5" fill="#372918" opacity=".25"/><ellipse cx="1" cy="1" rx="9" ry="3" fill="#493321"/><ellipse cx="1" cy="0" rx="8" ry="2.4" fill="#a0814a"/><path d="M-6 1 0 3 8 0 5-3Z" fill="#65482d"/><path class="marker-side" d="M6 0 10-3 10-25 6-25Z"/><path class="marker-face" d="${shape}"/><path d="M-3-20V-3M3-23V-3" stroke="#815629" stroke-width=".35" opacity=".4"/><path class="marker-ink" d="M-4-20H4V-6H-4Z" opacity="${won ? 1 : 0.83}"/>${crests[era] || crests.muromachi}<text class="marker-number" x="0" y="-11">${number ? numerals[number - 1] : '印'}</text><path d="M-7 1 6 2 9 0" fill="none" stroke="#e4c996" stroke-width=".7"/>${era === 'muromachi' || era === 'kamakura' || era === 'sengoku' ? `<path d="M7-28V-2" stroke="#5a4027" stroke-width="1.8"/><path d="M6.7-28V-3" stroke="#ddbc7a" stroke-width=".55"/><path d="M7-27Q13-29 20-25L19-10Q13-14 7-12Z" class="marker-ink"/><path d="M7-26Q12-28 15-25V-12Q11-14 7-12Z" fill="#fce5b5" opacity=".12"/><path d="M15-25 14-13" stroke="#321f19" opacity=".3" stroke-width=".65"/><circle cx="12" cy="-20" r="2.2" fill="none" stroke="#ead7ae" stroke-width=".6"/>` : ''}${era === 'kamakura' ? '<path d="M-6-4H6M-6-3H6" stroke="#5e492d" stroke-width=".6"/>' : ''}${won ? '<circle cx="0" cy="-23" r="1.3" fill="#f8dfa0"/>' : ''}<path d="M-5-24V-2" stroke="#fff1bd" opacity=".5" stroke-width=".65"/><path d="M-6 0H6" stroke="#f6dfb0" stroke-width=".65"/></g>`;
}
