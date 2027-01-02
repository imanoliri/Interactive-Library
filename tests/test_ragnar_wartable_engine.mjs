import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WT = require(path.join(__dirname, "..", "books", "Ragnar_the_Viking", "The_Uncut_Arm_Ring", "game", "wartable_engine.js"));

// 1. Scenarios, actions, nodes intact
assert.equal(Object.keys(WT.SCENARIOS).length, 3);
assert.equal(WT.ACTIONS.length, 5);
assert.equal(Object.keys(WT.NODES).length, 6);

// 2. Scenario II: Reef Defense victory via beacon -> ebb -> lure -> brace -> cut
let s = WT.createState("reef_defense");
assert.equal(s.status, "playing");
s = WT.applyAction(s, "sound_beacon");
assert.equal(s.beaconLit, true);
s = WT.applyAction(s, "read_ebb");
assert.ok(s.tide <= 45);
s = WT.applyAction(s, "sandbar_lure");
assert.equal(s.raiderGrounded, true);
s = WT.applyAction(s, "brace_shields");
assert.equal(s.grappleActive, false);
s = WT.applyAction(s, "sandbar_lure");
if (s.status === "playing") {
  s = WT.applyAction(s, "brace_shields");
}
assert.equal(s.status, "victory");
assert.ok(s.score >= 68);

// 3. Scenario I: Skerry Crossing victory
let c = WT.createState("crossing");
c = WT.applyAction(c, "row_steer", "watch_crag");
assert.equal(c.fogActive, false);
c = WT.applyAction(c, "row_steer", "black_gull");
assert.equal(c.visitedBlackGull, true);
c = WT.applyAction(c, "brace_shields");
c = WT.applyAction(c, "read_ebb");
assert.equal(c.passedFog, true);
c = WT.applyAction(c, "row_steer", "skaldvik");
assert.equal(c.status, "victory");

// 4. Scenario III: Arm-Ring Trial win & reset determinism
let a = WT.createState("arm_ring_trial");
a = WT.applyAction(a, "sound_beacon");
a = WT.applyAction(a, "read_ebb");
a = WT.applyAction(a, "sandbar_lure");
assert.equal(a.raiderGrounded, true);
a = WT.applyAction(a, "brace_shields");
a = WT.applyAction(a, "sandbar_lure");
if (a.status === "playing") {
  a = WT.applyAction(a, "brace_shields");
}
assert.equal(a.status, "victory");
const resetA = WT.createState("arm_ring_trial");
assert.equal(resetA.turn, 0);
assert.equal(resetA.raiderGrounded, false);

// 5. Passive defeat & post-finish immutability
let d = WT.createState("crossing");
for (let i = 0; i < 6; i++) d = WT.applyAction(d, "brace_shields");
assert.equal(d.status, "defeat");
const afterWin = WT.applyAction(s, "row_steer", "skaldvik");
assert.equal(afterWin.turn, s.turn);

console.log("PASS test_ragnar_wartable_engine.mjs");
