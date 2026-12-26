// UI controller for Settlers of Planet XXXXX: Colony Command.
// Offline, zero external dependencies, Issue-#55-safe in-flow UI.

import { CANON_CONSTANTS, SECTORS, TECHS } from './canon_data.js';
import {
  canFireRailLance,
  canUnlockTech,
  createInitialState,
  endCycle,
  fireRailLance,
  getEffectiveThreat,
  loadStats,
  performSectorAction,
  resolveDilemma,
  saveRunStats,
  triggerRedlineOverdrive,
  unlockTech,
} from './engine.js';
import { renderColonyMapSvg } from './colony_map.js';

function getSafeStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function barColor(value, invert = false) {
  if (invert) {
    if (value >= 75) return '#ef4444';
    if (value >= 45) return '#f59e0b';
    return '#22d3ee';
  }
  if (value >= 65) return '#34d399';
  if (value >= 35) return '#f59e0b';
  return '#fb7185';
}

function createAudioFx() {
  let enabled = false;
  let ctx = null;
  function beep(freq, duration = 0.08, type = 'triangle', gainVal = 0.04) {
    if (!enabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!ctx) ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = gainVal;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio unavailable in headless or restricted WebViews
    }
  }
  return {
    isEnabled: () => enabled,
    toggle: () => { enabled = !enabled; return enabled; },
    action: () => beep(440, 0.07, 'triangle', 0.035),
    tech: () => { beep(523, 0.08, 'sine', 0.045); setTimeout(() => beep(659, 0.12, 'sine', 0.04), 70); },
    warn: () => beep(210, 0.12, 'sawtooth', 0.035),
    win: () => { beep(523, 0.12); setTimeout(() => beep(659, 0.12), 90); setTimeout(() => beep(784, 0.24), 180); },
  };
}

