/* Viking War-Table Minigame Engine — Ragnar the Viking (#52) Book I
 * Pure UMD module (runs identically in browser window.RagnarWarTable & Node tests).
 * Zero emojis, zero external URLs, zero DOM dependencies.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RagnarWarTable = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var NODES = {
    skaldvik: { id: "skaldvik", name: "Skaldvik Harbor", x: 16, y: 71, kind: "harbor" },
    watch_crag: { id: "watch_crag", name: "Watch-Crag Beacon", x: 31, y: 27, kind: "beacon" },
    black_gull: { id: "black_gull", name: "Black Gull Island", x: 69, y: 24, kind: "island" },
    sunken_teeth: { id: "sunken_teeth", name: "Sunken Teeth Cut", x: 48, y: 47, kind: "fog" },
    sandbar: { id: "sandbar", name: "Whaleback Sandbar", x: 67, y: 73, kind: "sandbar" },
    outer_sound: { id: "outer_sound", name: "Outer Sound", x: 87, y: 48, kind: "raider" },
  };

  var ROUTES = [
    ["skaldvik", "watch_crag"],
    ["skaldvik", "sunken_teeth"],
    ["watch_crag", "sunken_teeth"],
    ["watch_crag", "black_gull"],
    ["sunken_teeth", "black_gull"],
    ["sunken_teeth", "sandbar"],
    ["skaldvik", "sandbar"],
    ["black_gull", "outer_sound"],
    ["sandbar", "outer_sound"],
  ];

  var SCENARIOS = {
    crossing: {
      id: "crossing",
      title: "I. The Skerry Crossing",
      subtitle: "Ch 3–5 · Steer Swift-Wren past squall, wolf-night, and Sunken Teeth fog.",
      maxTurns: 6,
      startNode: "skaldvik",
      raiderStart: "outer_sound",
      targetNode: "skaldvik",
      doctrineDefault: "steady_trim",
      hull: 100,
      crew: 100,
      fleet: 100,
      beaconOn: false,
      objective: "Reach Black Gull Island, endure the tide-night, and return safely through Sunken Teeth fog before Turn 6.",
    },
    reef_defense: {
      id: "reef_defense",
      title: "II. Whaleback Reef Defense",
      subtitle: "Ch 6–8 · Hold Oak-Bearer against Grimnir Split-Shield on the falling ebb.",
      maxTurns: 6,
      startNode: "skaldvik",
      raiderStart: "outer_sound",
      targetNode: "sandbar",
      doctrineDefault: "sandbar_lure",
      hull: 100,
      crew: 100,
      fleet: 100,
      beaconOn: false,
      objective: "Protect the herring fleet and force Black Crow to retreat across Whaleback Sandbar.",
    },
    arm_ring_trial: {
      id: "arm_ring_trial",
      title: "III. The Uncut Arm-Ring Trial",
      subtitle: "Full Book I Saga · Storm seamanship, beacon warning, and ebb-tide defense.",
      maxTurns: 6,
      startNode: "skaldvik",
      raiderStart: "outer_sound",
      targetNode: "sandbar",
      doctrineDefault: "sandbar_lure",
      hull: 95,
      crew: 95,
      fleet: 100,
      beaconOn: false,
      objective: "Complete all three spring trials with Hull, Crew, and Fleet unbroken to win the Uncut Bronze Arm-Ring.",
    },
  };

  var ACTIONS = [
    {
      id: "row_steer",
      label: "Row & Steer",
      token: "faering",
      short: "Advance along the fjord lane toward the next waypoint.",
    },
    {
      id: "sound_beacon",
      label: "Light Beacon",
      token: "beacon",
      short: "Signal from Watch-Crag: alerts fishing boats and weakens outlaw surprise.",
    },
    {
      id: "brace_shields",
      label: "Brace Shields",
      token: "shield",
      short: "Lock Sigrid's overlapping linden wall (+Hull stability & repel boarding).",
    },
    {
      id: "read_ebb",
      label: "Read Ebb-Tide",
      token: "storm",
      short: "Sound kelp & swell: advances ebb depth, avoids rock damage, guides fog crossing.",
    },
    {
      id: "sandbar_lure",
      label: "Lure / Cut Hemp",
      token: "knarr",
      short: "Draw Black Crow onto Whaleback shingle or sever taut grapple lines.",
    },
  ];

  function createState(scenarioId) {
    var sc = SCENARIOS[scenarioId] || SCENARIOS.reef_defense;
    return {
      scenarioId: sc.id,
      title: sc.title,
      turn: 0,
      maxTurns: sc.maxTurns,
      playerNode: sc.startNode,
      raiderNode: sc.raiderStart,
      visitedBlackGull: false,
      passedFog: false,
      hull: sc.hull,
      crew: sc.crew,
      fleet: sc.fleet,
      tide: sc.id === "crossing" ? 50 : 75, // drops toward 0 (low ebb exposes sandbar)
      beaconLit: sc.beaconOn,
      shieldBraced: false,
      raiderGrounded: false,
      raiderPressure: 0,
      grappleActive: false,
      fogActive: sc.id === "crossing",
      status: "playing", // playing | victory | defeat
      rank: "",
      doctrine: sc.doctrineDefault,
      score: 0,
      lastFx: null,
      log: [
        sc.id === "crossing"
          ? "Dawn breaks at Skaldvik Jetty. Swift-Wren stands ready for the Skerry Crossing."
          : sc.id === "reef_defense"
          ? "Three dark sails round Whaleback Reef. Oak-Bearer waits at the slipway rollers."
          : "Spring trials begin. Sea, fog, and Grimnir's Black Crow test Skaldvik in one tide.",
      ],
    };
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function pushLog(state, text) {
    state.log.unshift("T" + state.turn + ": " + text);
    if (state.log.length > 10) state.log.length = 10;
  }

  function computeRank(score) {
    if (score >= 88) return "Uncut Bronze Arm-Ring (Master)";
    if (score >= 68) return "Carved Ash Honor-Oar (Steady)";
    return "Skaldvik Oar-Bench (Passed)";
  }

  function finalize(state, outcome, reason) {
    state.status = outcome;
    var bonus = state.beaconLit ? 10 : 0;
    if (state.raiderGrounded) bonus += 15;
    if (state.visitedBlackGull) bonus += 10;
    if (state.passedFog) bonus += 10;
    var raw = Math.round(state.hull * 0.3 + state.crew * 0.3 + state.fleet * 0.3 + bonus);
    state.score = outcome === "victory" ? clamp(raw, 45, 100) : clamp(Math.round(raw * 0.55), 0, 44);
    state.rank = outcome === "victory" ? computeRank(state.score) : "Hull Lost — Try the Ebb Again";
    pushLog(state, reason);
  }

  function applyAction(prev, actionId, targetNodeId) {
    if (!prev || prev.status !== "playing") return prev;
    var state = JSON.parse(JSON.stringify(prev));
    state.turn += 1;
    state.shieldBraced = false;
    state.tide = clamp(state.tide - 12, 0, 100);
    var fx = { kind: actionId, from: state.playerNode, to: targetNodeId || state.playerNode };

    if (state.scenarioId === "crossing") {
      if (actionId === "row_steer") {
        if (!state.visitedBlackGull) {
          state.playerNode = targetNodeId === "watch_crag" ? "watch_crag" : "black_gull";
          if (state.playerNode === "black_gull") {
            state.visitedBlackGull = true;
            state.crew = clamp(state.crew - 8, 0, 100);
            state.hull = clamp(state.hull - 8, 0, 100);
            pushLog(state, "Swift-Wren reaches Black Gull gravel cove. One pine strake weeps cold seawater.");
          } else {
            state.fogActive = false;
            pushLog(state, "Passing Watch-Crag leeward: Aslaug warns of the inward-turning gannets.");
          }
        } else if (!state.passedFog) {
          state.playerNode = "sunken_teeth";
          state.passedFog = true;
          state.hull = clamp(state.hull - (state.fogActive ? 10 : 3), 0, 100);
          pushLog(state, "Six steady oars carry Swift-Wren into Sunken Teeth mist.");
        } else {
          state.playerNode = "skaldvik";
          pushLog(state, "Pier fenders kiss softly at Skaldvik. Every boy steps ashore dry.");
        }
      } else if (actionId === "read_ebb") {
        state.fogActive = false;
        state.tide = clamp(state.tide - 6, 0, 100);
        state.crew = clamp(state.crew + 6, 0, 100);
        if (state.visitedBlackGull) {
          state.passedFog = true;
          state.playerNode = "sunken_teeth";
          pushLog(state, "Rebound swell and kelp ribbons betray Sunken Teeth cleanly — safe passage!");
        } else {
          pushLog(state, "Cloud line read early. Reefed wool keeps the pine yardarm whole.");
        }
      } else if (actionId === "brace_shields") {
        state.shieldBraced = true;
        state.hull = clamp(state.hull + 10, 0, 100);
        state.crew = clamp(state.crew + 6, 0, 100);
        pushLog(state, "Wool oakum caulked tight by lantern light; Toke stays warm under the spare cloak.");
      } else if (actionId === "sound_beacon") {
        state.beaconLit = true;
        state.crew = clamp(state.crew + 8, 0, 100);
        state.fogActive = false;
        pushLog(state, "Watch-Crag horn answers across the white wool — true bearing home!");
      } else if (actionId === "sandbar_lure") {
        state.crew = clamp(state.crew + 5, 0, 100);
        state.hull = clamp(state.hull - 4, 0, 100);
        if (state.visitedBlackGull && !state.passedFog) {
          state.playerNode = "sunken_teeth";
          state.passedFog = true;
          pushLog(state, "Bailer shared and stroke reset; superstitious dread breaks in the fog.");
        } else if (state.passedFog) {
          state.playerNode = "skaldvik";
          pushLog(state, "Calm landing at the wet pier ahead of the storm.");
        } else {
          state.playerNode = "black_gull";
          state.visitedBlackGull = true;
          pushLog(state, "Tossed tallow keeps the winter wolf calm beyond the driftwood.");
        }
      }
      fx.to = state.playerNode;
      state.lastFx = fx;

      if (state.hull <= 0 || state.crew <= 0) {
        finalize(state, "defeat", "Swift-Wren could not hold the cold swell. Reset and reef earlier.");
      } else if (state.visitedBlackGull && state.passedFog && state.playerNode === "skaldvik") {
        finalize(state, "victory", "Skerry Crossing passed! Dry floorboards at Skaldvik pier.");
      } else if (state.turn >= state.maxTurns) {
        if (state.visitedBlackGull && state.passedFog) {
          finalize(state, "victory", "Safe return on the closing ebb — both spring trials recorded!");
        } else {
          finalize(state, "defeat", "Storm tide closed before Swift-Wren cleared Sunken Teeth.");
        }
      }
      return state;
    }

    // Scenarios II (reef_defense) & III (arm_ring_trial)
    if (actionId === "row_steer") {
      if (targetNodeId && NODES[targetNodeId] && targetNodeId !== "outer_sound") {
        state.playerNode = targetNodeId;
      } else if (state.playerNode === "skaldvik") {
        state.playerNode = "sunken_teeth";
      } else {
        state.playerNode = "sandbar";
      }
      if (state.playerNode === "black_gull") state.visitedBlackGull = true;
      if (state.playerNode === "sunken_teeth") state.passedFog = true;
      state.fleet = clamp(state.fleet + 4, 0, 100);
      pushLog(state, "Oak-Bearer shifts cleanly to " + NODES[state.playerNode].name + ".");
    } else if (actionId === "sound_beacon") {
      state.beaconLit = true;
      state.fleet = clamp(state.fleet + 14, 0, 100);
      state.raiderPressure = Math.max(0, state.raiderPressure - 1);
      pushLog(state, "Aslaug fires green pine smoke & sounds three horn-blasts — herring boats race for the creek!");
    } else if (actionId === "brace_shields") {
      state.shieldBraced = true;
      state.grappleActive = false;
      state.hull = clamp(state.hull + 8, 0, 100);
      state.crew = clamp(state.crew + 6, 0, 100);
      pushLog(state, "Sigrid locks linden shields at the bow; Halvar holds the waist firm.");
    } else if (actionId === "read_ebb") {
      state.tide = clamp(state.tide - 18, 0, 100);
      state.passedFog = true;
      state.crew = clamp(state.crew + 4, 0, 100);
      if (state.tide <= 35 && state.raiderNode === "sandbar" && !state.raiderGrounded) {
        state.raiderGrounded = true;
        pushLog(state, "Falling ebb snaps shut beneath Black Crow's keel! Grimnir grounds fast on shingle!");
      } else {
        pushLog(state, "Torstein sounds the falling ebb (" + state.tide + "% water over the gravel bar).");
      }
    } else if (actionId === "sandbar_lure") {
      if (state.grappleActive) {
        state.grappleActive = false;
        state.crew = clamp(state.crew + 6, 0, 100);
        pushLog(state, "Ulf sprints under Ragnar's shield and severs both taut hemp grapple lines!");
      } else {
        state.playerNode = "sandbar";
        state.raiderNode = "sandbar";
        state.fleet = clamp(state.fleet + 8, 0, 100);
        if (state.tide <= 48) {
          state.raiderGrounded = true;
          state.hull = clamp(state.hull - 4, 0, 100);
          pushLog(state, "Oak-Bearer kisses kelp and clears the crest — Black Crow grounds hard behind!");
        } else {
          state.hull = clamp(state.hull - 9, 0, 100);
          pushLog(state, "Grimnir chases Oak-Bearer toward Whaleback! Drop the ebb lower to trap his keel.");
        }
      }
    }

    fx.to = state.playerNode;

    // Raider counter-move
    if (!state.raiderGrounded) {
      if (state.raiderNode === "outer_sound") {
        state.raiderNode = "sandbar";
        state.fleet = clamp(state.fleet - (state.beaconLit ? 5 : 14), 0, 100);
        pushLog(state, "Black Crow closes on Whaleback outer cut.");
      } else if (state.raiderNode === "sandbar") {
        if (!state.shieldBraced) {
          state.grappleActive = true;
          state.hull = clamp(state.hull - 12, 0, 100);
          state.fleet = clamp(state.fleet - (state.beaconLit ? 4 : 10), 0, 100);
          pushLog(state, "Outlaw hooks bite the starboard rail! Cut hemp or lock shields.");
        } else {
          state.hull = clamp(state.hull - 4, 0, 100);
          pushLog(state, "Overlapping linden rims turn back Grimnir's grapple shove.");
        }
      }
    } else {
      // Grounded raider loses momentum each turn until forced to retreat
      state.raiderPressure += 1;
      if (!state.shieldBraced) {
        state.grappleActive = true;
        state.hull = clamp(state.hull - 5, 0, 100);
      }
      if (state.raiderPressure >= 2 && !state.grappleActive) {
        state.raiderNode = "outer_sound";
        finalize(
          state,
          "victory",
          "Village horns boom across the ebb! Grimnir cuts anchor and flees north-west."
        );
        state.lastFx = fx;
        return state;
      }
    }

    state.lastFx = fx;

    if (state.hull <= 0 || state.crew <= 0 || state.fleet <= 0) {
      finalize(state, "defeat", "The outlaw galleys broke the reef line. Rally the watch and try again.");
    } else if (state.turn >= state.maxTurns) {
      if (state.fleet >= 60 && (state.raiderGrounded || state.beaconLit)) {
        state.raiderNode = "outer_sound";
        finalize(
          state,
          "victory",
          "Sigurd's horn-boats close the creek! Grimnir retreats with zero Skaldvik neighbors lost."
        );
      } else {
        finalize(state, "defeat", "High water held too long for the sandbar trap. Read the ebb & light the beacon!");
      }
    }
    return state;
  }

  return {
    NODES: NODES,
    ROUTES: ROUTES,
    SCENARIOS: SCENARIOS,
    ACTIONS: ACTIONS,
    createState: createState,
    applyAction: applyAction,
  };
});
