// Files in public/ must be found wherever the game is hosted: at a site root, or in a folder such
// as GitHub Pages' /Shogun-s-Map/. Vite fills in BASE_URL; the Node test runner has no such value.
const base = import.meta.env?.BASE_URL ?? '/';

export const assetUrl = (path) => `${base}${path}`;
