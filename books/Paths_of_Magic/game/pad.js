// Canvas 2D rune-casting pad with on-rails guidance, glowing trails, and sparks.
// WebView-safe: zero ctx.roundRect calls, guarded pointer capture, explicit dimensions.

import { RUNE_BY_ID } from './runes_data.js';
import {
  advanceRailTracker,
  createRailTracker,
  getRailSamples,
  startRailTracker,
} from './recognizer.js';

function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function renderMiniRune(canvas, runeId, locked = false) {
  if (!canvas) return;
  const rune = RUNE_BY_ID[runeId];
  if (!rune) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const size = Number(canvas.getAttribute('width')) || 64;
  ctx.clearRect(0, 0, size, size);

  drawRoundRect(ctx, 1, 1, size - 2, size - 2, 10);
  ctx.fillStyle = locked ? 'rgba(12, 18, 34, 0.7)' : 'rgba(13, 22, 44, 0.92)';
  ctx.fill();
  ctx.strokeStyle = locked ? 'rgba(71, 85, 105, 0.45)' : 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();

  const pad = size * 0.16;
  const span = size - pad * 2;
  const pts = rune.waypoints.map(([x, y]) => ({ x: pad + x * span, y: pad + y * span }));
  if (pts.length < 2) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i += 1) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.strokeStyle = locked ? 'rgba(148, 163, 184, 0.22)' : rune.glow;
  ctx.lineWidth = locked ? 3 : 6;
  ctx.stroke();

  ctx.strokeStyle = locked ? 'rgba(148, 163, 184, 0.4)' : rune.color;
  ctx.lineWidth = locked ? 1.8 : 2.6;
  ctx.stroke();

  if (!locked) {
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
  ctx.restore();
}

