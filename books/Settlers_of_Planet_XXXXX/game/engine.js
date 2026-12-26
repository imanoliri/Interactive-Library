// Pure, deterministic simulation engine for Settlers of Planet XXXXX: Colony Command.
// Zero DOM imports so it runs identically in browser ES modules, standalone artifacts,
// and Node.js unit tests.

import {
  CANON_CONSTANTS,
  DIFFICULTIES,
  DILEMMAS,
  getSectorById,
  getTechById,
  getThreatForCycle,
} from './canon_data.js';

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function appendLog(state, message, tone = 'info') {
  const next = [{ cycle: state.cycle, clock: state.clock, message, tone }, ...state.log];
  return next.slice(0, 14);
}

export function getMaxApForCycle(state) {
  let ap = CANON_CONSTANTS.baseAp;
  const threat = getThreatForCycle(state.cycle);
  if (threat.act === 'Act III' && state.relayActive) ap += 1;
  return ap;
}

export function createInitialState(difficulty = 'standard') {
  const diff = DIFFICULTIES[difficulty] ? difficulty : 'standard';
  const cfg = DIFFICULTIES[diff];
  const r = cfg.startResources;
  const threat = getThreatForCycle(1);
  return {
    difficulty: diff,
    cycle: 1,
    maxCycles: CANON_CONSTANTS.maxCycles,
    clock: threat.clock,
    act: threat.act,
    ap: CANON_CONSTANTS.baseAp,
    maxAp: CANON_CONSTANTS.baseAp,
    power: r.power,
    oxygen: r.oxygen,
    integrity: r.integrity,
    morale: r.morale,
    alloy: r.alloy,
    crystal: r.crystal,
    siphon: r.siphon,
    braced: false,
    redlineCooldown: 0,
    techs: {
      sky_shield: false,
      sinter_forge: false,
      mantle_collar: false,
      swarm_relay: false,
      rail_lance: false,
    },
    relaySignalEta: -1, // -1 = not launched, 1 = in flight (40m light lag), 0 = delivered
    relayActive: false,
    pendingDilemma: null,
    resolvedDilemmas: [],
    status: 'playing', // 'playing' | 'victory' | 'defeat'
    endReason: null,
    score: 0,
    rank: '—',
    actionsTaken: 0,
    lastSector: null,
    log: [
      {
        cycle: 1,
        clock: threat.clock,
        message: 'ISV Meridian Crown eclipses Five-X! Survive 12 cycles or unlock & fire the 38° Tectonic Rail-Lance.',
        tone: 'warn',
      },
    ],
  };
}

export function getEffectiveThreat(state) {
  const base = getThreatForCycle(state.cycle);
  const diff = DIFFICULTIES[state.difficulty] || DIFFICULTIES.standard;
  let dmgMult = diff.threatScale;
  if (base.source === 'orbital') {
    if (state.techs.sky_shield) dmgMult *= 0.5;
    if (state.relayActive) dmgMult *= 0.5;
  } else if (base.source === 'seismic' && state.techs.mantle_collar) {
    dmgMult *= 0.55;
  }
  if (state.braced) dmgMult *= 0.5;

  let siphonMult = diff.siphonScale;
  if (state.techs.mantle_collar) siphonMult *= 0.5;
  if (state.relayActive) siphonMult *= 0.7;
  if (state.braced) siphonMult *= 0.75;

  const passiveIntegrity = state.techs.sky_shield ? 4 : 0;

  return {
    ...base,
    power: Math.max(1, Math.round(base.power * dmgMult)),
    oxygen: Math.max(1, Math.round(base.oxygen * dmgMult)),
    integrity: Math.max(1, Math.round(base.integrity * dmgMult)),
    morale: Math.max(1, Math.round(base.morale * dmgMult)),
    siphon: Math.max(2, Math.round(base.siphon * siphonMult)),
    passiveIntegrity,
  };
}

