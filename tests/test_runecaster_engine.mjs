import test from 'node:test';
import assert from 'node:assert/strict';

import { ENCOUNTERS, RUNES, STARTER_RUNES } from '../books/Paths_of_Magic/game/runes_data.js';
import {
  advanceRailTracker,
  createRailTracker,
  getRailSamples,
  recognizeStroke,
  resamplePath,
  startRailTracker,
} from '../books/Paths_of_Magic/game/recognizer.js';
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
} from '../books/Paths_of_Magic/game/engine.js';

function scalePoints(pts, size = 240, ox = 30, oy = 30) {
  return pts.map(([x, y]) => ({ x: ox + x * size, y: oy + y * size }));
}

function addDeterministicJitter(pts, amp = 7) {
  return pts.map((p, idx) => ({
    x: p.x + Math.sin(idx * 2.3) * amp,
    y: p.y + Math.cos(idx * 1.9) * amp,
  }));
}

function densifyWaypoints(waypoints, count = 36) {
  return resamplePath(waypoints, count).map((p) => [p.x, p.y]);
}

function makeMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

function makeThrowingStorage() {
  return {
    getItem() {
      throw new Error('SecurityError: sandboxed iframe');
    },
    setItem() {
      throw new Error('SecurityError: sandboxed iframe');
    },
    removeItem() {
      throw new Error('SecurityError: sandboxed iframe');
    },
  };
}

test('all 7 canonical runes recognize cleanly with zero confusion', () => {
  for (const rune of RUNES) {
    const stroke = scalePoints(densifyWaypoints(rune.waypoints, 40), 220, 40, 40);
    const res = recognizeStroke(stroke);
    assert.equal(res.matched, true, `Expected ${rune.id} to match, got ${JSON.stringify(res)}`);
    assert.equal(res.runeId, rune.id);
    assert.ok(res.score >= 0.85, `${rune.id} score too low: ${res.score}`);
    const margin = res.score - res.secondScore;
    assert.ok(margin >= 0.08, `${rune.id} margin too tight: ${margin} (${JSON.stringify(res.candidates.slice(0, 3))})`);
  }
});

test('recognizer tolerates jitter, scaling, reversal, and rotated circle starts', () => {
  for (const rune of RUNES) {
    const dense = densifyWaypoints(rune.waypoints, 44);
    const noisy = addDeterministicJitter(scalePoints(dense, 150, 85, 25), 5.5);
    const resNoisy = recognizeStroke(noisy);
    assert.equal(resNoisy.matched, true, `Noisy ${rune.id} failed: ${JSON.stringify(resNoisy)}`);
    assert.equal(resNoisy.runeId, rune.id);

    const reversed = scalePoints(dense.slice().reverse(), 200, 20, 20);
    const resRev = recognizeStroke(reversed);
    assert.equal(resRev.matched, true, `Reversed ${rune.id} failed: ${JSON.stringify(resRev)}`);
    assert.equal(resRev.runeId, rune.id);
  }

  // Sun started at bottom and drawn CCW
  const sun = RUNES.find((r) => r.id === 'sun');
  const core = sun.waypoints.slice(0, -1);
  const rotated = [...core.slice(8), ...core.slice(0, 8), core[8]].reverse();
  const resRot = recognizeStroke(scalePoints(densifyWaypoints(rotated, 40), 200, 50, 50));
  assert.equal(resRot.matched, true);
  assert.equal(resRot.runeId, 'sun');
});

test('recognizer rejects short taps and chaotic scribbles', () => {
  const shortTap = [
    { x: 100, y: 100 },
    { x: 104, y: 102 },
    { x: 108, y: 105 },
    { x: 110, y: 107 },
  ];
  const tapRes = recognizeStroke(shortTap);
  assert.equal(tapRes.matched, false);
  assert.equal(tapRes.reason, 'too_short');

  // Chaotic zigzag scribble back and forth
  const scribble = [];
  for (let i = 0; i < 36; i += 1) {
    scribble.push({
      x: 40 + (i % 2 === 0 ? 190 : 0) + (i % 5) * 8,
      y: 40 + ((i * 73) % 190),
    });
  }
  const scribRes = recognizeStroke(scribble);
  assert.equal(scribRes.matched, false);
});

test('on-rails tracker enforces start grab, lights checkpoints, handles drift, and completes', () => {
  let tracker = createRailTracker('water');

  // Far from start checkpoint should be rejected
  const miss = startRailTracker(tracker, { x: 0.85, y: 0.85 });
  assert.equal(miss.accepted, false);

  // Near start checkpoint should accept and light checkpoint 0
  const start = tracker.checkpoints[0];
  const okStart = startRailTracker(tracker, { x: start.x + 0.04, y: start.y - 0.03 });
  assert.equal(okStart.accepted, true);
  assert.deepEqual(okStart.newlyLit, [0]);
  tracker = okStart.tracker;

  // Drift far off rail sets offRail flag without crashing or losing progress
  const drifted = advanceRailTracker(tracker, { x: 0.95, y: 0.95 });
  assert.equal(drifted.tracker.offRail, true);
  assert.equal(drifted.completed, false);
  tracker = drifted.tracker;

  // Follow full rail path to completion
  const samples = getRailSamples('water', 48);
  let completed = false;
  for (let i = 1; i < samples.length; i += 1) {
    const step = advanceRailTracker(tracker, samples[i]);
    tracker = step.tracker;
    completed = step.completed;
  }
  assert.equal(completed, true);
  assert.equal(tracker.completed, true);
  assert.equal(tracker.offRail, false);
  assert.equal(tracker.litCheckpoints.length, tracker.checkpoints.length);
});