export function createRunePad(canvas, callbacks = {}) {
  const ctx = canvas.getContext('2d');
  let mode = 'free'; // 'on_rails' | 'free' | 'disabled'
  let railRuneId = null;
  let watermarkRuneId = null;
  let railTracker = null;
  let activePointerId = null;
  let rawStroke = [];
  let pointerNorm = null;
  let trailGlowColor = '#7dd3fc';
  let trailCoreColor = '#f8fafc';
  let sparks = [];
  let pulse = null; // { color, progress, label }
  let fadeStroke = null; // { pts, color, glow, alpha }
  let rafId = null;
  let lastFrameTs = 0;
  let cssW = 300;
  let cssH = 300;
  let geom = { ox: 0, oy: 0, span: 240 };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(240, Math.round(rect.width || 300));
    cssH = Math.max(240, Math.round(rect.height || 300));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const minSide = Math.min(cssW, cssH);
    const pad = minSide * 0.11;
    const span = minSide - pad * 2;
    geom = {
      ox: (cssW - span) / 2,
      oy: (cssH - span) / 2,
      span,
    };
  }

  function normToPx(pt) {
    return {
      x: geom.ox + pt.x * geom.span,
      y: geom.oy + pt.y * geom.span,
    };
  }

  function pxToNorm(px, py) {
    return {
      x: (px - geom.ox) / Math.max(1, geom.span),
      y: (py - geom.oy) / Math.max(1, geom.span),
    };
  }

  function getEventPoint(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top,
    };
  }

  function emitSparks(px, py, color, count = 4) {
    for (let i = 0; i < count; i += 1) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 18 + Math.random() * 58;
      sparks.push({
        x: px,
        y: py,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        size: 1.8 + Math.random() * 2.6,
        color,
      });
    }
    if (sparks.length > 90) {
      sparks = sparks.slice(sparks.length - 90);
    }
  }

  function setMode(nextMode, options = {}) {
    mode = nextMode;
    railRuneId = options.railRuneId || null;
    watermarkRuneId = options.watermarkRuneId || null;
    rawStroke = [];
    activePointerId = null;
    pointerNorm = null;
    if (mode === 'on_rails' && railRuneId) {
      const rune = RUNE_BY_ID[railRuneId];
      railTracker = createRailTracker(railRuneId);
      trailGlowColor = rune ? rune.glow : 'rgba(56, 189, 248, 0.55)';
      trailCoreColor = rune ? rune.color : '#38bdf8';
    } else {
      railTracker = null;
      trailGlowColor = 'rgba(125, 211, 252, 0.55)';
      trailCoreColor = '#e0f2fe';
    }
  }

  function triggerPulse(color = '#34d399', label = '') {
    pulse = { color, progress: 0, label };
  }

  function drawArcaneBackground(nowSec) {
    const cx = cssW / 2;
    const cy = cssH / 2;
    const radius = Math.min(cssW, cssH) * 0.44;

    const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.25);
    grad.addColorStop(0, '#132140');
    grad.addColorStop(0.65, '#0c152b');
    grad.addColorStop(1, '#080e1d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle concentric arcane circles
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([4, 8]);
    ctx.strokeStyle = 'rgba(224, 159, 62, 0.14)';
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.72, nowSec * 0.08, nowSec * 0.08 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Faint anchor grid dots
    ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
    for (let gx = 0; gx <= 4; gx += 1) {
      for (let gy = 0; gy <= 4; gy += 1) {
        const p = normToPx({ x: gx / 4, y: gy / 4 });
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawChevrons(samples, color) {
    const step = 10;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 5; i < samples.length - 5; i += step) {
      const a = normToPx(samples[i - 1]);
      const b = normToPx(samples[i + 1]);
      const mid = normToPx(samples[i]);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const sz = 6;
      ctx.beginPath();
      ctx.moveTo(mid.x - Math.cos(ang - 0.55) * sz, mid.y - Math.sin(ang - 0.55) * sz);
      ctx.lineTo(mid.x, mid.y);
      ctx.lineTo(mid.x - Math.cos(ang + 0.55) * sz, mid.y - Math.sin(ang + 0.55) * sz);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawOnRailsLayer(nowSec) {
    if (!railTracker || !railRuneId) return;
    const rune = RUNE_BY_ID[railRuneId];
    if (!rune) return;
    const samples = railTracker.samples;
    if (samples.length < 2) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer rail corridor ribbon
    ctx.beginPath();
    samples.forEach((pt, idx) => {
      const p = normToPx(pt);
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 34;
    ctx.stroke();

    ctx.strokeStyle = rune.glow.replace('0.55', '0.22');
    ctx.lineWidth = 22;
    ctx.stroke();

    // Dashed centerline guide
    ctx.setLineDash([7, 8]);
    ctx.strokeStyle = rune.color;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.setLineDash([]);

    // Directional chevrons
    drawChevrons(samples, 'rgba(248, 250, 252, 0.72)');

    // Animated guide comet before or during start
    if (!railTracker.started || railTracker.offRail) {
      const t = (nowSec * 0.42) % 1;
      const cometIdx = Math.min(samples.length - 1, Math.floor(t * (samples.length - 1)));
      const cp = normToPx(samples[cometIdx]);
      const cometGrad = ctx.createRadialGradient(cp.x, cp.y, 1, cp.x, cp.y, 16);
      cometGrad.addColorStop(0, '#ffffff');
      cometGrad.addColorStop(0.4, rune.color);
      cometGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cometGrad;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // Snapped progress trail
    if (railTracker.snappedPath.length >= 2) {
      ctx.beginPath();
      railTracker.snappedPath.forEach((pt, idx) => {
        const p = normToPx(pt);
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = rune.glow;
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4.2;
      ctx.stroke();
    }

    // If finger drifts off rail, draw gentle tether back to active checkpoint
    if (railTracker.started && railTracker.offRail && pointerNorm) {
      const targetCp = railTracker.checkpoints[railTracker.activeCheckpoint] || railTracker.checkpoints[0];
      const a = normToPx(pointerNorm);
      const b = normToPx(targetCp);
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Checkpoints
    const pulseWave = 0.5 + 0.5 * Math.sin(nowSec * 5.2);
    railTracker.checkpoints.forEach((cp, idx) => {
      const p = normToPx(cp);
      const isLit = railTracker.litCheckpoints.includes(idx);
      const isActive = !railTracker.completed && idx === railTracker.activeCheckpoint;

      if (isActive) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 14 + pulseWave * 9, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, isLit ? 10 : isActive ? 11 : 8, 0, Math.PI * 2);
      ctx.fillStyle = isLit ? '#34d399' : isActive ? rune.color : '#1e293b';
      ctx.fill();
      ctx.strokeStyle = isLit ? '#ecfdf5' : '#f8fafc';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = 'bold 10px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isLit ? '#022c22' : '#f8fafc';
      ctx.fillText(isLit ? '✓' : cp.label, p.x, p.y + 0.5);

      if (idx === 0 && !railTracker.started) {
        const bw = 48;
        const bh = 18;
        const bx = p.x - bw / 2;
        const by = p.y - 32;
        drawRoundRect(ctx, bx, by, bw, bh, 9);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.font = 'bold 9px system-ui, -apple-system, sans-serif';
        ctx.fillStyle = '#fde047';
        ctx.fillText('START', p.x, by + bh / 2 + 0.5);
      }
    });

    ctx.restore();
  }

  function drawWatermarkLayer() {
    if (!watermarkRuneId || mode === 'on_rails') return;
    const rune = RUNE_BY_ID[watermarkRuneId];
    if (!rune) return;
    const samples = getRailSamples(watermarkRuneId, 32);
    if (samples.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([5, 7]);
    ctx.beginPath();
    samples.forEach((pt, idx) => {
      const p = normToPx(pt);
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawStroke(pts, glowColor, coreColor, alpha = 1) {
    if (!pts || pts.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i += 1) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 15;
    ctx.stroke();
    ctx.strokeStyle = coreColor;
    ctx.lineWidth = 4.6;
    ctx.stroke();
    ctx.restore();
  }

  function renderFrame(ts) {
    const nowSec = ts / 1000;
    const dt = lastFrameTs ? Math.min(0.05, (ts - lastFrameTs) / 1000) : 0.016;
    lastFrameTs = ts;

    drawArcaneBackground(nowSec);
    if (mode === 'on_rails') {
      drawOnRailsLayer(nowSec);
    } else {
      drawWatermarkLayer();
    }

    if (fadeStroke) {
      fadeStroke.alpha -= dt * 2.1;
      if (fadeStroke.alpha <= 0) {
        fadeStroke = null;
      } else {
        drawStroke(fadeStroke.pts, fadeStroke.glow, fadeStroke.core, fadeStroke.alpha);
      }
    }

    if (mode !== 'on_rails' && rawStroke.length >= 2) {
      drawStroke(rawStroke, trailGlowColor, trailCoreColor, 1);
    }

    // Update & draw sparks
    const nextSparks = [];
    for (const s of sparks) {
      s.life -= dt;
      if (s.life <= 0) continue;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.94;
      s.vy *= 0.94;
      const a = Math.max(0, s.life / s.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * a, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      nextSparks.push(s);
    }
    sparks = nextSparks;

    // Spell burst pulse
    if (pulse) {
      pulse.progress += dt * 2.2;
      if (pulse.progress >= 1) {
        pulse = null;
      } else {
        const cx = cssW / 2;
        const cy = cssH / 2;
        const rad = Math.min(cssW, cssH) * (0.15 + pulse.progress * 0.42);
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - pulse.progress);
        ctx.strokeStyle = pulse.color;
        ctx.lineWidth = 6 * (1 - pulse.progress) + 1;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    rafId = window.requestAnimationFrame(renderFrame);
  }

  function handlePointerDown(ev) {
    if (mode === 'disabled') return;
    if (activePointerId !== null && activePointerId !== ev.pointerId) return;
    ev.preventDefault();
    activePointerId = ev.pointerId;
    try {
      canvas.setPointerCapture(ev.pointerId);
    } catch (_err) {
      // Ignore capture errors in restricted webviews
    }

    const pt = getEventPoint(ev);
    const npt = pxToNorm(pt.x, pt.y);
    pointerNorm = npt;
    if (typeof callbacks.onInteract === 'function') {
      callbacks.onInteract();
    }

    if (mode === 'on_rails' && railTracker) {
      const res = startRailTracker(railTracker, npt);
      railTracker = res.tracker;
      if (res.accepted) {
        const rune = RUNE_BY_ID[railRuneId];
        emitSparks(pt.x, pt.y, rune ? rune.color : '#fde047', 6);
        if (typeof callbacks.onRailProgress === 'function') {
          callbacks.onRailProgress(railTracker, res.newlyLit);
        }
      } else if (typeof callbacks.onRailMissStart === 'function') {
        callbacks.onRailMissStart();
      }
      return;
    }

    rawStroke = [pt];
    emitSparks(pt.x, pt.y, trailCoreColor, 4);
  }

  function handlePointerMove(ev) {
    if (activePointerId !== ev.pointerId || mode === 'disabled') return;
    ev.preventDefault();
    const pt = getEventPoint(ev);
    const npt = pxToNorm(pt.x, pt.y);
    pointerNorm = npt;

    if (mode === 'on_rails' && railTracker) {
      if (!railTracker.started) {
        const startRes = startRailTracker(railTracker, npt);
        railTracker = startRes.tracker;
        if (startRes.accepted && typeof callbacks.onRailProgress === 'function') {
          callbacks.onRailProgress(railTracker, startRes.newlyLit);
        }
        return;
      }
      const stepRes = advanceRailTracker(railTracker, npt);
      railTracker = stepRes.tracker;
      if (!railTracker.offRail) {
        const rune = RUNE_BY_ID[railRuneId];
        emitSparks(pt.x, pt.y, rune ? rune.color : '#34d399', stepRes.newlyLit.length > 0 ? 10 : 2);
      }
      if (typeof callbacks.onRailProgress === 'function') {
        callbacks.onRailProgress(railTracker, stepRes.newlyLit);
      }
      if (stepRes.completed) {
        activePointerId = null;
        try {
          canvas.releasePointerCapture(ev.pointerId);
        } catch (_err) {
          // Ignore
        }
        const doneId = railRuneId;
        const rune = RUNE_BY_ID[doneId];
        triggerPulse(rune ? rune.color : '#34d399');
        if (typeof callbacks.onRailComplete === 'function') {
          callbacks.onRailComplete(doneId);
        }
      }
      return;
    }

    const last = rawStroke[rawStroke.length - 1];
    if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= 3) {
      rawStroke.push(pt);
      emitSparks(pt.x, pt.y, trailCoreColor, 1);
    }
  }

  function finishStroke(ev) {
    if (activePointerId !== ev.pointerId) return;
    ev.preventDefault();
    try {
      canvas.releasePointerCapture(ev.pointerId);
    } catch (_err) {
      // Ignore
    }
    activePointerId = null;
    pointerNorm = null;

    if (mode === 'on_rails') {
      if (railTracker && !railTracker.completed) {
        // Gentle reset of off-rail flag so user can tap START again or retry smoothly
        railTracker = createRailTracker(railRuneId);
        if (typeof callbacks.onRailReset === 'function') {
          callbacks.onRailReset(railTracker);
        }
      }
      return;
    }

    const finished = rawStroke.slice();
    rawStroke = [];
    if (finished.length >= 2) {
      fadeStroke = {
        pts: finished,
        glow: trailGlowColor,
        core: trailCoreColor,
        alpha: 0.9,
      };
    }
    if (typeof callbacks.onStrokeComplete === 'function') {
      callbacks.onStrokeComplete(finished);
    }
  }

  canvas.addEventListener('pointerdown', handlePointerDown);
  canvas.addEventListener('pointermove', handlePointerMove);
  canvas.addEventListener('pointerup', finishStroke);
  canvas.addEventListener('pointercancel', finishStroke);
  window.addEventListener('resize', resize);

  resize();
  rafId = window.requestAnimationFrame(renderFrame);

  return {
    setMode,
    triggerPulse,
    resize,
    getRailTracker() {
      return railTracker;
    },
    destroy() {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', finishStroke);
      canvas.removeEventListener('pointercancel', finishStroke);
    },
  };
}
