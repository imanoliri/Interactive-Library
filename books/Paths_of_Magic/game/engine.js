// Pure state machine and safe persistence for Runecaster.
// Zero DOM dependencies; safe in sandboxed iframes where localStorage throws.

import { DIFFICULTIES, ENCOUNTERS, RUNE_BY_ID, STARTER_RUNES } from './runes_data.js';

export const STORAGE_KEY = 'runecaster_paths_of_magic_v1';

export function createDefaultProgress() {
  return {
    unlockedRunes: [],
    masteredOnRails: [],
    bestScore: 0,
    bestStreak: 0,
    highestEncounter: 0,
    victories: 0,
    totalCasts: 0,
    perfectCasts: 0,
    sfxEnabled: true,
    difficulty: 'standard',
  };
}

export function createSafeStorage(rawStorage = null) {
  const mem = new Map();
  let backing = rawStorage;
  if (backing) {
    try {
      const probe = '__rc_probe__';
      backing.setItem(probe, '1');
      backing.removeItem(probe);
    } catch (_err) {
      backing = null;
    }
  }
  return {
    isPersistent: Boolean(backing),
    getItem(key) {
      if (backing) {
        try {
          return backing.getItem(key);
        } catch (_err) {
          backing = null;
        }
      }
      return mem.has(key) ? mem.get(key) : null;
    },
    setItem(key, value) {
      const str = String(value);
      if (backing) {
        try {
          backing.setItem(key, str);
          return;
        } catch (_err) {
          backing = null;
        }
      }
      mem.set(key, str);
    },
    removeItem(key) {
      if (backing) {
        try {
          backing.removeItem(key);
          return;
        } catch (_err) {
          backing = null;
        }
      }
      mem.delete(key);
    },
  };
}

function dedupeRuneIds(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const id of list) {
    if (RUNE_BY_ID[id] && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

export function loadProgress(storage) {
  const base = createDefaultProgress();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      unlockedRunes: dedupeRuneIds(parsed.unlockedRunes),
      masteredOnRails: dedupeRuneIds(parsed.masteredOnRails),
      bestScore: Math.max(0, Number(parsed.bestScore) || 0),
      bestStreak: Math.max(0, Number(parsed.bestStreak) || 0),
      highestEncounter: Math.max(0, Math.min(ENCOUNTERS.length, Number(parsed.highestEncounter) || 0)),
      victories: Math.max(0, Number(parsed.victories) || 0),
      totalCasts: Math.max(0, Number(parsed.totalCasts) || 0),
      perfectCasts: Math.max(0, Number(parsed.perfectCasts) || 0),
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : true,
      difficulty: DIFFICULTIES[parsed.difficulty] ? parsed.difficulty : 'standard',
    };
  } catch (_err) {
    return base;
  }
}

export function saveProgress(storage, progress) {
  const clean = {
    unlockedRunes: dedupeRuneIds(progress.unlockedRunes),
    masteredOnRails: dedupeRuneIds(progress.masteredOnRails),
    bestScore: Math.max(0, Number(progress.bestScore) || 0),
    bestStreak: Math.max(0, Number(progress.bestStreak) || 0),
    highestEncounter: Math.max(0, Math.min(ENCOUNTERS.length, Number(progress.highestEncounter) || 0)),
    victories: Math.max(0, Number(progress.victories) || 0),
    totalCasts: Math.max(0, Number(progress.totalCasts) || 0),
    perfectCasts: Math.max(0, Number(progress.perfectCasts) || 0),
    sfxEnabled: Boolean(progress.sfxEnabled),
    difficulty: DIFFICULTIES[progress.difficulty] ? progress.difficulty : 'standard',
  };
  storage.setItem(STORAGE_KEY, JSON.stringify(clean));
  return clean;
}

export function resetProgress(storage) {
  storage.removeItem(STORAGE_KEY);
  return createDefaultProgress();
}

export function computeRank(score, hearts, maxHearts, difficultyId) {
  const ratio = hearts / Math.max(1, maxHearts);
  const mult = difficultyId === 'archmage' ? 1.15 : 1.0;
  const eff = score * mult;
  if (ratio >= 0.75 && eff >= 2200) return 'S';
  if (ratio >= 0.5 && eff >= 1650) return 'A';
  if (eff >= 1100) return 'B';
  return 'C';
}

