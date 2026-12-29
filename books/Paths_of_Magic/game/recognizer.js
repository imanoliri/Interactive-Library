// Forgiving single-stroke rune recognizer & on-rails guidance tracker.
// Pure ES module, zero DOM dependencies.

import { RUNES, RUNE_BY_ID } from './runes_data.js';

export const RESAMPLE_COUNT = 32;

function toPointObj(pt) {
  if (Array.isArray(pt)) {
    return { x: Number(pt[0]), y: Number(pt[1]) };
  }
  return { x: Number(pt.x), y: Number(pt.y) };
}

export function pointDist(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function computePathLength(rawPoints) {
  let len = 0;
  for (let i = 1; i < rawPoints.length; i += 1) {
    len += pointDist(rawPoints[i - 1], rawPoints[i]);
  }
  return len;
}

function getBounds(points) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  return {
    minX,
    maxX,
    minY,
    maxY,
    width: Math.max(0, maxX - minX),
    height: Math.max(0, maxY - minY),
  };
}

export function resamplePath(rawPoints, n = RESAMPLE_COUNT) {
  const pts = rawPoints.map(toPointObj);
  if (pts.length === 0) return [];
  if (pts.length === 1) return Array.from({ length: n }, () => ({ x: pts[0].x, y: pts[0].y }));

  const totalLen = computePathLength(pts);
  if (totalLen <= 1e-6) {
    return Array.from({ length: n }, () => ({ x: pts[0].x, y: pts[0].y }));
  }

  const interval = totalLen / (n - 1);
  const out = [{ x: pts[0].x, y: pts[0].y }];
  const work = pts.map((p) => ({ x: p.x, y: p.y }));
  let accum = 0;

  let i = 1;
  while (i < work.length && out.length < n) {
    const prev = work[i - 1];
    const curr = work[i];
    const d = pointDist(prev, curr);
    if (accum + d >= interval && d > 1e-9) {
      const t = (interval - accum) / d;
      const inserted = {
        x: prev.x + t * (curr.x - prev.x),
        y: prev.y + t * (curr.y - prev.y),
      };
      out.push(inserted);
      work.splice(i, 0, inserted);
      accum = 0;
      i += 1;
    } else {
      accum += d;
      i += 1;
    }
  }

  while (out.length < n) {
    const last = work[work.length - 1];
    out.push({ x: last.x, y: last.y });
  }
  return out.slice(0, n);
}

export function normalizePoints(points) {
  const b = getBounds(points);
  const scale = Math.max(b.width, b.height, 1e-6);
  const cx = (b.minX + b.maxX) / 2;
  const cy = (b.minY + b.maxY) / 2;
  return points.map((p) => ({
    x: 0.5 + (p.x - cx) / scale,
    y: 0.5 + (p.y - cy) / scale,
  }));
}

export function computeDirections(pts) {
  const dirs = [];
  for (let i = 1; i < pts.length; i += 1) {
    const dx = pts[i].x - pts[i - 1].x;
    const dy = pts[i].y - pts[i - 1].y;
    const m = Math.hypot(dx, dy);
    if (m > 1e-6) {
      dirs.push({ x: dx / m, y: dy / m });
    } else {
      dirs.push({ x: 0, y: 0 });
    }
  }
  return dirs;
}

function isClosedPath(normPts) {
  if (normPts.length < 4) return false;
  return pointDist(normPts[0], normPts[normPts.length - 1]) < 0.32;
}

function shiftClosedLoop(pts, shift) {
  const core = pts.slice(0, pts.length - 1);
  const n = core.length;
  const out = [];
  for (let i = 0; i < n; i += 1) {
    out.push(core[(i + shift) % n]);
  }
  out.push(out[0]);
  return out;
}

function prepareTemplate(rune) {
  const raw = rune.waypoints.map(toPointObj);
  const resampled = resamplePath(raw, RESAMPLE_COUNT);
  const norm = normalizePoints(resampled);
  return {
    id: rune.id,
    closed: Boolean(rune.closed),
    pts: norm,
    dirs: computeDirections(norm),
  };
}

const TEMPLATE_CACHE = Object.fromEntries(RUNES.map((r) => [r.id, prepareTemplate(r)]));