test('encounter campaign unlocks runes on rails, tracks score/streak, and reaches victory', () => {
  const storage = createSafeStorage(makeMemoryStorage());
  let state = createInitialState(loadProgress(storage), { mode: 'encounter', difficulty: 'standard' });

  // Fresh player must learn starter runes water -> fire on rails first
  assert.equal(state.phaseStatus, 'on_rails');
  assert.equal(state.activeRailRuneId, STARTER_RUNES[0]);
  state = completeOnRailsRune(state, 'water');
  assert.equal(state.phaseStatus, 'on_rails');
  assert.equal(state.activeRailRuneId, STARTER_RUNES[1]);
  state = completeOnRailsRune(state, 'fire');
  assert.equal(state.phaseStatus, 'encounter');
  assert.equal(getCurrentEncounter(state).id, 'fire_elemental');

  // Wrong cast resets streak and deducts timer
  const wrongRes = castRuneInEncounter(
    state,
    { matched: true, runeId: 'fire', score: 0.92, reason: 'ok' },
    0.8,
  );
  assert.equal(wrongRes.outcome, 'wrong');
  assert.equal(wrongRes.state.streak, 0);
  assert.ok(wrongRes.state.phaseTimeRemaining < state.phaseTimeRemaining);
  state = wrongRes.state;

  // Play all 10 encounters to victory, completing any on-rails unlocks along the way
  let safety = 0;
  while (state.phaseStatus !== 'victory' && safety < 40) {
    safety += 1;
    if (state.phaseStatus === 'on_rails') {
      state = completeOnRailsRune(state, state.activeRailRuneId);
      continue;
    }
    const phase = getCurrentPhase(state);
    const counterId = phase.counterRunes[0];
    const castRes = castRuneInEncounter(
      state,
      { matched: true, runeId: counterId, score: 0.93, reason: 'ok' },
      0.85,
    );
    state = castRes.state;
  }

  assert.equal(state.phaseStatus, 'victory');
  assert.equal(state.masteredOnRails.length, RUNES.length);
  assert.equal(state.highestEncounter, ENCOUNTERS.length);
  assert.ok(state.score > 1500);
  assert.ok(['S', 'A', 'B', 'C'].includes(state.rank));

  // Verify persistence + reload skips starter rails
  saveProgress(storage, extractProgressSnapshot(state, true));
  const reloaded = loadProgress(storage);
  assert.equal(reloaded.victories, 1);
  assert.equal(reloaded.masteredOnRails.length, RUNES.length);
  const nextRun = createInitialState(reloaded, { mode: 'encounter' });
  assert.equal(nextRun.phaseStatus, 'encounter');

  // Reset clears everything
  const cleared = resetProgress(storage);
  assert.equal(cleared.masteredOnRails.length, 0);
  assert.equal(cleared.bestScore, 0);
});

test('timer expiration drains hearts until defeat and practice mode switches cleanly', () => {
  let state = createInitialState(
    { unlockedRunes: ['water', 'fire'], masteredOnRails: ['water', 'fire'] },
    { mode: 'encounter', difficulty: 'archmage' },
  );
  assert.equal(state.hearts, 3);

  for (let i = 0; i < 3; i += 1) {
    const res = tickEncounterTimer(state, 99);
    assert.equal(res.damaged, true);
    state = res.state;
  }
  assert.equal(state.phaseStatus, 'defeat');
  assert.equal(state.hearts, 0);

  state = switchMode(state, 'practice');
  assert.equal(state.phaseStatus, 'practice_free');
  state = startPracticeRune(state, 'sun', true);
  assert.equal(state.phaseStatus, 'practice_rails');
  assert.equal(state.activeRailRuneId, 'sun');
  state = completeOnRailsRune(state, 'sun');
  assert.equal(state.phaseStatus, 'practice_free');
  assert.ok(state.masteredOnRails.includes('sun'));
});

test('safe storage falls back cleanly when localStorage throws SecurityError', () => {
  const safe = createSafeStorage(makeThrowingStorage());
  assert.equal(safe.isPersistent, false);
  const saved = saveProgress(safe, {
    unlockedRunes: ['water'],
    masteredOnRails: ['water'],
    bestScore: 420,
    bestStreak: 3,
    highestEncounter: 2,
    victories: 0,
    totalCasts: 5,
    perfectCasts: 4,
    sfxEnabled: false,
    difficulty: 'archmage',
  });
  assert.equal(saved.bestScore, 420);
  const reloaded = loadProgress(safe);
  assert.equal(reloaded.bestScore, 420);
  assert.equal(reloaded.difficulty, 'archmage');
  assert.equal(reloaded.sfxEnabled, false);
  resetProgress(safe);
  assert.equal(loadProgress(safe).bestScore, 0);
});