export function getPhaseTimeLimit(encounterIndex, phaseIndex, difficultyId) {
  const diff = DIFFICULTIES[difficultyId] || DIFFICULTIES.standard;
  const enc = ENCOUNTERS[encounterIndex];
  if (!enc) return 15;
  const phase = enc.phases[phaseIndex] || enc.phases[0];
  return phase.timeLimitSec + diff.timerBonusSec;
}

export function getCurrentEncounter(state) {
  return ENCOUNTERS[state.encounterIndex] || null;
}

export function getCurrentPhase(state) {
  const enc = getCurrentEncounter(state);
  if (!enc) return null;
  return enc.phases[state.phaseIndex] || null;
}

function appendLog(log, text) {
  return [text, ...log].slice(0, 8);
}

export function createInitialState(progress = createDefaultProgress(), options = {}) {
  const diffId = DIFFICULTIES[options.difficulty || progress.difficulty]
    ? (options.difficulty || progress.difficulty)
    : 'standard';
  const diff = DIFFICULTIES[diffId];
  const mode = options.mode === 'practice' ? 'practice' : 'encounter';

  const mastered = dedupeRuneIds(progress.masteredOnRails);
  const unlocked = dedupeRuneIds([...progress.unlockedRunes, ...mastered]);
  const missingStarters = STARTER_RUNES.filter((id) => !mastered.includes(id));

  let railQueue = [];
  let activeRailRuneId = null;
  let phaseStatus = 'encounter';
  let feedback = { tone: 'info', text: 'Read the threat cue and cast the counter rune!' };

  if (mode === 'practice') {
    phaseStatus = 'practice_free';
    feedback = { tone: 'info', text: 'Practice Mode: draw any unlocked rune freely, or pick a rune to trace on rails.' };
  } else if (missingStarters.length > 0) {
    railQueue = missingStarters.slice(1);
    activeRailRuneId = missingStarters[0];
    phaseStatus = 'on_rails';
    const rune = RUNE_BY_ID[activeRailRuneId];
    feedback = {
      tone: 'accent',
      text: `Trace ${rune.name} (${rune.element}) on the glowing rail to bind it to your Grimoire.`,
    };
  } else {
    const enc = ENCOUNTERS[0];
    feedback = {
      tone: 'info',
      text: `${enc.name} approaches! Cast the counter rune before the bar drains.`,
    };
  }

  const timeTotal = getPhaseTimeLimit(0, 0, diffId);
  return {
    mode,
    difficulty: diffId,
    phaseStatus,
    railQueue,
    activeRailRuneId,
    encounterIndex: 0,
    phaseIndex: 0,
    hearts: diff.hearts,
    maxHearts: diff.hearts,
    score: 0,
    streak: 0,
    bestRunStreak: 0,
    rank: null,
    phaseTimeRemaining: timeTotal,
    phaseTimeTotal: timeTotal,
    peekOpen: false,
    usedPeekOnPhase: false,
    practiceTargetRuneId: null,
    unlockedRunes: unlocked,
    masteredOnRails: mastered,
    lastRecognition: null,
    lastFeedback: feedback,
    log: mode === 'practice'
      ? ['Entered Grimoire & Practice Mode.']
      : missingStarters.length > 0
        ? [`Trial begins — attuning starter rune: ${RUNE_BY_ID[missingStarters[0]].name}.`]
        : ['Trial begins — facing Fire Elemental.'],
    totalCasts: progress.totalCasts || 0,
    perfectCasts: progress.perfectCasts || 0,
    victories: progress.victories || 0,
    highestEncounter: progress.highestEncounter || 0,
    bestScore: progress.bestScore || 0,
    bestStreak: progress.bestStreak || 0,
  };
}

export function extractProgressSnapshot(state, sfxEnabled = true) {
  return {
    unlockedRunes: dedupeRuneIds(state.unlockedRunes),
    masteredOnRails: dedupeRuneIds(state.masteredOnRails),
    bestScore: Math.max(state.bestScore || 0, state.score || 0),
    bestStreak: Math.max(state.bestStreak || 0, state.bestRunStreak || 0),
    highestEncounter: Math.max(
      state.highestEncounter || 0,
      state.phaseStatus === 'victory' ? ENCOUNTERS.length : state.encounterIndex,
    ),
    victories: state.victories || 0,
    totalCasts: state.totalCasts || 0,
    perfectCasts: state.perfectCasts || 0,
    sfxEnabled: Boolean(sfxEnabled),
    difficulty: DIFFICULTIES[state.difficulty] ? state.difficulty : 'standard',
  };
}