export function canUnlockTech(state, techId) {
  if (state.status !== 'playing') return { ok: false, reason: 'Run finished' };
  const tech = getTechById(techId);
  if (!tech) return { ok: false, reason: 'Unknown tech' };
  if (state.techs[techId]) return { ok: false, reason: 'Already online' };
  for (const req of tech.requires) {
    if (!state.techs[req]) {
      const reqTech = getTechById(req);
      return { ok: false, reason: `Needs ${reqTech ? reqTech.shortName : req}` };
    }
  }
  if (state.alloy < tech.cost.alloy) return { ok: false, reason: `Need ${tech.cost.alloy} Alloy` };
  if (state.crystal < tech.cost.crystal) return { ok: false, reason: `Need ${tech.cost.crystal} Crystal` };
  if (state.power < tech.cost.power) return { ok: false, reason: `Need ${tech.cost.power} Power` };
  return { ok: true, reason: '' };
}

export function canFireRailLance(state) {
  if (state.status !== 'playing') return { ok: false, reason: 'Run finished' };
  if (!state.techs.rail_lance) return { ok: false, reason: 'Build 38° Rail-Lance first' };
  if (state.power < CANON_CONSTANTS.railLanceFirePower) {
    return { ok: false, reason: `Need ${CANON_CONSTANTS.railLanceFirePower} Power` };
  }
  return { ok: true, reason: '' };
}

export function performSectorAction(state, sectorId) {
  if (state.status !== 'playing') return state;
  if (state.pendingDilemma) {
    return { ...state, log: appendLog(state, 'Resolve the active colony dilemma first.', 'warn') };
  }
  if (state.ap <= 0) {
    return { ...state, log: appendLog(state, 'No Action Points left — end the cycle to advance.', 'warn') };
  }
  const sector = getSectorById(sectorId);
  if (!sector) return state;

  let next = { ...state, ap: state.ap - 1, actionsTaken: state.actionsTaken + 1, lastSector: sectorId };

  if (sectorId === 'mine') {
    if (next.power < 5) {
      return { ...state, log: appendLog(state, 'Not enough Power (need 5) to run Core-Drill & Kiln.', 'warn') };
    }
    const mult = next.techs.sinter_forge ? 2 : 1;
    const alloyGain = 3 * mult;
    const crystalGain = 2 * mult;
    next.alloy += alloyGain;
    next.crystal += crystalGain;
    next.power = clamp(next.power - 5);
    next.log = appendLog(
      next,
      `Cadox drilled ${alloyGain} Alloy & ${crystalGain} Crystal${mult === 2 ? ' (Cold-Plasma Sintering x2)' : ''}.`,
      'good'
    );
  } else if (sectorId === 'reactor') {
    next.power = clamp(next.power + 22);
    next.alloy += 1;
    next.log = appendLog(next, 'Jorin balanced the Pinch-Fusion Core & solar spine (+22 Power, +1 Alloy).', 'good');
  } else if (sectorId === 'hydro') {
    if (next.power < 6) {
      return { ...state, log: appendLog(next, 'Need 6 Power to cycle Hydroponics & Atmo scrubbers.', 'warn') };
    }
    next.power = clamp(next.power - 6);
    next.oxygen = clamp(next.oxygen + 22);
    next.morale = clamp(next.morale + 6);
    next.log = appendLog(next, 'Maren flushed the hydroponics tunnels (+22 O₂, +6 Morale).', 'good');
  } else if (sectorId === 'shelter') {
    const alloyCost = next.techs.sinter_forge ? 0 : 2;
    if (next.alloy < alloyCost) {
      return { ...state, log: appendLog(next, `Need ${alloyCost} Alloy to patch the Faraday Dome.`, 'warn') };
    }
    if (next.power < 4) {
      return { ...state, log: appendLog(next, 'Need 4 Power to re-lock the manifold bus.', 'warn') };
    }
    next.alloy -= alloyCost;
    next.power = clamp(next.power - 4);
    next.integrity = clamp(next.integrity + 20);
    next.morale = clamp(next.morale + 8);
    next.log = appendLog(
      next,
      `Nadia & Hal reinforced the Faraday Dome (+20 Integrity, +8 Morale${alloyCost === 0 ? ', 0 Alloy w/ Sinter Forge' : ''}).`,
      'good'
    );
  } else if (sectorId === 'sortie') {
    if (next.power < 10) {
      return { ...state, log: appendLog(next, 'Need 10 Power to launch Strider-IV sortie.', 'warn') };
    }
    if (next.alloy < 1) {
      return { ...state, log: appendLog(next, 'Need 1 Alloy for Strider-IV harpoon spares.', 'warn') };
    }
    next.power = clamp(next.power - 10);
    next.alloy -= 1;
    next.braced = true;
    next.siphon = clamp(next.siphon - 9);
    next.log = appendLog(next, 'Strider-IV sortie braced incoming fire (-50% threat, -9% Siphon)!', 'good');
  }

  return checkImmediateLoss(next);
}