function scoreCandidate(userPts, userDirs, userClosed, tmplPts, tmplDirs, tmplClosed) {
  const n = Math.min(userPts.length, tmplPts.length);
  let distSum = 0;
  for (let i = 0; i < n; i += 1) {
    distSum += pointDist(userPts[i], tmplPts[i]);
  }
  const meanDist = distSum / Math.max(1, n);
  const posScore = Math.max(0, 1 - meanDist / 0.44);

  const dn = Math.min(userDirs.length, tmplDirs.length);
  let cosSum = 0;
  for (let i = 0; i < dn; i += 1) {
    cosSum += userDirs[i].x * tmplDirs[i].x + userDirs[i].y * tmplDirs[i].y;
  }
  const meanCos = cosSum / Math.max(1, dn);
  const dirScore = Math.max(0, (meanCos + 0.15) / 1.15);

  const startDist = pointDist(userPts[0], tmplPts[0]);
  const endDist = pointDist(userPts[n - 1], tmplPts[n - 1]);
  let endScore = Math.max(0, 1 - (startDist + endDist) / 0.9);
  if (tmplClosed === userClosed) {
    endScore = Math.min(1, endScore + 0.12);
  } else {
    endScore = Math.max(0, endScore - 0.35);
  }

  const combined = 0.50 * posScore + 0.38 * dirScore + 0.12 * endScore;
  return Number(Math.max(0, Math.min(1, combined)).toFixed(4));
}

export function scoreStrokeAgainstRune(rawPoints, runeId) {
  const tmpl = TEMPLATE_CACHE[runeId];
  if (!tmpl || !Array.isArray(rawPoints) || rawPoints.length < 2) return 0;

  const pts = rawPoints.map(toPointObj);
  const fwdNorm = normalizePoints(resamplePath(pts, RESAMPLE_COUNT));
  const revNorm = fwdNorm.slice().reverse();
  const userClosed = isClosedPath(fwdNorm);

  let best = Math.max(
    scoreCandidate(fwdNorm, computeDirections(fwdNorm), userClosed, tmpl.pts, tmpl.dirs, tmpl.closed),
    scoreCandidate(revNorm, computeDirections(revNorm), userClosed, tmpl.pts, tmpl.dirs, tmpl.closed),
  );

  if (tmpl.closed) {
    const step = 4;
    for (let shift = step; shift < RESAMPLE_COUNT - 1; shift += step) {
      const shiftedFwd = shiftClosedLoop(fwdNorm, shift);
      const shiftedRev = shiftClosedLoop(revNorm, shift);
      best = Math.max(
        best,
        scoreCandidate(shiftedFwd, computeDirections(shiftedFwd), userClosed, tmpl.pts, tmpl.dirs, tmpl.closed),
        scoreCandidate(shiftedRev, computeDirections(shiftedRev), userClosed, tmpl.pts, tmpl.dirs, tmpl.closed),
      );
    }
  }

  return Number(best.toFixed(4));
}

export function recognizeStroke(rawPoints, candidateRuneIds = null) {
  if (!Array.isArray(rawPoints) || rawPoints.length < 4) {
    return { matched: false, runeId: null, score: 0, secondScore: 0, reason: 'too_short', candidates: [] };
  }

  const pts = rawPoints.map(toPointObj);
  const pathLen = computePathLength(pts);
  const b = getBounds(pts);
  if (pathLen < 34 || Math.max(b.width, b.height) < 26) {
    return { matched: false, runeId: null, score: 0, secondScore: 0, reason: 'too_short', candidates: [] };
  }

  const ids = Array.isArray(candidateRuneIds) && candidateRuneIds.length > 0
    ? candidateRuneIds.filter((id) => Boolean(TEMPLATE_CACHE[id]))
    : RUNES.map((r) => r.id);

  const candidates = ids
    .map((id) => ({ runeId: id, score: scoreStrokeAgainstRune(pts, id) }))
    .sort((a, bItem) => bItem.score - a.score);

  if (candidates.length === 0) {
    return { matched: false, runeId: null, score: 0, secondScore: 0, reason: 'no_candidates', candidates: [] };
  }

  const best = candidates[0];
  const secondScore = candidates.length > 1 ? candidates[1].score : 0;
  const marginOk = candidates.length === 1 || best.score - secondScore >= 0.04 || best.score >= 0.72;
  const matched = best.score >= 0.58 && marginOk;

  let reason = 'ok';
  if (best.score < 0.58) {
    reason = 'low_confidence';
  } else if (!marginOk) {
    reason = 'ambiguous';
  }

  return {
    matched,
    runeId: matched ? best.runeId : null,
    score: best.score,
    secondScore,
    reason,
    candidates,
  };
}

// --- On-Rails Guidance Tracker ---