export function completeOnRailsRune(state, runeId) {
  const rune = RUNE_BY_ID[runeId];
  if (!rune) return state;

  const unlockedRunes = dedupeRuneIds([...state.unlockedRunes, runeId]);
  const masteredOnRails = dedupeRuneIds([...state.masteredOnRails, runeId]);

  if (state.phaseStatus === 'practice_rails') {
    return {
      ...state,
      unlockedRunes,
      masteredOnRails,
      phaseStatus: 'practice_free',
      activeRailRuneId: null,
      practiceTargetRuneId: runeId,
      lastFeedback: {
        tone: 'success',
        text: `${rune.name} mastered on rails! Try casting it freehand now.`,
      },
      log: appendLog(state.log, `Practiced ${rune.name} (${rune.element}) on rails.`),
    };
  }

  if (state.phaseStatus !== 'on_rails') {
    return { ...state, unlockedRunes, masteredOnRails };
  }

  const remainingQueue = state.railQueue.filter((id) => id !== runeId);
  if (remainingQueue.length > 0) {
    const nextRuneId = remainingQueue[0];
    const nextRune = RUNE_BY_ID[nextRuneId];
    return {
      ...state,
      unlockedRunes,
      masteredOnRails,
      railQueue: remainingQueue.slice(1),
      activeRailRuneId: nextRuneId,
      lastFeedback: {
        tone: 'success',
        text: `${rune.name} learned! Next up: trace ${nextRune.name} (${nextRune.element}).`,
      },
      log: appendLog(state.log, `Learned ${rune.name} (${rune.element})!`),
    };
  }

  const enc = ENCOUNTERS[state.encounterIndex];
  const timeTotal = getPhaseTimeLimit(state.encounterIndex, state.phaseIndex, state.difficulty);
  return {
    ...state,
    unlockedRunes,
    masteredOnRails,
    railQueue: [],
    activeRailRuneId: null,
    phaseStatus: 'encounter',
    phaseTimeRemaining: timeTotal,
    phaseTimeTotal: timeTotal,
    usedPeekOnPhase: false,
    peekOpen: false,
    lastFeedback: {
      tone: 'success',
      text: `${rune.name} bound to your Grimoire! ${enc.name} awaits — cast the counter rune!`,
    },
    log: appendLog(state.log, `Learned ${rune.name} (${rune.element})! Facing ${enc.name}.`),
  };
}

