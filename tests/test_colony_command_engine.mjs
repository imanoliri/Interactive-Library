import test from 'node:test';
import assert from 'node:assert/strict';

import { CANON_CONSTANTS, TECHS } from '../books/Settlers_of_Planet_XXXXX/game/canon_data.js';
import {
  canFireRailLance,
  canUnlockTech,
  createInitialState,
  endCycle,
  fireRailLance,
  loadStats,
  performSectorAction,
  resolveDilemma,
  saveRunStats,
  triggerRedlineOverdrive,
  unlockTech,
} from '../books/Settlers_of_Planet_XXXXX/game/engine.js';

function makeMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  };
}

test('canon constants match Planet XXXXX lore', () => {
  assert.equal(CANON_CONSTANTS.settlers, 340);
  assert.equal(CANON_CONSTANTS.children, 60);
  assert.equal(CANON_CONSTANTS.harmonicHz, 0.47);
  assert.equal(CANON_CONSTANTS.crystalSinterRatioPct, 27);
  assert.equal(CANON_CONSTANTS.crystalBrittleLimitPct, 30);
  assert.equal(CANON_CONSTANTS.fusionRedlinePct, 132);
  assert.equal(CANON_CONSTANTS.railLanceAngleDeg, 38);
  assert.equal(TECHS.length, 5);
});

test('full victory run unlocking breakthrough techs and firing 38° Rail-Lance', () => {
  let state = createInitialState('standard');
  assert.equal(state.cycle, 1);
  assert.equal(state.status, 'playing');

  // Cycle 1: mine + reactor
  state = performSectorAction(state, 'mine');
  state = performSectorAction(state, 'reactor');
  assert.equal(state.alloy, 7);
  assert.equal(state.crystal, 4);
  state = endCycle(state);

  // Cycle 2: resolve Lyra dilemma (+3 crystal, -10 siphon)
  assert.ok(state.pendingDilemma);
  assert.equal(state.pendingDilemma.id, 'lyra_rescue');
  state = resolveDilemma(state, 'rescue_lyra');
  assert.equal(state.pendingDilemma, null);

  // Deploy Sintering Forge + Mantle Collar
  assert.equal(canUnlockTech(state, 'sinter_forge').ok, true);
  state = unlockTech(state, 'sinter_forge');
  assert.equal(state.techs.sinter_forge, true);

  // Mine now yields x2 (6 Alloy, 4 Crystal)!
  const beforeAlloy = state.alloy;
  const beforeCrystal = state.crystal;
  state = performSectorAction(state, 'mine');
  assert.equal(state.alloy - beforeAlloy, 6);
  assert.equal(state.crystal - beforeCrystal, 4);
  assert.equal(canUnlockTech(state, 'mantle_collar').ok, true);
  state = unlockTech(state, 'mantle_collar');
  assert.equal(state.techs.mantle_collar, true);

  // Deploy Swarm-Relay and verify 1-cycle Earth light lag
  state = triggerRedlineOverdrive(state);
  state = unlockTech(state, 'swarm_relay');
  assert.equal(state.relaySignalEta, 1);
  assert.equal(state.relayActive, false);

  state = endCycle(state);
  assert.equal(state.relaySignalEta, 0);
  assert.equal(state.relayActive, true);

  // Cycle 3: mine (x2 yield from Sintering Forge) & reactor, then arm & fire 38° Rail-Lance
  state = performSectorAction(state, 'mine');
  state = performSectorAction(state, 'reactor');
  assert.equal(canUnlockTech(state, 'rail_lance').ok, true);
  state = unlockTech(state, 'rail_lance');
  if (state.power < CANON_CONSTANTS.railLanceFirePower) {
    state = performSectorAction(state, 'reactor');
  }
  assert.equal(canFireRailLance(state).ok, true);
  state = fireRailLance(state);
  assert.equal(state.status, 'victory');
  assert.equal(state.endReason, 'rail_lance_victory');
  assert.ok(state.score > 2000);
  assert.ok(['S', 'A', 'B'].includes(state.rank));

  // Verify localStorage persistence helper
  const storage = makeMemoryStorage();
  const saved = saveRunStats(storage, state);
  assert.equal(saved.victories, 1);
  assert.equal(saved.runs, 1);
  assert.equal(saved.bestScore, state.score);
  assert.equal(loadStats(storage).bestCycle, state.cycle);
});

test('passive loss run reaches defeat cleanly', () => {
  let state = createInitialState('hardcore');
  for (let i = 0; i < 15 && state.status === 'playing'; i += 1) {
    if (state.pendingDilemma) {
      state = resolveDilemma(state, state.pendingDilemma.choices[1].id);
    }
    state = endCycle(state);
  }
  assert.equal(state.status, 'defeat');
  assert.ok(state.endReason);
});

test('rail-lance prerequisite enforcement', () => {
  const state = createInitialState('standard');
  const check = canUnlockTech(state, 'rail_lance');
  assert.equal(check.ok, false);
  assert.match(check.reason, /Needs/);
});