function bootColonyCommand() {
  const storage = getSafeStorage();
  const sfx = createAudioFx();
  let state = createInitialState('standard');
  let statsSavedForRun = false;
  let stats = loadStats(storage);

  const els = {
    hudClock: document.getElementById('hudClock'),
    hudCycle: document.getElementById('hudCycle'),
    hudAp: document.getElementById('hudAp'),
    diffStandardBtn: document.getElementById('diffStandardBtn'),
    diffHardcoreBtn: document.getElementById('diffHardcoreBtn'),
    sfxToggleBtn: document.getElementById('sfxToggleBtn'),
    restartBtn: document.getElementById('restartBtn'),
    endBanner: document.getElementById('endBanner'),
    dilemmaBanner: document.getElementById('dilemmaBanner'),
    relayStatusBadge: document.getElementById('relayStatusBadge'),
    colonyMapWrap: document.getElementById('colonyMapWrap'),
    gaugesWrap: document.getElementById('gaugesWrap'),
    materialsWrap: document.getElementById('materialsWrap'),
    threatBox: document.getElementById('threatBox'),
    braceBadge: document.getElementById('braceBadge'),
    sectorActions: document.getElementById('sectorActions'),
    redlineBtn: document.getElementById('redlineBtn'),
    endCycleBtn: document.getElementById('endCycleBtn'),
    railLanceWrap: document.getElementById('railLanceWrap'),
    fireLanceBtn: document.getElementById('fireLanceBtn'),
    techCountBadge: document.getElementById('techCountBadge'),
    techList: document.getElementById('techList'),
    missionLog: document.getElementById('missionLog'),
    statsRow: document.getElementById('statsRow'),
  };

  function commitState(next, soundKind = 'none') {
    state = next;
    if (state.status !== 'playing' && !statsSavedForRun) {
      stats = saveRunStats(storage, state);
      statsSavedForRun = true;
      if (state.status === 'victory') sfx.win();
      else sfx.warn();
    } else if (soundKind === 'action') {
      sfx.action();
    } else if (soundKind === 'tech') {
      sfx.tech();
    } else if (soundKind === 'warn') {
      sfx.warn();
    }
    render();
  }

  function restart(difficulty = state.difficulty) {
    statsSavedForRun = false;
    commitState(createInitialState(difficulty), 'action');
  }

  function renderGauge(label, value, extraClass = '', invert = false, suffix = '%') {
    const color = barColor(value, invert);
    return `
      <div class="cc-gauge ${extraClass}">
        <div class="cc-gauge-row">
          <span class="cc-gauge-label">${escapeHtml(label)}</span>
          <span class="cc-gauge-val" style="color:${color}">${value}${suffix}</span>
        </div>
        <div class="cc-bar">
          <div class="cc-bar-fill" style="width:${Math.max(0, Math.min(100, value))}%;background:${color}"></div>
        </div>
      </div>`;
  }

  function render() {
    els.hudClock.textContent = state.clock;
    els.hudCycle.textContent = `Cycle ${state.cycle} / ${state.maxCycles} · ${state.act}`;
    els.hudAp.textContent = `AP ${state.ap} / ${state.maxAp}`;

    els.diffStandardBtn.classList.toggle('active', state.difficulty === 'standard');
    els.diffHardcoreBtn.classList.toggle('active', state.difficulty === 'hardcore');
    els.sfxToggleBtn.textContent = `SFX: ${sfx.isEnabled() ? 'On' : 'Off'}`;
    els.sfxToggleBtn.setAttribute('aria-pressed', String(sfx.isEnabled()));

    if (state.relayActive) {
      els.relayStatusBadge.textContent = 'Earth Link: Sora Chen Live';
      els.relayStatusBadge.style.color = '#6ee7b7';
    } else if (state.relaySignalEta > 0) {
      els.relayStatusBadge.textContent = `Earth Link: ETA ${state.relaySignalEta} cyc (40m lag)`;
      els.relayStatusBadge.style.color = '#fde68a';
    } else {
      els.relayStatusBadge.textContent = 'Earth Link: Offline';
      els.relayStatusBadge.style.color = '#97a9cc';
    }

    els.braceBadge.classList.toggle('cc-hidden', !state.braced);

    // Victory / Defeat banner
    if (state.status !== 'playing') {
      const isWin = state.status === 'victory';
      els.endBanner.className = `cc-banner ${isWin ? 'victory' : 'defeat'}`;
      const epilogue = isWin
        ? state.endReason === 'rail_lance_victory'
          ? 'You severed Korr’s Harvester siphon at 38°! Fourteen minutes and six seconds later, prime-ratio rings (2, 3, 5, 7, 11, 13) bloomed across Five-X’s sky. Hal broadcasts the Sovereignty Charter as Humanity steps onto an interstellar threshold.'
          : 'Envoy-Prime Sora Chen’s Contact Protocol forced Commander Korr to stand down before crustal cascade. Colony Five-X survives sovereign and intact.'
        : (state.log[0] ? state.log[0].message : 'Colony Five-X fell during the siege.');
      els.endBanner.innerHTML = `
        <h2>${isWin ? '🏆 Five-X Sovereign — Victory!' : '⚠️ Colony Lost — Defeat'} · Rank ${escapeHtml(state.rank)}</h2>
        <p>${escapeHtml(epilogue)}</p>
        <p><strong>Score:</strong> ${state.score} · <strong>Cycle:</strong> ${state.cycle}/${state.maxCycles} · <strong>Techs:</strong> ${Object.values(state.techs).filter(Boolean).length}/5 · <strong>Actions:</strong> ${state.actionsTaken}</p>
        <button id="playAgainBtn" class="cc-cta-btn cc-cta-restart" type="button">Play Again (N)</button>
      `;
      const playAgainBtn = document.getElementById('playAgainBtn');
      if (playAgainBtn) playAgainBtn.addEventListener('click', () => restart());
    } else {
      els.endBanner.className = 'cc-banner cc-hidden';
      els.endBanner.innerHTML = '';
    }

    // Active canon dilemma (in-flow)
    if (state.status === 'playing' && state.pendingDilemma) {
      const d = state.pendingDilemma;
      els.dilemmaBanner.className = 'cc-banner';
      els.dilemmaBanner.innerHTML = `
        <h2>⚡ ${escapeHtml(d.title)} <span style="font-size:0.78rem;font-weight:600;color:#fde68a">(${escapeHtml(d.speaker)})</span></h2>
        <p>${escapeHtml(d.prompt)}</p>
        <div class="cc-dilemma-choices">
          ${d.choices
            .map(
              (c) => `<button class="cc-choice-btn" type="button" data-dilemma-choice="${escapeHtml(c.id)}">
                <strong>${escapeHtml(c.label)}</strong>
                <span>${escapeHtml(c.summary)}</span>
              </button>`
            )
            .join('')}
        </div>
      `;
      els.dilemmaBanner.querySelectorAll('[data-dilemma-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          commitState(resolveDilemma(state, btn.getAttribute('data-dilemma-choice')), 'action');
        });
      });
    } else {
      els.dilemmaBanner.className = 'cc-banner cc-hidden';
      els.dilemmaBanner.innerHTML = '';
    }

    // Tactical SVG Map
    els.colonyMapWrap.innerHTML = renderColonyMapSvg(state);
    els.colonyMapWrap.querySelectorAll('[data-sector-node]').forEach((node) => {
      const id = node.getAttribute('data-sector-node');
      node.addEventListener('click', () => {
        if (state.status === 'playing' && !state.pendingDilemma) {
          commitState(performSectorAction(state, id), 'action');
        }
      });
      node.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && state.status === 'playing' && !state.pendingDilemma) {
          e.preventDefault();
          commitState(performSectorAction(state, id), 'action');
        }
      });
    });

    // Gauges & Resources
    els.gaugesWrap.innerHTML =
      renderGauge('⚡ Grid Power', state.power) +
      renderGauge('🌿 Oxygen (O₂)', state.oxygen) +
      renderGauge('🛡 Dome Integrity', state.integrity) +
      renderGauge('❤ Settler Morale', state.morale) +
      renderGauge('☢ Harvester Bore-Rig Siphon (Lose at 100%)', state.siphon, 'full', true);

    els.materialsWrap.innerHTML = `
      <div class="cc-mat-chip"><span>🔩 Sintered Alloy</span><span>${state.alloy}</span></div>
      <div class="cc-mat-chip"><span>💎 Mantle Crystal</span><span>${state.crystal}</span></div>
    `;

    const eff = getEffectiveThreat(state);
    els.threatBox.innerHTML = `
      <div class="cc-threat-head">
        <span>Next Threat: ${escapeHtml(eff.title)}</span>
        <span>${escapeHtml(eff.source.toUpperCase())}</span>
      </div>
      <div>${escapeHtml(eff.detail)}</div>
      <div class="cc-threat-delta">Impact on End Cycle → Pwr -${eff.power} · O₂ -${eff.oxygen} · Int -${eff.integrity}${eff.passiveIntegrity ? ` (+${eff.passiveIntegrity} shield)` : ''} · Mor -${eff.morale} · Siphon +${eff.siphon}%</div>
    `;

    // Sector Action Buttons
    const locked = state.status !== 'playing' || Boolean(state.pendingDilemma) || state.ap <= 0;
    els.sectorActions.innerHTML = SECTORS.map((s) => {
      let shortEff = s.shortEffect;
      if (s.id === 'mine' && state.techs.sinter_forge) {
        shortEff = '+6 Alloy · +4 Crystal (x2 Forge) · -5 Power';
      } else if (s.id === 'shelter' && state.techs.sinter_forge) {
        shortEff = '+20 Integrity · +8 Morale · 0 Alloy · -4 Power';
      }
      return `
        <button class="cc-sector-btn" type="button" data-sector-id="${s.id}" ${locked ? 'disabled' : ''}>
          <span class="cc-sector-top">
            <span>${s.icon} ${escapeHtml(s.name)} <small style="color:#94a3b8;font-weight:600">(${escapeHtml(s.lead)})</small></span>
            <span class="cc-key">${s.key}</span>
          </span>
          <span class="cc-sector-sub">${escapeHtml(shortEff)}</span>
        </button>`;
    }).join('');
    els.sectorActions.querySelectorAll('[data-sector-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        commitState(performSectorAction(state, btn.getAttribute('data-sector-id')), 'action');
      });
    });

    // Redline & End Cycle & Rail-Lance buttons
    els.redlineBtn.disabled = state.status !== 'playing' || Boolean(state.pendingDilemma) || state.redlineCooldown > 0;
    els.redlineBtn.textContent =
      state.redlineCooldown > 0
        ? `⚡ Core Cooling (${state.redlineCooldown} cyc)`
        : '⚡ 132% Overdrive (+36 Pwr / -7 Int) (O)';
    els.endCycleBtn.disabled = state.status !== 'playing' || Boolean(state.pendingDilemma);

    const showLance = state.techs.rail_lance && state.status === 'playing';
    els.railLanceWrap.classList.toggle('cc-hidden', !showLance);
    if (showLance) {
      const lc = canFireRailLance(state);
      els.fireLanceBtn.disabled = !lc.ok;
      els.fireLanceBtn.textContent = lc.ok
        ? '🎯 FIRE 38° TECTONIC RAIL-LANCE (F)'
        : `🎯 Rail-Lance Charging (${lc.reason})`;
    }

    // Breakthrough Techs
    const onlineCount = Object.values(state.techs).filter(Boolean).length;
    els.techCountBadge.textContent = `${onlineCount} / ${TECHS.length} Online`;
    els.techList.innerHTML = TECHS.map((t) => {
      const owned = Boolean(state.techs[t.id]);
      const check = canUnlockTech(state, t.id);
      const cls = owned ? 'unlocked' : check.ok ? 'ready' : '';
      const statusTxt = owned ? 'ONLINE ✓' : check.ok ? 'DEPLOY' : check.reason;
      return `
        <button class="cc-tech-btn ${cls}" type="button" data-tech-id="${t.id}" ${owned || !check.ok ? 'disabled' : ''}>
          <span class="cc-tech-top">
            <span>${escapeHtml(t.name)} <small style="color:#94a3b8;font-weight:600">(${t.chapter})</small></span>
            <span><span class="cc-key">${t.key}</span> ${escapeHtml(statusTxt)}</span>
          </span>
          <span class="cc-tech-desc">${escapeHtml(t.effect)}</span>
          <span class="cc-tech-cost">Cost: ${t.cost.alloy} Alloy · ${t.cost.crystal} Crystal · ${t.cost.power} Power</span>
        </button>`;
    }).join('');
    els.techList.querySelectorAll('[data-tech-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        commitState(unlockTech(state, btn.getAttribute('data-tech-id')), 'tech');
      });
    });

    // Mission Log
    els.missionLog.innerHTML = state.log
      .slice(0, 7)
      .map(
        (entry) =>
          `<li class="${escapeHtml(entry.tone)}"><span class="cc-log-clock">${escapeHtml(entry.clock)}</span>${escapeHtml(entry.message)}</li>`
      )
      .join('');

    // Career Stats
    els.statsRow.innerHTML = `
      <div class="cc-stat-tile"><span class="cc-stat-val">${stats.bestScore}</span><span class="cc-stat-lbl">Best Score</span></div>
      <div class="cc-stat-tile"><span class="cc-stat-val">${escapeHtml(stats.bestRank)}</span><span class="cc-stat-lbl">Best Rank</span></div>
      <div class="cc-stat-tile"><span class="cc-stat-val">${stats.bestCycle === null ? '—' : `C${stats.bestCycle}`}</span><span class="cc-stat-lbl">Fastest</span></div>
      <div class="cc-stat-tile"><span class="cc-stat-val">${stats.victories}/${stats.runs}</span><span class="cc-stat-lbl">Wins/Runs</span></div>
    `;
  }

  els.diffStandardBtn.addEventListener('click', () => restart('standard'));
  els.diffHardcoreBtn.addEventListener('click', () => restart('hardcore'));
  els.sfxToggleBtn.addEventListener('click', () => { sfx.toggle(); render(); });
  els.restartBtn.addEventListener('click', () => restart());
  els.redlineBtn.addEventListener('click', () => commitState(triggerRedlineOverdrive(state), 'warn'));
  els.endCycleBtn.addEventListener('click', () => commitState(endCycle(state), 'warn'));
  els.fireLanceBtn.addEventListener('click', () => commitState(fireRailLance(state), 'tech'));

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) {
      return;
    }
    const key = e.key.toLowerCase();
    if (key === 'n' && state.status !== 'playing') {
      e.preventDefault();
      restart();
      return;
    }
    if (state.status !== 'playing' || state.pendingDilemma) return;

    const sector = SECTORS.find((s) => s.key === e.key);
    if (sector) {
      e.preventDefault();
      commitState(performSectorAction(state, sector.id), 'action');
      return;
    }
    const tech = TECHS.find((t) => t.key.toLowerCase() === key);
    if (tech) {
      e.preventDefault();
      if (canUnlockTech(state, tech.id).ok) {
        commitState(unlockTech(state, tech.id), 'tech');
      }
      return;
    }
    if (key === 'o') {
      e.preventDefault();
      commitState(triggerRedlineOverdrive(state), 'warn');
    } else if (key === 'f' && canFireRailLance(state).ok) {
      e.preventDefault();
      commitState(fireRailLance(state), 'tech');
    } else if ((e.key === 'Enter' || e.key === ' ') && tag !== 'BUTTON' && tag !== 'A') {
      e.preventDefault();
      commitState(endCycle(state), 'warn');
    }
  });

  window.__colonyCommand = {
    getState: () => state,
    restart,
    canon: CANON_CONSTANTS,
  };

  render();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootColonyCommand);
} else {
  bootColonyCommand();
}