export function castRuneInEncounter(state, recognition, remainingRatio = null) {
  if (state.phaseStatus !== 'encounter') return { state, outcome: 'ignored' };

  const enc = getCurrentEncounter(state);
  const phase = getCurrentPhase(state);
  if (!enc || !phase) return { state, outcome: 'ignored' };

  if (!recognition || !recognition.matched || !recognition.runeId) {
    const hint = recognition && recognition.reason === 'too_short'
      ? 'Stroke too short — draw a bold, larger rune across the pad.'
      : 'Unrecognized stroke — trace clearly from start to finish (or peek at the Grimoire).';
    return {
      outcome: 'unrecognized',
      state: {
        ...state,
        lastRecognition: recognition || null,
        lastFeedback: { tone: 'warn', text: hint },
      },
    };
  }

  const castId = recognition.runeId;
  const castRune = RUNE_BY_ID[castId];
  const isCounter = phase.counterRunes.includes(castId);

  if (!isCounter) {
    const penaltySec = 2.5;
    const nextTime = Math.max(0.5, Number((state.phaseTimeRemaining - penaltySec).toFixed(2)));
    return {
      outcome: 'wrong',
      state: {
        ...state,
        streak: 0,
        totalCasts: state.totalCasts + 1,
        phaseTimeRemaining: nextTime,
        lastRecognition: recognition,
        lastFeedback: {
          tone: 'error',
          text: `Cast ${castRune.name} (${castRune.element}) — resisted by ${phase.affinityLabel}! -${penaltySec}s`,
        },
        log: appendLog(state.log, `${castRune.name} resisted by ${enc.name} (${phase.affinityLabel}).`),
      },
    };
  }

  const diff = DIFFICULTIES[state.difficulty] || DIFFICULTIES.standard;
  const ratio = remainingRatio === null
    ? Math.max(0, Math.min(1, state.phaseTimeRemaining / Math.max(1, state.phaseTimeTotal)))
    : Math.max(0, Math.min(1, remainingRatio));
  const peekFactor = state.usedPeekOnPhase ? 0.85 : 1.0;
  const gained = Math.round((120 + Math.round(ratio * 80) + state.streak * 25) * diff.scoreMult * peekFactor);

  const nextScore = state.score + gained;
  const nextStreak = state.streak + 1;
  const nextBestRunStreak = Math.max(state.bestRunStreak, nextStreak);
  const nextBestScore = Math.max(state.bestScore, nextScore);
  const nextBestStreak = Math.max(state.bestStreak, nextBestRunStreak);
  const isPerfect = recognition.score >= 0.78;
  const nextTotalCasts = state.totalCasts + 1;
  const nextPerfectCasts = state.perfectCasts + (isPerfect ? 1 : 0);

  // Advance phase or encounter
  if (state.phaseIndex + 1 < enc.phases.length) {
    const nextPhaseIdx = state.phaseIndex + 1;
    const nextPhase = enc.phases[nextPhaseIdx];
    const nextTimeTotal = getPhaseTimeLimit(state.encounterIndex, nextPhaseIdx, state.difficulty);
    return {
      outcome: 'hit_phase',
      gained,
      state: {
        ...state,
        score: nextScore,
        streak: nextStreak,
        bestRunStreak: nextBestRunStreak,
        bestScore: nextBestScore,
        bestStreak: nextBestStreak,
        totalCasts: nextTotalCasts,
        perfectCasts: nextPerfectCasts,
        phaseIndex: nextPhaseIdx,
        phaseTimeRemaining: nextTimeTotal,
        phaseTimeTotal: nextTimeTotal,
        usedPeekOnPhase: false,
        peekOpen: false,
        lastRecognition: recognition,
        lastFeedback: {
          tone: 'success',
          text: `${castRune.name} shattered ${phase.title}! +${gained} pts · Next: ${nextPhase.title}`,
        },
        log: appendLog(state.log, `Hit ${enc.name} with ${castRune.name} (+${gained}).`),
      },
    };
  }

  // Encounter defeated
  const nextEncIdx = state.encounterIndex + 1;
  const nextHighest = Math.max(state.highestEncounter, nextEncIdx);

  if (nextEncIdx >= ENCOUNTERS.length) {
    const rank = computeRank(nextScore, state.hearts, state.maxHearts, state.difficulty);
    return {
      outcome: 'victory',
      gained,
      state: {
        ...state,
        score: nextScore,
        streak: nextStreak,
        bestRunStreak: nextBestRunStreak,
        bestScore: nextBestScore,
        bestStreak: nextBestStreak,
        highestEncounter: ENCOUNTERS.length,
        victories: state.victories + 1,
        totalCasts: nextTotalCasts,
        perfectCasts: nextPerfectCasts,
        rank,
        phaseStatus: 'victory',
        peekOpen: false,
        lastRecognition: recognition,
        lastFeedback: {
          tone: 'success',
          text: `${castRune.name} vanquished the ${enc.name}! Rank ${rank} · ${nextScore} pts!`,
        },
        log: appendLog(state.log, `Victory! Defeated ${enc.name} with ${castRune.name} (Rank ${rank}).`),
      },
    };
  }

  const nextEnc = ENCOUNTERS[nextEncIdx];
  const unlockId = nextEnc.unlockBefore;
  const needsRails = unlockId && !state.masteredOnRails.includes(unlockId);
  const nextTimeTotal = getPhaseTimeLimit(nextEncIdx, 0, state.difficulty);

  if (needsRails) {
    const unlockRune = RUNE_BY_ID[unlockId];
    return {
      outcome: 'defeated_encounter_unlock',
      gained,
      unlockedRuneId: unlockId,
      state: {
        ...state,
        encounterIndex: nextEncIdx,
        phaseIndex: 0,
        score: nextScore,
        streak: nextStreak,
        bestRunStreak: nextBestRunStreak,
        bestScore: nextBestScore,
        bestStreak: nextBestStreak,
        highestEncounter: nextHighest,
        totalCasts: nextTotalCasts,
        perfectCasts: nextPerfectCasts,
        phaseStatus: 'on_rails',
        activeRailRuneId: unlockId,
        railQueue: [],
        phaseTimeRemaining: nextTimeTotal,
        phaseTimeTotal: nextTimeTotal,
        usedPeekOnPhase: false,
        peekOpen: false,
        lastRecognition: recognition,
        lastFeedback: {
          tone: 'accent',
          text: `${enc.name} defeated (+${gained})! New rune unlocked: trace ${unlockRune.name} (${unlockRune.element}).`,
        },
        log: appendLog(state.log, `Defeated ${enc.name} (+${gained}). Unlocked ${unlockRune.name}!`),
      },
    };
  }

  return {
    outcome: 'defeated_encounter',
    gained,
    state: {
      ...state,
      encounterIndex: nextEncIdx,
      phaseIndex: 0,
      score: nextScore,
      streak: nextStreak,
      bestRunStreak: nextBestRunStreak,
      bestScore: nextBestScore,
      bestStreak: nextBestStreak,
      highestEncounter: nextHighest,
      totalCasts: nextTotalCasts,
      perfectCasts: nextPerfectCasts,
      phaseTimeRemaining: nextTimeTotal,
      phaseTimeTotal: nextTimeTotal,
      usedPeekOnPhase: false,
      peekOpen: false,
      lastRecognition: recognition,
      lastFeedback: {
        tone: 'success',
        text: `${enc.name} defeated with ${castRune.name}! +${gained} pts · Next: ${nextEnc.name}`,
      },
      log: appendLog(state.log, `Defeated ${enc.name} (+${gained}). Next: ${nextEnc.name}.`),
    },
  };
}

