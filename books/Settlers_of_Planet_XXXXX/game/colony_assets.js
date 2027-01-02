// Asset resolver & circular Nano Banana medallion helper for Colony Command.
// Resolves inlined base64 data URIs (window.__CC_ASSETS__) inside standalone
// LifeOS CSP-sandboxed artifacts, or relative local paths in the book folder.

export const COLONY_TOKEN_KEYS = Object.freeze([
  'mine',
  'reactor',
  'hydro',
  'shelter',
  'sortie',
  'sky_shield',
  'sinter_forge',
  'mantle_collar',
  'swarm_relay',
  'rail_lance',
  'overdrive',
  'harvester',
]);

export function getColonyAsset(key) {
  if (typeof window !== 'undefined' && window.__CC_ASSETS__ && typeof window.__CC_ASSETS__[key] === 'string') {
    return window.__CC_ASSETS__[key];
  }
  if (key === 'map') return 'colony_map.jpg';
  return `tokens/${key}.webp`;
}

export function renderColonyToken(key, sizeClass = 'md', label = '') {
  const safeKey = COLONY_TOKEN_KEYS.includes(key) ? key : 'shelter';
  const src = getColonyAsset(safeKey);
  const safeLabel = String(label || '').replace(/"/g, '&quot;');
  const titleAttr = safeLabel ? ` title="${safeLabel}"` : '';
  const altAttr = safeLabel ? ` alt="${safeLabel}"` : ' alt="" aria-hidden="true"';
  return `<span class="cc-tok cc-tok-${sizeClass}"${titleAttr}><img src="${src}"${altAttr} draggable="false" /></span>`;
}
