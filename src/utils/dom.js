// Cache stable page elements. Dynamic result/dialog controls are looked up on demand.
const elements = new Map();
export function $(selector) {
  const cached = elements.get(selector);
  if (cached?.isConnected) return cached;
  const element = document.querySelector(selector);
  if (element) elements.set(selector, element);
  return element;
}

export function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}
