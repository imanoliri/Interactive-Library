// Asset resolver & circular Nano Banana medallion helper for Runecaster.
// Resolves inlined base64 data URIs (window.__RC_ASSETS__) inside standalone
// LifeOS CSP-sandboxed artifacts, or relative local paths in the book folder.

export const RUNECASTER_TOKEN_KEYS = Object.freeze([
  'rune_water',
  'rune_fire',
  'rune_trees',
  'rune_earth',
  'rune_wind',
  'rune_lightning',
  'rune_sun',
  'grimoire',
  'foe_fire_elemental',
  'foe_walking_tree',
  'foe_earth_golem',
  'foe_magnetic_golem',
  'foe_lava_golem',
  'foe_wind_fury',
  'foe_swordfish',
  'foe_fire_avatar',
  'foe_lich_king',
  'foe_enderdragon',
  'ui_ward_heart',
  'ui_trial_swords',
]);

export function getRunecasterAsset(key) {
  if (typeof window !== 'undefined' && window.__RC_ASSETS__ && typeof window.__RC_ASSETS__[key] === 'string') {
    return window.__RC_ASSETS__[key];
  }
  if (key === 'altar') return 'runecaster_altar.jpg';
  return `tokens/${key}.webp`;
}

function renderMedallion(assetKey, sizeClass = 'md', label = '', extraClass = '') {
  const safeKey = RUNECASTER_TOKEN_KEYS.includes(assetKey) ? assetKey : 'grimoire';
  const src = getRunecasterAsset(safeKey);
  const safeLabel = String(label || '').replace(/"/g, '&quot;');
  const titleAttr = safeLabel ? ` title="${safeLabel}"` : '';
  const altAttr = safeLabel ? ` alt="${safeLabel}"` : ' alt="" aria-hidden="true"';
  const cls = ['rc-medallion', `rc-med-${sizeClass}`, extraClass].filter(Boolean).join(' ');
  return `<span class="${cls}"${titleAttr}><img src="${src}"${altAttr} draggable="false" /></span>`;
}

export function renderRuneMedallion(runeId, sizeClass = 'sm', label = '', extraClass = '') {
  return renderMedallion(`rune_${runeId}`, sizeClass, label, extraClass);
}

export function renderFoeMedallion(foeId, sizeClass = 'lg', label = '', extraClass = '') {
  return renderMedallion(`foe_${foeId}`, sizeClass, label, extraClass);
}

export function renderUiToken(key, sizeClass = 'xs', label = '', extraClass = '') {
  return renderMedallion(key, sizeClass, label, extraClass);
}
