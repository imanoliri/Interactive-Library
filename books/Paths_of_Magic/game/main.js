// Main UI controller wiring Runecaster state machine, Nano Banana altar/medallions,
// Canvas pad, SFX, and safe storage.

import { ENCOUNTERS, RUNES, RUNE_BY_ID } from './runes_data.js';
import { renderFoeMedallion, renderRuneMedallion, renderUiToken } from './runecaster_assets.js';
import { recognizeStroke } from './recognizer.js';
import {
  castRuneInEncounter,
  completeOnRailsRune,
  createInitialState,
  createSafeStorage,
  extractProgressSnapshot,
  getCurrentEncounter,
  getCurrentPhase,
  loadProgress,
  resetProgress,
  saveProgress,
  startPracticeRune,
  switchMode,
  tickEncounterTimer,
  togglePeek,
} from './engine.js';
import { createSfxController } from './sfx.js';
import { createRunePad, renderMiniRune } from './pad.js';

const el = {
  modeEncounterBtn: document.getElementById('modeEncounterBtn'),
  modePracticeBtn: document.getElementById('modePracticeBtn'),
  tabIconEncounter: document.getElementById('tabIconEncounter'),
  tabIconPractice: document.getElementById('tabIconPractice'),
  diffStandardBtn: document.getElementById('diffStandardBtn'),
  diffArchmageBtn: document.getElementById('diffArchmageBtn'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
  restartBtn: document.getElementById('restartBtn'),
  statusContent: document.getElementById('statusContent'),
  padModeLabel: document.getElementById('padModeLabel'),
  peekToggleBtn: document.getElementById('peekToggleBtn'),
  peekPanel: document.getElementById('peekPanel'),
  canvas: document.getElementById('runePadCanvas'),
  padCallout: document.getElementById('padCallout'),
  castFeedback: document.getElementById('castFeedback'),
  grimoireCount: document.getElementById('grimoireCount'),
  grimoireGrid: document.getElementById('grimoireGrid'),
  statsRow: document.getElementById('statsRow'),
  castLog: document.getElementById('castLog'),
  resetProgressBtn: document.getElementById('resetProgressBtn'),
  resetConfirmBar: document.getElementById('resetConfirmBar'),
  resetConfirmYes: document.getElementById('resetConfirmYes'),
  resetConfirmNo: document.getElementById('resetConfirmNo'),
};

function getRawLocalStorage() {
  try {
    return window.localStorage;
  } catch (_err) {
    return null;
  }
}

const storage = createSafeStorage(getRawLocalStorage());
let progress = loadProgress(storage);
const sfx = createSfxController(progress.sfxEnabled);
let state = createInitialState(progress, { mode: 'encounter', difficulty: progress.difficulty });
let lastRailLitCount = 0;
let lastRenderedPadKey = '';
let timerHandle = null;
let lastTickMs = Date.now();
let calloutTimer = null;

// Inject bespoke Nano Banana icons into static tabs
if (el.tabIconEncounter) el.tabIconEncounter.innerHTML = renderUiToken('ui_trial_swords', 'xs', '');
if (el.tabIconPractice) el.tabIconPractice.innerHTML = renderUiToken('grimoire', 'xs', '');

function persist() {
  progress = saveProgress(storage, extractProgressSnapshot(state, sfx.isEnabled()));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showCallout(text, tone = 'ok') {
  if (!el.padCallout) return;
  if (calloutTimer !== null) window.clearTimeout(calloutTimer);
  el.padCallout.textContent = text;
  el.padCallout.className = `rc-pad-callout is-${tone}`;
  calloutTimer = window.setTimeout(() => {
    if (el.padCallout) el.padCallout.className = 'rc-pad-callout rc-hidden';
  }, 1100);
}

function syncPadMode() {
  let padMode = 'free';
  let railRuneId = null;
  let watermarkRuneId = null;

  if (state.phaseStatus === 'on_rails' || state.phaseStatus === 'practice_rails') {
    padMode = 'on_rails';
    railRuneId = state.activeRailRuneId;
    const r = RUNE_BY_ID[railRuneId];
    if (r) pad.setAuraColor(r.color);
  } else if (state.phaseStatus === 'victory' || state.phaseStatus === 'defeat') {
    padMode = 'disabled';
    pad.setAuraColor(state.phaseStatus === 'victory' ? '#fde047' : '#fb7185');
  } else if (state.phaseStatus === 'practice_free') {
    padMode = 'free';
    watermarkRuneId = state.practiceTargetRuneId || null;
    const r = watermarkRuneId ? RUNE_BY_ID[watermarkRuneId] : null;
    pad.setAuraColor(r ? r.color : '#d9b15f');
  } else {
    pad.setAuraColor('#d9b15f');
  }

  const key = `${padMode}:${railRuneId || ''}:${watermarkRuneId || ''}`;
  if (key !== lastRenderedPadKey) {
    lastRenderedPadKey = key;
    lastRailLitCount = 0;
    pad.setMode(padMode, { railRuneId, watermarkRuneId });
  }
}

function renderHearts(current, max) {
  return Array.from({ length: max }, (_, idx) => (
    renderUiToken('ui_ward_heart', 'heart', '', idx < current ? 'is-lit' : 'is-spent')
  )).join('');
}

function renderStatusCard() {
  const enc = getCurrentEncounter(state);
  const phase = getCurrentPhase(state);

  if (state.phaseStatus === 'on_rails' || state.phaseStatus === 'practice_rails') {
    const rune = RUNE_BY_ID[state.activeRailRuneId];
    const tracker = pad.getRailTracker();
    const lit = tracker ? tracker.litCheckpoints : [];
    const totalCp = tracker ? tracker.checkpoints.length : rune.waypoints.length;
    const cpDots = Array.from({ length: totalCp }, (_, i) => (
      `<span class="rc-cp-dot ${lit.includes(i) ? 'lit' : ''}">${lit.includes(i) ? '✓' : i + 1}</span>`
    )).join('');

    const badgeText = state.phaseStatus === 'practice_rails'
      ? 'Guided Practice'
      : `New Rune Unlocked · ${rune.element}`;

    el.statusContent.innerHTML = `
      <div class="rc-stage-banner">
        <div class="rc-portrait-crest" style="border-color:${escapeHtml(rune.color)};box-shadow:0 0 18px ${escapeHtml(rune.glow)}">
          ${renderRuneMedallion(rune.id, 'lg', rune.name)}
        </div>
        <div class="rc-stage-info">
          <div class="rc-status-top">
            <h2 class="rc-status-heading">Learn ${escapeHtml(rune.name)} (${escapeHtml(rune.element)})</h2>
            <span class="rc-pill accent">${escapeHtml(badgeText)}</span>
          </div>
          <p class="rc-status-cue">${escapeHtml(rune.lore)} <strong>Counters:</strong> ${escapeHtml(rune.counterLabel)}.</p>
          <div class="rc-cp-strip">
            <span class="rc-pill">Checkpoints ${lit.length} / ${totalCp}</span>
            ${cpDots}
          </div>
        </div>
      </div>
    `;
    el.padModeLabel.textContent = `On-Rails: ${rune.name}`;
    el.padModeLabel.className = 'rc-pill accent';
    el.peekToggleBtn.classList.add('rc-hidden');
    el.peekPanel.classList.add('rc-hidden');
    return;
  }

  if (state.phaseStatus === 'encounter' && enc && phase) {
    const phasePips = enc.phases.length > 1
      ? `<span class="rc-pill">Phase ${state.phaseIndex + 1} / ${enc.phases.length} · ${escapeHtml(phase.title)}</span>`
      : '';
    const pct = Math.max(0, Math.min(100, (state.phaseTimeRemaining / Math.max(1, state.phaseTimeTotal)) * 100));
    const barClass = pct < 28 ? 'danger' : pct < 55 ? 'warn' : '';

    el.statusContent.innerHTML = `
      <div class="rc-stage-banner${enc.isBoss ? ' is-boss' : ''}">
        <div class="rc-portrait-crest${enc.isBoss ? ' is-boss' : ''}">
          ${renderFoeMedallion(enc.id, 'lg', enc.name)}
        </div>
        <div class="rc-stage-info">
          <div class="rc-status-top">
            <h2 class="rc-status-heading">${escapeHtml(enc.name)}</h2>
            <div class="rc-hud-metrics">
              ${enc.isBoss ? '<span class="rc-pill boss">Boss</span>' : ''}
              <span class="rc-pill">Trial ${state.encounterIndex + 1} / ${ENCOUNTERS.length}</span>
              <span class="rc-pill">${escapeHtml(enc.region)}</span>
              <span class="rc-pill accent" id="hudAffinity">Weakness Clue: ${escapeHtml(phase.affinityLabel)}</span>
              ${phasePips}
            </div>
          </div>
          <p class="rc-status-cue">${escapeHtml(phase.cue)}</p>
          <div class="rc-hud-metrics">
            <span class="rc-pill rc-hearts-pill" id="hudHearts" aria-label="${state.hearts} of ${state.maxHearts} hearts remaining">${renderHearts(state.hearts, state.maxHearts)}</span>
            <span class="rc-pill ok" id="hudScore">Score ${state.score}</span>
            <span class="rc-pill" id="hudStreak">Streak ${state.streak}</span>
            <span class="rc-pill" id="hudTimer">${state.phaseTimeRemaining.toFixed(1)}s</span>
          </div>
          <div class="rc-timer-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}">
            <div id="threatBarFill" class="rc-timer-fill ${barClass}" style="width:${pct.toFixed(1)}%;"></div>
          </div>
        </div>
      </div>
    `;
    el.padModeLabel.textContent = 'Freehand Cast — Counter the Foe!';
    el.padModeLabel.className = 'rc-pill ok';
    el.peekToggleBtn.classList.remove('rc-hidden');
    el.peekToggleBtn.setAttribute('aria-expanded', state.peekOpen ? 'true' : 'false');
    el.peekToggleBtn.innerHTML = state.peekOpen
      ? `${renderUiToken('grimoire', 'xs', '')}<span>Hide Grimoire</span>`
      : `${renderUiToken('grimoire', 'xs', '')}<span>Grimoire Peek</span>`;
    el.peekPanel.classList.toggle('rc-hidden', !state.peekOpen);
    renderPeekPanel();
    return;
  }

  if (state.phaseStatus === 'practice_free') {
    const target = state.practiceTargetRuneId ? RUNE_BY_ID[state.practiceTargetRuneId] : null;
    const heading = target
      ? `Free-Cast Practice: ${target.name} (${target.element})`
      : 'Grimoire & Free-Cast Practice';
    const cue = target
      ? `${target.hint} (Or draw any rune to test recognition.)`
      : 'Draw any of the 7 runes freehand to test recognition, or tap "Trace on Rails" on any Grimoire card for guidance.';

    el.statusContent.innerHTML = `
      <div class="rc-stage-banner">
        <div class="rc-portrait-crest">
          ${target ? renderRuneMedallion(target.id, 'lg', target.name) : renderUiToken('grimoire', 'lg', 'Grimoire')}
        </div>
        <div class="rc-stage-info">
          <div class="rc-status-top">
            <h2 class="rc-status-heading">${escapeHtml(heading)}</h2>
            <span class="rc-pill ok">Practice Sandbox</span>
          </div>
          <p class="rc-status-cue">${escapeHtml(cue)}</p>
        </div>
      </div>
    `;
    el.padModeLabel.textContent = target ? `Guide Overlay: ${target.name}` : 'Free-Cast Pad';
    el.padModeLabel.className = 'rc-pill';
    el.peekToggleBtn.classList.add('rc-hidden');
    el.peekPanel.classList.add('rc-hidden');
    return;
  }

  if (state.phaseStatus === 'victory') {
    el.statusContent.innerHTML = `
      <div class="rc-stage-banner">
        <div class="rc-portrait-crest is-victory">
          ${renderUiToken('ui_trial_swords', 'lg', 'Victory')}
        </div>
        <div class="rc-stage-info">
          <div class="rc-status-top">
            <h2 class="rc-status-heading">Master of the Mage Tower!</h2>
            <span class="rc-pill ok">Rank ${escapeHtml(state.rank || 'A')} · Score ${state.score}</span>
          </div>
          <p class="rc-status-cue">You cleared all ${ENCOUNTERS.length} trials across Elysia and Azeroth! Best streak this run: ${state.bestRunStreak}.</p>
          <div class="rc-end-actions">
            <button id="playAgainBtn" class="rc-cta-btn" type="button">Play Gauntlet Again</button>
            <button id="openPracticeEndBtn" class="rc-cta-btn alt" type="button">Open Grimoire &amp; Practice</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('playAgainBtn')?.addEventListener('click', restartRun);
    document.getElementById('openPracticeEndBtn')?.addEventListener('click', () => {
      state = switchMode(state, 'practice');
      renderAll();
    });
    el.padModeLabel.textContent = 'Trial Complete';
    el.padModeLabel.className = 'rc-pill ok';
    el.peekToggleBtn.classList.add('rc-hidden');
    el.peekPanel.classList.add('rc-hidden');
    return;
  }

  el.statusContent.innerHTML = `
    <div class="rc-stage-banner is-boss">
      <div class="rc-portrait-crest is-boss">
        ${renderUiToken('ui_ward_heart', 'lg', 'Ward Broken', 'is-spent')}
      </div>
      <div class="rc-stage-info">
        <div class="rc-status-top">
          <h2 class="rc-status-heading">Ward Broken — Trial Ended</h2>
          <span class="rc-pill boss">Reached Trial ${state.encounterIndex + 1} / ${ENCOUNTERS.length} · Score ${state.score}</span>
        </div>
        <p class="rc-status-cue">Your learned runes remain saved in the Grimoire. Try again or warm up in Practice Mode.</p>
        <div class="rc-end-actions">
          <button id="retryRunBtn" class="rc-cta-btn" type="button">Retry Gauntlet</button>
          <button id="openPracticeDefeatBtn" class="rc-cta-btn alt" type="button">Review Grimoire</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('retryRunBtn')?.addEventListener('click', restartRun);
  document.getElementById('openPracticeDefeatBtn')?.addEventListener('click', () => {
    state = switchMode(state, 'practice');
    renderAll();
  });
  el.padModeLabel.textContent = 'Ward Shattered';
  el.padModeLabel.className = 'rc-pill boss';
  el.peekToggleBtn.classList.add('rc-hidden');
  el.peekPanel.classList.add('rc-hidden');
}

function renderPeekPanel() {
  if (!state.peekOpen) return;
  const learnedIds = state.masteredOnRails.length > 0 ? state.masteredOnRails : ['water', 'fire'];
  el.peekPanel.innerHTML = learnedIds.map((id) => {
    const r = RUNE_BY_ID[id];
    return `
      <div class="rc-peek-item">
        <div class="rc-peek-pair">
          ${renderRuneMedallion(id, 'xs', r.name)}
          <canvas class="rc-peek-canvas" data-rune-id="${escapeHtml(id)}" width="48" height="48"></canvas>
        </div>
        <strong>${escapeHtml(r.name)}</strong>
        <span>${escapeHtml(r.element)}</span>
      </div>
    `;
  }).join('');
  el.peekPanel.querySelectorAll('.rc-peek-canvas').forEach((cv) => {
    renderMiniRune(cv, cv.getAttribute('data-rune-id'), false);
  });
}

function renderGrimoire() {
  const learned = new Set(state.masteredOnRails);
  el.grimoireCount.textContent = `${learned.size} / ${RUNES.length} Learned`;

  el.grimoireGrid.innerHTML = RUNES.map((rune) => {
    const isLearned = learned.has(rune.id);
    const isSelected = state.mode === 'practice' && state.practiceTargetRuneId === rune.id;
    const isLockedInEncounter = !isLearned && state.mode === 'encounter';
    return `
      <div class="rc-rune-card ${isLearned ? 'learned' : ''} ${isSelected ? 'selected' : ''}" style="${isLearned ? `--rune-accent:${escapeHtml(rune.color)}` : ''}">
        <div class="rc-rune-visuals">
          ${renderRuneMedallion(rune.id, 'sm', rune.name, isLockedInEncounter ? 'is-locked' : '')}
          <canvas class="rc-rune-canvas" data-rune-id="${escapeHtml(rune.id)}" data-locked="${isLockedInEncounter ? '1' : '0'}" width="46" height="46"></canvas>
        </div>
        <div class="rc-rune-meta">
          <div class="rc-rune-name">${escapeHtml(rune.name)} ${isLearned ? '✓' : ''}</div>
          <div class="rc-rune-sub">${escapeHtml(rune.element)} · vs ${escapeHtml(rune.counterLabel)}</div>
          <div class="rc-rune-actions">
            <button type="button" class="rc-tiny-btn" data-action="trace" data-rune-id="${escapeHtml(rune.id)}">Trace on Rails</button>
            <button type="button" class="rc-tiny-btn" data-action="practice" data-rune-id="${escapeHtml(rune.id)}">Practice</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  el.grimoireGrid.querySelectorAll('.rc-rune-canvas').forEach((cv) => {
    renderMiniRune(cv, cv.getAttribute('data-rune-id'), cv.getAttribute('data-locked') === '1');
  });

  el.grimoireGrid.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-rune-id');
      const act = btn.getAttribute('data-action');
      state = startPracticeRune(state, id, act === 'trace');
      renderAll();
    });
  });
}

function renderFeedback() {
  const fb = state.lastFeedback || { tone: 'info', text: '' };
  el.castFeedback.className = `rc-feedback ${fb.tone || 'info'}`;
  el.castFeedback.textContent = fb.text || '';
}

function renderStatsAndLog() {
  const items = [
    ['Best Score', Math.max(state.bestScore, state.score)],
    ['Best Streak', Math.max(state.bestStreak, state.bestRunStreak)],
    ['Highest Trial', `${Math.max(state.highestEncounter, state.encounterIndex)}/${ENCOUNTERS.length}`],
    ['Victories', state.victories],
    ['Runes', `${state.masteredOnRails.length}/${RUNES.length}`],
  ];
  el.statsRow.innerHTML = items.map(([lbl, val]) => (
    `<div class="rc-stat-box"><span class="rc-stat-label">${escapeHtml(lbl)}</span><span class="rc-stat-val">${escapeHtml(val)}</span></div>`
  )).join('');

  el.castLog.innerHTML = state.log.map((line) => `<li>${escapeHtml(line)}</li>`).join('');
}

function renderChrome() {
  const encActive = state.mode === 'encounter';
  el.modeEncounterBtn.classList.toggle('active', encActive);
  el.modeEncounterBtn.setAttribute('aria-selected', encActive ? 'true' : 'false');
  el.modePracticeBtn.classList.toggle('active', !encActive);
  el.modePracticeBtn.setAttribute('aria-selected', !encActive ? 'true' : 'false');

  el.diffStandardBtn.classList.toggle('active', state.difficulty === 'standard');
  el.diffArchmageBtn.classList.toggle('active', state.difficulty === 'archmage');

  el.sfxToggleBtn.textContent = sfx.isEnabled() ? 'SFX: On' : 'SFX: Off';
  el.sfxToggleBtn.setAttribute('aria-pressed', sfx.isEnabled() ? 'true' : 'false');
}

function renderTimerOnly() {
  const timerEl = document.getElementById('hudTimer');
  const barEl = document.getElementById('threatBarFill');
  if (timerEl) timerEl.textContent = `${state.phaseTimeRemaining.toFixed(1)}s`;
  if (barEl) {
    const pct = Math.max(0, Math.min(100, (state.phaseTimeRemaining / Math.max(1, state.phaseTimeTotal)) * 100));
    barEl.style.width = `${pct.toFixed(1)}%`;
    barEl.className = `rc-timer-fill ${pct < 28 ? 'danger' : pct < 55 ? 'warn' : ''}`;
  }
}

function renderAll() {
  renderChrome();
  syncPadMode();
  renderStatusCard();
  renderFeedback();
  renderGrimoire();
  renderStatsAndLog();
}

function restartRun() {
  progress = loadProgress(storage);
  state = createInitialState(progress, { mode: 'encounter', difficulty: state.difficulty });
  lastRenderedPadKey = '';
  renderAll();
}

const pad = createRunePad(el.canvas, {
  onInteract() {
    if (sfx.isEnabled()) sfx.setEnabled(true);
  },
  onRailMissStart() {
    pad.triggerMissFlash();
    state = {
      ...state,
      lastFeedback: { tone: 'warn', text: 'Tap inside the pulsing START orb first, then drag along the glowing rail.' },
    };
    renderFeedback();
  },
  onRailProgress(tracker, newlyLit) {
    if (newlyLit && newlyLit.length > 0) {
      sfx.playCheckpoint(tracker.litCheckpoints.length - 1);
    }
    if (tracker.litCheckpoints.length !== lastRailLitCount || tracker.offRail) {
      lastRailLitCount = tracker.litCheckpoints.length;
      if (tracker.offRail) {
        state = {
          ...state,
          lastFeedback: { tone: 'warn', text: 'Follow the amber guide back onto the glowing rail!' },
        };
        renderFeedback();
      }
      renderStatusCard();
    }
  },
  onRailReset() {
    lastRailLitCount = 0;
    state = {
      ...state,
      lastFeedback: { tone: 'warn', text: 'Lifted early — trace all checkpoints in one smooth drag from START.' },
    };
    renderStatusCard();
    renderFeedback();
  },
  onRailComplete(runeId) {
    sfx.playRuneLearned();
    const rune = RUNE_BY_ID[runeId];
    showCallout(`${rune ? rune.name : 'Rune'} Attuned!`, 'ok');
    state = completeOnRailsRune(state, runeId);
    persist();
    lastRenderedPadKey = '';
    renderAll();
  },
  onStrokeComplete(rawPoints) {
    if (state.phaseStatus === 'encounter') {
      const candidateIds = state.masteredOnRails.length > 0
        ? state.masteredOnRails
        : RUNES.map((r) => r.id);
      const rec = recognizeStroke(rawPoints, candidateIds);
      const ratio = state.phaseTimeRemaining / Math.max(1, state.phaseTimeTotal);
      const result = castRuneInEncounter(state, rec, ratio);
      state = result.state;
      if (result.outcome === 'victory') {
        sfx.playVictory();
        pad.triggerPulse('#fde047');
        showCallout('Gauntlet Cleared!', 'gold');
        persist();
      } else if (
        result.outcome === 'hit_phase'
        || result.outcome === 'defeated_encounter'
        || result.outcome === 'defeated_encounter_unlock'
      ) {
        const rune = RUNE_BY_ID[rec.runeId];
        sfx.playCastSuccess(rec.runeId);
        pad.triggerPulse(rune?.color || '#34d399');
        showCallout(`${rune ? rune.name : 'Counter'} · ${Math.round(rec.score * 100)}%`, 'ok');
        persist();
      } else if (result.outcome === 'wrong') {
        sfx.playCastWrong();
        pad.triggerPulse('#fb7185');
        pad.triggerMissFlash();
        showCallout('Ward Struck!', 'err');
        persist();
      }
      lastRenderedPadKey = '';
      renderAll();
      return;
    }

    if (state.phaseStatus === 'practice_free') {
      const rec = recognizeStroke(rawPoints, null);
      if (!rec.matched || !rec.runeId) {
        sfx.playCastWrong();
        pad.triggerMissFlash();
        state = {
          ...state,
          lastFeedback: {
            tone: 'warn',
            text: rec.reason === 'too_short'
              ? 'Stroke too short — draw a larger rune across the pad.'
              : 'Not quite recognized — try tracing cleanly or tap "Trace on Rails" on a rune card.',
          },
        };
      } else {
        const rune = RUNE_BY_ID[rec.runeId];
        const pct = Math.round(rec.score * 100);
        sfx.playCastSuccess(rec.runeId);
        pad.triggerPulse(rune.color);
        showCallout(`${rune.name} · ${pct}%`, 'ok');
        const matchNote = state.practiceTargetRuneId && state.practiceTargetRuneId !== rec.runeId
          ? ` (Aiming for ${RUNE_BY_ID[state.practiceTargetRuneId].name}!)`
          : '';
        state = {
          ...state,
          lastFeedback: {
            tone: 'success',
            text: `Recognized ${rune.name} (${rune.element}) — ${pct}% accuracy!${matchNote}`,
          },
        };
      }
      renderFeedback();
    }
  },
});

el.modeEncounterBtn.addEventListener('click', () => {
  state = switchMode(state, 'encounter');
  lastRenderedPadKey = '';
  renderAll();
});

el.modePracticeBtn.addEventListener('click', () => {
  state = switchMode(state, 'practice');
  lastRenderedPadKey = '';
  renderAll();
});

el.diffStandardBtn.addEventListener('click', () => {
  state = createInitialState(extractProgressSnapshot(state), { mode: 'encounter', difficulty: 'standard' });
  persist();
  lastRenderedPadKey = '';
  renderAll();
});

el.diffArchmageBtn.addEventListener('click', () => {
  state = createInitialState(extractProgressSnapshot(state), { mode: 'encounter', difficulty: 'archmage' });
  persist();
  lastRenderedPadKey = '';
  renderAll();
});

el.sfxToggleBtn.addEventListener('click', () => {
  sfx.setEnabled(!sfx.isEnabled());
  persist();
  renderChrome();
});

el.restartBtn.addEventListener('click', restartRun);

el.peekToggleBtn.addEventListener('click', () => {
  state = togglePeek(state);
  renderStatusCard();
});

el.resetProgressBtn.addEventListener('click', () => {
  el.resetConfirmBar.classList.remove('rc-hidden');
});

el.resetConfirmNo.addEventListener('click', () => {
  el.resetConfirmBar.classList.add('rc-hidden');
});

el.resetConfirmYes.addEventListener('click', () => {
  progress = resetProgress(storage);
  sfx.setEnabled(progress.sfxEnabled);
  state = createInitialState(progress, { mode: 'encounter', difficulty: progress.difficulty });
  el.resetConfirmBar.classList.add('rc-hidden');
  lastRenderedPadKey = '';
  renderAll();
});

// Encounter timer loop — pauses automatically when hidden inside a tabbed artifact
lastTickMs = Date.now();
timerHandle = window.setInterval(() => {
  const now = Date.now();
  const dt = Math.min(0.25, Math.max(0, (now - lastTickMs) / 1000));
  lastTickMs = now;
  if (state.phaseStatus !== 'encounter') return;
  if (el.canvas && el.canvas.closest('[hidden]')) return;

  const res = tickEncounterTimer(state, dt);
  state = res.state;
  if (res.damaged) {
    pad.triggerMissFlash();
    showCallout('Ward Damaged!', 'err');
    if (state.phaseStatus === 'defeat') {
      sfx.playDefeat();
      persist();
      lastRenderedPadKey = '';
    } else {
      sfx.playDamage();
    }
    renderAll();
  } else {
    renderTimerOnly();
  }
}, 100);

window.addEventListener('beforeunload', () => {
  if (timerHandle !== null) window.clearInterval(timerHandle);
  pad.destroy();
});

renderAll();
