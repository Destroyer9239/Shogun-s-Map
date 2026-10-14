// Decorative ink vignettes, not surveyed settlements or historical trade routes.
export function mapDetails(provinces) {
  return `<g class="map-vignettes" aria-hidden="true">${provinces
    .map((p, i) => {
      const [x, y] = p.displayCenter;
      return `<g clip-path="url(#province-clip-${p.id})"><g transform="translate(${x - 10} ${y + 10})" class="close-detail"><path d="M-17 2Q-11-10-6-4T6-2T21 1M-18 5Q-9-6-3 0T20 4" class="ink-contour"/><path d="m-8 0 5-10 6 10m-8-2 2-5 2 5" class="ink-mountain"/><path d="m10 2 2-5 2 5m-4-2h4m-2 2v3" class="ink-tree"/></g>${i % 3 === 0 ? `<g transform="translate(${x + 5} ${y - 10})" class="nearest-detail ink-hamlet"><path d="M-5 0 0-4 5 0 3 1 3 5-3 5-3 1Z"/><path d="M-6 0H6M0 1V5M-3 1H3"/></g>` : ''}</g>`;
    })
    .join('')}</g>`;
}