export function handleTimerExpired(state) {
  if (state.phaseStatus !== 'encounter') return state;
  const enc = getCurrentEncounter(state);
  const nextHearts = Math.max(0, state.hearts - 1);
  if (nextHearts <= 0) {
    return {
      ...state,
      hearts: 0,
      streak: 0,
      phaseStatus: 'defeat',
      peekOpen: false,
      phaseTimeRemaining: 0,
      lastFeedback: {
        tone: 'error',
        text: `${enc ? enc.name : 'The foe'} overwhelmed your ward! Try again to master the runes.`,
      },
      log: appendLog(state.log, `Defeated by ${enc ? enc.name : 'encounter'}.`),
    };
  }
  return {
    ...state,
    hearts: nextHearts,
    streak: 0,
    phaseTimeRemaining: state.phaseTimeTotal,
    lastFeedback: {
      tone: 'error',
      text: `Too slow! ${enc ? enc.name : 'The foe'} struck through your ward (-1 heart). Cast again!`,
    },
    log: appendLog(state.log, `Ward cracked by ${enc ? enc.name : 'foe'} (${nextHearts} hearts left).`),
  };
}

export function tickEncounterTimer(state, dtSec) {
  if (state.phaseStatus !== 'encounter' || dtSec <= 0) return { state, damaged: false };
  const nextTime = Number((state.phaseTimeRemaining - dtSec).toFixed(3));
  if (nextTime <= 0) {
    return { state: handleTimerExpired(state), damaged: true };
  }
  return {
    state: { ...state, phaseTimeRemaining: nextTime },
    damaged: false,
  };
}

export function togglePeek(state) {
  if (state.phaseStatus !== 'encounter') return state;
  const nextOpen = !state.peekOpen;
  return {
    ...state,
    peekOpen: nextOpen,
    usedPeekOnPhase: state.usedPeekOnPhase || nextOpen,
  };
}

export function startPracticeRune(state, runeId, onRails = false) {
  const rune = RUNE_BY_ID[runeId];
  if (!rune) return state;
  if (onRails) {
    return {
      ...state,
      mode: 'practice',
      phaseStatus: 'practice_rails',
      activeRailRuneId: runeId,
      practiceTargetRuneId: runeId,
      lastFeedback: {
        tone: 'accent',
        text: `Guided Trace: follow the glowing ${rune.name} (${rune.element}) rail.`,
      },
    };
  }
  return {
    ...state,
    mode: 'practice',
    phaseStatus: 'practice_free',
    activeRailRuneId: null,
    practiceTargetRuneId: runeId,
    lastFeedback: {
      tone: 'info',
      text: `Free-Cast Practice: draw ${rune.name} (${rune.element}) from memory!`,
    },
  };
}

export function switchMode(state, mode) {
  if (mode === 'practice') {
    return {
      ...state,
      mode: 'practice',
      phaseStatus: 'practice_free',
      activeRailRuneId: null,
      peekOpen: false,
      lastFeedback: {
        tone: 'info',
        text: 'Grimoire & Practice: draw any rune freehand, or pick one below to trace on rails.',
      },
    };
  }
  return createInitialState(extractProgressSnapshot(state), {
    mode: 'encounter',
    difficulty: state.difficulty,
  });
}
