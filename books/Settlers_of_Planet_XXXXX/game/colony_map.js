// Illustrated War-Table Map renderer for Settlers of Planet XXXXX: Colony Command.
// Renders the Nano Banana painterly Five-X volcanic basin map with atmospheric canvas FX,
// Harvester orbital siphon badge, and interactive circular sector medallion pins.

import { SECTORS } from './canon_data.js';
import { getColonyAsset, renderColonyToken } from './colony_assets.js';
import { mountColonyFx, updateColonyFx } from './colony_fx.js';

export const SECTOR_COORDS = Object.freeze({
  mine: Object.freeze({ xPct: 21, yPct: 40, label: 'Mine', accent: '#f59e0b' }),
  reactor: Object.freeze({ xPct: 23, yPct: 73, label: 'Reactor', accent: '#38bdf8' }),
  shelter: Object.freeze({ xPct: 50, yPct: 55, label: 'Shelter', accent: '#a78bfa' }),
  hydro: Object.freeze({ xPct: 77, yPct: 40, label: 'Hydro', accent: '#34d399' }),
  sortie: Object.freeze({ xPct: 79, yPct: 79, label: 'Sortie', accent: '#fb7185' }),
});

function ensureStage(container) {
  let stage = container.querySelector('.cc-map-stage');
  const mapSrc = getColonyAsset('map');
  if (!stage) {
    container.innerHTML = `
      <div class="cc-map-frame">
        <div class="cc-map-stage">
          <img class="cc-map-img" src="${mapSrc}" alt="Illustrated tactical basin map of Planet Five-X showing the Core-Drill quarry, Fusion Reactor, central Faraday Habitat Dome, emerald Hydroponics wing, and Strider-IV rover pad" draggable="false" />
          <canvas class="cc-fx-canvas" aria-hidden="true"></canvas>
          <div class="cc-fx-bursts" aria-hidden="true"></div>
          <div class="cc-harvester-badge" aria-label="Orbital Harvester Siphon"></div>
          <div class="cc-map-pins" role="group" aria-label="Colony Five-X playable sectors"></div>
        </div>
      </div>
      <div class="cc-map-legend" aria-label="Basin status legend"></div>`;
    stage = container.querySelector('.cc-map-stage');
  } else {
    const img = stage.querySelector('.cc-map-img');
    if (img && img.getAttribute('src') !== mapSrc) {
      img.setAttribute('src', mapSrc);
    }
  }
  return stage;
}

function sectorShortStatus(sector, state) {
  if (sector.id === 'mine') return state.techs.sinter_forge ? '×2 Yield' : `+${state.alloy} Al`;
  if (sector.id === 'reactor') return `${state.power}%`;
  if (sector.id === 'hydro') return `O₂ ${state.oxygen}%`;
  if (sector.id === 'shelter') return `Int ${state.integrity}%`;
  if (sector.id === 'sortie') return state.braced ? 'Braced' : 'Ready';
  return sector.lead;
}

function sectorTone(sector, state) {
  if (sector.id === 'reactor') return state.power <= 35 ? 'is-crit' : (state.power <= 60 ? 'is-warn' : 'is-ok');
  if (sector.id === 'hydro') return state.oxygen <= 35 ? 'is-crit' : (state.oxygen <= 60 ? 'is-warn' : 'is-ok');
  if (sector.id === 'shelter') return state.integrity <= 35 ? 'is-crit' : (state.integrity <= 60 ? 'is-warn' : 'is-ok');
  if (sector.id === 'sortie') return state.braced ? 'is-ok' : '';
  return state.techs.sinter_forge ? 'is-ok' : '';
}

export function renderColonyMap(container, state, onSectorSelect) {
  if (!container) return;
  const stage = ensureStage(container);
  const pinsLayer = stage.querySelector('.cc-map-pins');
  const harvesterEl = stage.querySelector('.cc-harvester-badge');
  const legendEl = container.querySelector('.cc-map-legend');
  const locked = state.status !== 'playing' || Boolean(state.pendingDilemma) || state.ap <= 0;

  if (harvesterEl) {
    const isWin = state.status === 'victory';
    const crit = !isWin && state.siphon >= 70;
    harvesterEl.className = `cc-harvester-badge${isWin ? ' is-victory' : (crit ? ' is-crit' : '')}`;
    harvesterEl.innerHTML = isWin
      ? `${renderColonyToken('swarm_relay', 'xs', 'Orbital Link')}<span>Siphon Severed</span>`
      : `${renderColonyToken('harvester', 'xs', 'Harvester')}<span>Harvester · ${state.siphon}%</span>`;
  }

  if (pinsLayer) {
    pinsLayer.innerHTML = SECTORS.map((s) => {
      const coord = SECTOR_COORDS[s.id] || { xPct: 50, yPct: 50, label: s.name };
      const tone = sectorTone(s, state);
      const stat = sectorShortStatus(s, state);
      const aria = `${s.name} led by ${s.lead}. ${s.shortEffect}. Press ${s.key}.`;
      return `
        <button type="button" class="cc-map-pin ${tone}" data-sector-node="${s.id}"
          style="left:${coord.xPct}%;top:${coord.yPct}%;" aria-label="${aria}"
          ${locked ? 'aria-disabled="true"' : ''}>
          <span class="cc-pin-medallion">
            ${renderColonyToken(s.id, 'pin', s.name)}
            <span class="cc-pin-key">${s.key}</span>
          </span>
          <span class="cc-pin-meta">
            <span class="cc-pin-name">${coord.label}</span>
            <span class="cc-pin-stat">${stat}</span>
          </span>
        </button>`;
    }).join('');

    pinsLayer.querySelectorAll('[data-sector-node]').forEach((node) => {
      const id = node.getAttribute('data-sector-node');
      node.addEventListener('click', () => {
        if (typeof onSectorSelect === 'function') onSectorSelect(id);
      });
      node.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          if (typeof onSectorSelect === 'function') onSectorSelect(id);
        }
      });
    });
  }

  if (legendEl) {
    const chips = [
      `<span class="cc-legend-chip">${renderColonyToken('sky_shield', 'xs', 'Sky-Shield')}<span>Shield ${state.techs.sky_shield ? 'ON' : 'OFF'}</span></span>`,
      `<span class="cc-legend-chip">${renderColonyToken('sinter_forge', 'xs', 'Forge')}<span>Forge ${state.techs.sinter_forge ? '×2' : 'OFF'}</span></span>`,
      `<span class="cc-legend-chip">${renderColonyToken('mantle_collar', 'xs', 'Mantle')}<span>0.47 Hz ${state.techs.mantle_collar ? 'ON' : 'OFF'}</span></span>`,
      `<span class="cc-legend-chip">${renderColonyToken('rail_lance', 'xs', 'Rail-Lance')}<span>Lance ${state.techs.rail_lance ? 'ARMED' : 'OFF'}</span></span>`,
    ];
    legendEl.innerHTML = chips.join('');
  }

  mountColonyFx(stage, state);
  updateColonyFx(state);
}

// Legacy export shim kept for compatibility with older scripts.
export function renderColonyMapSvg() {
  return `<img class="cc-map-img" src="${getColonyAsset('map')}" alt="Planet Five-X tactical basin map" />`;
}