export function triggerRedlineOverdrive(state) {
  if (state.status !== 'playing' || state.pendingDilemma) return state;
  if (state.redlineCooldown > 0) {
    return {
      ...state,
      log: appendLog(state, `Pinch-Fusion Core cooling (${state.redlineCooldown} cycle left).`, 'warn'),
    };
  }
  const next = {
    ...state,
    power: clamp(state.power + 36),
    integrity: clamp(state.integrity - 7),
    redlineCooldown: CANON_CONSTANTS.redlineCooldown,
    actionsTaken: state.actionsTaken + 1,
  };
  next.log = appendLog(
    next,
    `132% REDLINE OVERDRIVE! Jorin forced +36 Power at the cost of -7 Integrity.`,
    'warn'
  );
  return checkImmediateLoss(next);
}

export function unlockTech(state, techId) {
  const check = canUnlockTech(state, techId);
  if (!check.ok) {
    return { ...state, log: appendLog(state, `Cannot deploy tech: ${check.reason}.`, 'warn') };
  }
  const tech = getTechById(techId);
  const next = {
    ...state,
    alloy: state.alloy - tech.cost.alloy,
    crystal: state.crystal - tech.cost.crystal,
    power: clamp(state.power - tech.cost.power),
    techs: { ...state.techs, [techId]: true },
    morale: clamp(state.morale + 6),
    actionsTaken: state.actionsTaken + 1,
  };

  if (techId === 'swarm_relay') {
    next.relaySignalEta = 1; // 40-minute one-way Earth light lag
    next.log = appendLog(
      next,
      '30-drone Swarm-Relay launched (6 decoys, 24 uplink nodes). Earth reply ETA: 1 cycle (40m light lag).',
      'good'
    );
  } else if (techId === 'rail_lance') {
    next.log = appendLog(
      next,
      '6-ft diamondoid 38° Tectonic Rail-Lance mounted on Strider-IV! Charge Power >= 25 and FIRE (F)!',
      'good'
    );
  } else {
    next.log = appendLog(next, `Breakthrough online: ${tech.name} (${tech.chapter})!`, 'good');
  }
  return next;
}

export function resolveDilemma(state, choiceId) {
  if (state.status !== 'playing' || !state.pendingDilemma) return state;
  const dilemma = state.pendingDilemma;
  const choice = dilemma.choices.find((c) => c.id === choiceId);
  if (!choice) return state;

  const d = choice.delta || {};
  const next = {
    ...state,
    power: clamp(state.power + (d.power || 0)),
    oxygen: clamp(state.oxygen + (d.oxygen || 0)),
    integrity: clamp(state.integrity + (d.integrity || 0)),
    morale: clamp(state.morale + (d.morale || 0)),
    alloy: Math.max(0, state.alloy + (d.alloy || 0)),
    crystal: Math.max(0, state.crystal + (d.crystal || 0)),
    siphon: clamp(state.siphon + (d.siphon || 0)),
    ap: state.ap + (d.ap || 0),
    pendingDilemma: null,
    resolvedDilemmas: [...state.resolvedDilemmas, dilemma.id],
    actionsTaken: state.actionsTaken + 1,
  };
  next.log = appendLog(next, choice.log, 'good');
  return checkImmediateLoss(next);
}