export function getRailCheckpoints(runeId) {
  const rune = RUNE_BY_ID[runeId];
  if (!rune) return [];
  if (rune.closed) {
    const out = [];
    for (let i = 0; i < 8; i += 1) {
      const idx = Math.round((i / 8) * (rune.waypoints.length - 1));
      const p = toPointObj(rune.waypoints[idx]);
      out.push({ x: p.x, y: p.y, progress: i / 8, label: String(i + 1) });
    }
    out.push({
      x: rune.waypoints[0][0],
      y: rune.waypoints[0][1],
      progress: 1,
      label: '★',
    });
    return out;
  }

  const raw = rune.waypoints.map(toPointObj);
  const totalLen = Math.max(1e-6, computePathLength(raw));
  const out = [];
  let accum = 0;
  for (let i = 0; i < raw.length; i += 1) {
    if (i > 0) accum += pointDist(raw[i - 1], raw[i]);
    out.push({
      x: raw[i].x,
      y: raw[i].y,
      progress: Number((accum / totalLen).toFixed(4)),
      label: i === raw.length - 1 ? '★' : String(i + 1),
    });
  }
  return out;
}

export function getRailSamples(runeId, count = 48) {
  const rune = RUNE_BY_ID[runeId];
  if (!rune) return [];
  return resamplePath(rune.waypoints, count);
}

export function createRailTracker(runeId) {
  const samples = getRailSamples(runeId, 48);
  const checkpoints = getRailCheckpoints(runeId);
  return {
    runeId,
    samples,
    checkpoints,
    started: false,
    progress: 0,
    activeCheckpoint: 0,
    litCheckpoints: [],
    completed: false,
    offRail: false,
    snappedPath: [],
  };
}

export function startRailTracker(tracker, normPt) {
  if (!tracker || tracker.checkpoints.length === 0) {
    return { tracker, accepted: false, newlyLit: [] };
  }
  const pt = toPointObj(normPt);
  const start = tracker.checkpoints[0];
  if (pointDist(pt, start) > 0.22) {
    return { tracker, accepted: false, newlyLit: [] };
  }
  const next = {
    ...tracker,
    started: true,
    progress: 0,
    activeCheckpoint: tracker.checkpoints.length > 1 ? 1 : 0,
    litCheckpoints: [0],
    completed: false,
    offRail: false,
    snappedPath: [{ x: start.x, y: start.y }],
  };
  return { tracker: next, accepted: true, newlyLit: [0] };
}

export function advanceRailTracker(tracker, normPt) {
  if (!tracker || !tracker.started || tracker.completed) {
    return { tracker, newlyLit: [], completed: Boolean(tracker && tracker.completed) };
  }

  const pt = toPointObj(normPt);
  const samples = tracker.samples;
  const maxIdx = samples.length - 1;
  const minProg = tracker.progress;
  const maxProg = Math.min(1, minProg + 0.34);

  let bestIdx = Math.floor(minProg * maxIdx);
  let bestDist = Infinity;
  const startIdx = Math.max(0, Math.floor(minProg * maxIdx));
  const endIdx = Math.min(maxIdx, Math.ceil(maxProg * maxIdx));

  for (let i = startIdx; i <= endIdx; i += 1) {
    const d = pointDist(pt, samples[i]);
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }

  if (bestDist > 0.17) {
    return {
      tracker: { ...tracker, offRail: true },
      newlyLit: [],
      completed: false,
    };
  }

  const newProg = Math.max(minProg, bestIdx / maxIdx);
  const lit = tracker.litCheckpoints.slice();
  const newlyLit = [];
  for (let i = 0; i < tracker.checkpoints.length; i += 1) {
    const cp = tracker.checkpoints[i];
    if (!lit.includes(i) && (newProg >= cp.progress - 0.04 || pointDist(pt, cp) <= 0.13 && i === tracker.activeCheckpoint)) {
      lit.push(i);
      newlyLit.push(i);
    }
  }

  const nextActive = Math.min(
    tracker.checkpoints.length - 1,
    lit.length > 0 ? Math.max(...lit) + 1 : 0,
  );

  const snappedPath = tracker.snappedPath.slice();
  const prevIdx = Math.max(0, Math.floor(minProg * maxIdx));
  for (let i = prevIdx + 1; i <= bestIdx; i += 1) {
    snappedPath.push({ x: samples[i].x, y: samples[i].y });
  }

  const completed = newProg >= 0.96 && lit.length >= tracker.checkpoints.length;
  if (completed && snappedPath.length > 0) {
    const lastSample = samples[maxIdx];
    const tail = snappedPath[snappedPath.length - 1];
    if (pointDist(tail, lastSample) > 1e-4) {
      snappedPath.push({ x: lastSample.x, y: lastSample.y });
    }
  }

  return {
    tracker: {
      ...tracker,
      progress: completed ? 1 : Number(newProg.toFixed(4)),
      activeCheckpoint: completed ? tracker.checkpoints.length - 1 : Math.min(nextActive, tracker.checkpoints.length - 1),
      litCheckpoints: lit,
      completed,
      offRail: false,
      snappedPath,
    },
    newlyLit,
    completed,
  };
}
