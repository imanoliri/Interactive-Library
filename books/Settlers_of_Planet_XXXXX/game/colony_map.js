// Inline SVG tactical map renderer for Planet Five-X basin (zero external assets).

function healthColor(value) {
  if (value >= 65) return '#34d399';
  if (value >= 35) return '#f59e0b';
  return '#fb7185';
}

export function renderColonyMapSvg(state) {
  const shieldOn = state.techs.sky_shield;
  const forgeOn = state.techs.sinter_forge;
  const collarOn = state.techs.mantle_collar;
  const relayOn = state.relayActive;
  const relayPending = state.relaySignalEta > 0;
  const lanceReady = state.techs.rail_lance && state.power >= 25;
  const isVictory = state.status === 'victory';
  const siphonPct = Math.max(0, Math.min(100, state.siphon));
  const beamWidth = Math.max(3, Math.round(4 + siphonPct * 0.14));
  const beamEndY = Math.round(78 + (siphonPct / 100) * 145);

  const sectorStyles = {
    mine: { x: 108, y: 162, label: 'Mine & Kiln', color: state.lastSector === 'mine' ? '#fde047' : (forgeOn ? '#22d3ee' : '#f59e0b') },
    reactor: { x: 214, y: 174, label: 'Fusion Core', color: healthColor(state.power) },
    hydro: { x: 320, y: 158, label: 'Hydroponics', color: healthColor(state.oxygen) },
    shelter: { x: 430, y: 168, label: 'Faraday Dome', color: healthColor(state.integrity) },
    sortie: { x: 536, y: 154, label: 'Strider-IV', color: lanceReady ? '#67e8f9' : (state.braced ? '#34d399' : '#fb7185') },
  };

  const nodeMarkup = Object.entries(sectorStyles)
    .map(([id, n]) => {
      const activeRing = state.lastSector === id ? `<circle cx="${n.x}" cy="${n.y}" r="22" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="4 3"/>` : '';
      return `
        <g class="map-node" data-sector-node="${id}" tabindex="0" role="button" aria-label="${n.label}">
          ${activeRing}
          <circle cx="${n.x}" cy="${n.y}" r="16" fill="#0f172a" stroke="${n.color}" stroke-width="2.5"/>
          <circle cx="${n.x}" cy="${n.y}" r="5.5" fill="${n.color}"/>
          <text x="${n.x}" y="${n.y + 30}" text-anchor="middle" fill="#dbeafe" font-size="11" font-weight="600">${n.label}</text>
        </g>`;
    })
    .join('');

  const shieldArc = shieldOn
    ? `<path d="M 62 152 Q 320 42 578 152" fill="none" stroke="#22d3ee" stroke-width="4" opacity="0.9"/>
       <path d="M 62 152 Q 320 42 578 152" fill="none" stroke="#a5f3fc" stroke-width="1.5" stroke-dasharray="8 6" opacity="0.8"/>`
    : `<path d="M 62 152 Q 320 58 578 152" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="5 6" opacity="0.7"/>`;

  const relayBeam = relayOn || relayPending
    ? `<line x1="536" y1="142" x2="615" y2="12" stroke="${relayOn ? '#34d399' : '#f59e0b'}" stroke-width="2.5" stroke-dasharray="${relayOn ? '0' : '6 5'}"/>
       <text x="580" y="24" text-anchor="end" fill="${relayOn ? '#6ee7b7' : '#fcd34d'}" font-size="10" font-weight="700">${relayOn ? 'EARTH LINK LIVE' : '40m LIGHT LAG...'}</text>`
    : '';

  const primeRings = isVictory
    ? `<g opacity="0.9">
         <polygon points="320,16 356,36 356,76 320,96 284,76 284,36" fill="none" stroke="#fcd34d" stroke-width="2"/>
         <polygon points="320,26 347,41 347,71 320,86 293,71 293,41" fill="none" stroke="#c084fc" stroke-width="1.8"/>
         <text x="320" y="61" text-anchor="middle" fill="#fef08a" font-size="10" font-weight="700">2·3·5·7·11·13</text>
       </g>`
    : '';

  const lanceBeam = state.endReason === 'rail_lance_victory'
    ? `<line x1="536" y1="150" x2="318" y2="70" stroke="#67e8f9" stroke-width="5" opacity="0.95"/>`
    : '';

  return `
    <svg id="colonyMapSvg" viewBox="0 0 640 250" role="img" aria-label="Planet Five-X tactical colony map">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1024"/>
          <stop offset="58%" stop-color="#1e243d"/>
          <stop offset="100%" stop-color="#45271f"/>
        </linearGradient>
        <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3b261e"/>
          <stop offset="48%" stop-color="#1c1926"/>
          <stop offset="100%" stop-color="#0b1120"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="640" height="162" fill="url(#skyGrad)"/>
      <rect x="0" y="158" width="640" height="92" fill="url(#groundGrad)"/>
      <circle cx="88" cy="48" r="22" fill="#f59e0b" opacity="0.22"/>
      <circle cx="88" cy="48" r="14" fill="#fbbf24" opacity="0.55"/>

      <!-- Stars -->
      <circle cx="170" cy="24" r="1.4" fill="#e2e8f0" opacity="0.7"/>
      <circle cx="242" cy="42" r="1.2" fill="#e2e8f0" opacity="0.6"/>
      <circle cx="468" cy="30" r="1.5" fill="#e2e8f0" opacity="0.7"/>
      <circle cx="512" cy="54" r="1.2" fill="#e2e8f0" opacity="0.55"/>

      <!-- Basalt ridge silhouette -->
      <path d="M 0 162 L 66 138 L 138 156 L 210 144 L 290 158 L 368 136 L 444 156 L 520 128 L 592 146 L 640 132 L 640 166 L 0 166 Z" fill="#2a1d19"/>

      <!-- ISV Meridian Crown -->
      <g>
        <path d="M 244 26 L 396 26 L 382 38 L 258 38 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="308" y="38" width="24" height="10" fill="#475569"/>
        <text x="320" y="20" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">ISV MERIDIAN CROWN</text>
      </g>

      <!-- Harvester Siphon Beam -->
      ${isVictory ? '' : `<line x1="320" y1="48" x2="320" y2="${beamEndY}" stroke="#ef4444" stroke-width="${beamWidth}" opacity="0.45"/>
      <line x1="320" y1="48" x2="320" y2="${beamEndY}" stroke="#fecaca" stroke-width="2" stroke-dasharray="10 6" opacity="0.85"/>`}

      <!-- MHD Plasma Sky-Shield -->
      ${shieldArc}

      <!-- Earth Swarm-Relay Link -->
      ${relayBeam}

      <!-- Outer-Rim Prime-Ratio Rings on Victory -->
      ${primeRings}

      <!-- 38° Tectonic Rail-Lance Shot -->
      ${lanceBeam}

      <!-- 0.47 Hz Mantle Resonator Subsurface Lattice -->
      <g opacity="${collarOn ? '0.95' : '0.68'}">
        <path d="M 90 226 L 175 212 L 260 224 L 320 210 L 380 224 L 465 212 L 550 226" fill="none" stroke="${collarOn ? '#22d3ee' : '#a855f7'}" stroke-width="${collarOn ? '3' : '2'}" stroke-dasharray="${collarOn ? '0' : '6 5'}"/>
        <circle cx="320" cy="210" r="${collarOn ? '10' : '7'}" fill="${collarOn ? '#0891b2' : '#7e22ce'}" stroke="${collarOn ? '#a5f3fc' : '#e9d5ff'}" stroke-width="2"/>
        <text x="320" y="239" text-anchor="middle" fill="${collarOn ? '#67e8f9' : '#d8b4fe'}" font-size="10" font-weight="700">MANTLE RESONATOR · 0.47 Hz ${collarOn ? '(COLLAR LOCKED)' : '(SHEAR RISK)'}</text>
      </g>

      <!-- Surface Sectors (tap/click to execute sector op) -->
      ${nodeMarkup}
    </svg>
  `;
}