export function computeScore(state) {
  const diff = DIFFICULTIES[state.difficulty] || DIFFICULTIES.standard;
  const techsOnline = Object.values(state.techs).filter(Boolean).length;
  const base =
    techsOnline * 260 +
    (100 - state.siphon) * 12 +
    (state.power + state.oxygen + state.integrity + state.morale) * 4 +
    (state.status === 'victory' ? 1200 + (state.maxCycles - state.cycle) * 180 : 0);
  return Math.max(0, Math.round(base * diff.scoreMult));
}

export function computeRank(score, status) {
  if (status !== 'victory') return 'C';
  if (score >= 3800) return 'S';
  if (score >= 2900) return 'A';
  if (score >= 2100) return 'B';
  return 'C';
}

function finishRun(state, status, endReason, message) {
  const done = {
    ...state,
    status,
    endReason,
    braced: false,
    log: appendLog(state, message, status === 'victory' ? 'good' : 'danger'),
  };
  done.score = computeScore(done);
  done.rank = computeRank(done.score, status);
  return done;
}

function checkImmediateLoss(state) {
  if (state.status !== 'playing') return state;
  if (state.siphon >= 100) {
    return finishRun(
      state,
      'defeat',
      'siphon_cascade',
      'Harvester Bore-Rig reached 100% — tectonic cascade ruptured the Northern Fault.'
    );
  }
  if (state.integrity <= 0) {
    return finishRun(
      state,
      'defeat',
      'hull_breach',
      'Faraday Dome structural integrity failed beneath orbital hammer-pulses.'
    );
  }
  if (state.oxygen <= 0) {
    return finishRun(
      state,
      'defeat',
      'oxygen_loss',
      'Hydroponics and Atmospheric Processors failed — colony oxygen depleted.'
    );
  }
  if (state.power <= 0) {
    return finishRun(
      state,
      'defeat',
      'power_blackout',
      'Total grid blackout collapsed the plasma shield and life support bus.'
    );
  }
  if (state.morale <= 0) {
    return finishRun(
      state,
      'defeat',
      'morale_collapse',
      'Colony morale broke under Directive #40-R ultimatum; Council ordered evacuation.'
    );
  }
  return state;
}

export function fireRailLance(state) {
  const check = canFireRailLance(state);
  if (!check.ok) {
    return { ...state, log: appendLog(state, `Cannot fire 38° Rail-Lance: ${check.reason}.`, 'warn') };
  }
  const next = {
    ...state,
    power: clamp(state.power - CANON_CONSTANTS.railLanceFirePower),
    siphon: 0,
    actionsTaken: state.actionsTaken + 1,
  };
  return finishRun(
    next,
    'victory',
    'rail_lance_victory',
    'DIRECT HIT AT 38°! The diamondoid rail-lance severed Korr’s Harvester siphon. 14m 06s later, prime-ratio rings (2, 3, 5, 7, 11, 13) crown Five-X!'
  );
}

export function endCycle(state) {
  if (state.status !== 'playing') return state;
  if (state.pendingDilemma) {
    return { ...state, log: appendLog(state, 'Resolve the colony dilemma before ending the cycle.', 'warn') };
  }

  const eff = getEffectiveThreat(state);
  let next = {
    ...state,
    power: clamp(state.power - eff.power),
    oxygen: clamp(state.oxygen - eff.oxygen),
    integrity: clamp(state.integrity - eff.integrity + eff.passiveIntegrity),
    morale: clamp(state.morale - eff.morale),
    siphon: clamp(state.siphon + eff.siphon),
    braced: false,
    redlineCooldown: Math.max(0, state.redlineCooldown - 1),
  };

  next.log = appendLog(
    next,
    `${eff.title}: -${eff.power} Pwr, -${eff.oxygen} O₂, -${eff.integrity - eff.passiveIntegrity} Int, +${eff.siphon}% Siphon.`,
    'warn'
  );

  // Process 40-minute Earth light-lag relay timer
  if (next.relaySignalEta > 0) {
    next.relaySignalEta -= 1;
    if (next.relaySignalEta === 0 && !next.relayActive) {
      next.relayActive = true;
      next.morale = clamp(next.morale + 14);
      next.log = appendLog(
        next,
        'Earth High Relay reply arrived! Envoy-Prime Sora Chen suspends orbital fire (-50% orbital pressure, +14 Morale, +1 AP in Act III).',
        'good'
      );
    }
  }

  next = checkImmediateLoss(next);
  if (next.status !== 'playing') return next;

  // End of Cycle 12
  if (next.cycle >= next.maxCycles) {
    if (next.relayActive) {
      return finishRun(
        next,
        'victory',
        'endurance_victory',
        'Sora Chen’s Contact Protocol halted Commander Korr before crustal cascade! Five-X stands sovereign.'
      );
    }
    return finishRun(
      next,
      'defeat',
      'ultimatum_expired',
      'Cycle 12 expired without firing the 38° Rail-Lance or receiving Earth High Relay intervention.'
    );
  }

  // Advance to next cycle
  const nextCycle = next.cycle + 1;
  const nextThreat = getThreatForCycle(nextCycle);
  next.cycle = nextCycle;
  next.clock = nextThreat.clock;
  next.act = nextThreat.act;
  next.maxAp = getMaxApForCycle(next);
  next.ap = next.maxAp;

  const dilemma = DILEMMAS[nextCycle];
  if (dilemma && !next.resolvedDilemmas.includes(dilemma.id)) {
    next.pendingDilemma = dilemma;
    next.log = appendLog(next, `URGENT DECISION: ${dilemma.title}`, 'warn');
  }

  return next;
}

export function loadStats(storage) {
  const defaults = { bestScore: 0, bestCycle: null, victories: 0, runs: 0, bestRank: '—' };
  if (!storage || typeof storage.getItem !== 'function') return defaults;
  try {
    const raw = storage.getItem(CANON_CONSTANTS.storageKey);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaults;
    return {
      bestScore: Number(parsed.bestScore) || 0,
      bestCycle: typeof parsed.bestCycle === 'number' ? parsed.bestCycle : null,
      victories: Number(parsed.victories) || 0,
      runs: Number(parsed.runs) || 0,
      bestRank: typeof parsed.bestRank === 'string' ? parsed.bestRank : '—',
    };
  } catch {
    return defaults;
  }
}

const RANK_ORDER = { '—': 0, C: 1, B: 2, A: 3, S: 4 };

export function saveRunStats(storage, state) {
  const current = loadStats(storage);
  if (state.status === 'playing') return current;
  const next = {
    bestScore: Math.max(current.bestScore, state.score || 0),
    bestCycle: current.bestCycle,
    victories: current.victories + (state.status === 'victory' ? 1 : 0),
    runs: current.runs + 1,
    bestRank:
      (RANK_ORDER[state.rank] || 0) > (RANK_ORDER[current.bestRank] || 0)
        ? state.rank
        : current.bestRank,
  };
  if (state.status === 'victory') {
    next.bestCycle =
      current.bestCycle === null ? state.cycle : Math.min(current.bestCycle, state.cycle);
  }
  if (storage && typeof storage.setItem === 'function') {
    try {
      storage.setItem(CANON_CONSTANTS.storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }
  return next;
}
