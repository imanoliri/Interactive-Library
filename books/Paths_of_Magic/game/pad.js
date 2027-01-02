// Canvas 2D rune-casting altar pad with Nano Banana carved obsidian altar backdrop,
// ambient elemental sanctuary motes, on-rails guidance, glowing trails, and shockwaves.
// WebView-safe: no native rounded-rect canvas calls, guarded pointer capture, explicit dimensions.

import { RUNE_BY_ID } from './runes_data.js';
import { getRunecasterAsset } from './runecaster_assets.js';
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

  const size = Number(canvas.getAttribute('width')) || 54;
  ctx.clearRect(0, 0, size, size);

  drawRoundRect(ctx, 1, 1, size - 2, size - 2, 10);
  ctx.fillStyle = locked ? 'rgba(13, 17, 29, 0.85)' : 'rgba(14, 21, 38, 0.96)';
  ctx.fill();
  ctx.strokeStyle = locked ? 'rgba(100, 116, 139, 0.42)' : 'rgba(217, 177, 95, 0.52)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Subtle carved ring
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.36, 0, Math.PI * 2);
  ctx.strokeStyle = locked ? 'rgba(148, 163, 184, 0.12)' : 'rgba(217, 177, 95, 0.18)';
  ctx.lineWidth = 1;
  ctx.stroke();

  const pad = size * 0.17;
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
  ctx.strokeStyle = locked ? 'rgba(148, 163, 184, 0.2)' : rune.glow;
  ctx.lineWidth = locked ? 3 : 6;
  ctx.stroke();

  ctx.strokeStyle = locked ? 'rgba(148, 163, 184, 0.4)' : rune.color;
  ctx.lineWidth = locked ? 1.8 : 2.6;
  ctx.stroke();

  if (!locked) {
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8eb';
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
  let auraColor = '#d9b15f';
  let sparks = [];
  let ambientMotes = [];
  let pulse = null;
  let missFlash = 0;
  let fadeStroke = null;
  let rafId = null;
  let lastFrameTs = 0;
  let cssW = 300;
  let cssH = 300;
  let geom = { ox: 0, oy: 0, span: 240 };

  // Preload Nano Banana obsidian altar backdrop
  let altarLoaded = false;
  const altarImg = new Image();
  altarImg.onload = () => { altarLoaded = true; };
  altarImg.src = getRunecasterAsset('altar');

  for (let i = 0; i < 18; i += 1) {
    ambientMotes.push({
      angle: (i / 18) * Math.PI * 2,
      radiusFrac: 0.37 + (i % 3) * 0.045,
      speed: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 4) * 0.04),
      size: 1.4 + (i % 3) * 0.65,
      phase: Math.random() * Math.PI * 2,
    });
  }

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
    // Exact geometry contract for recognizer & Playwright _drag_norm_path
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
      const spd = 22 + Math.random() * 68;
      sparks.push({
        x: px,
        y: py,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.35 + Math.random() * 0.38,
        maxLife: 0.73,
        size: 1.8 + Math.random() * 2.8,
        color,
      });
    }
    if (sparks.length > 100) {
      sparks = sparks.slice(sparks.length - 100);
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
      auraColor = rune ? rune.color : '#d9b15f';
    } else {
      railTracker = null;
      trailGlowColor = 'rgba(125, 211, 252, 0.6)';
      trailCoreColor = '#f8fafc';
    }
  }

  function setAuraColor(color) {
    if (color) auraColor = color;
  }

  function triggerPulse(color = '#34d399', label = '') {
    pulse = { color, progress: 0, label };
  }

  function triggerMissFlash() {
    missFlash = 1.0;
  }

  function drawArcaneBackground(nowSec) {
    const cx = cssW / 2;
    const cy = cssH / 2;
    const minSide = Math.min(cssW, cssH);
    const radius = minSide * 0.44;

    // Fallback obsidian gradient
    const baseGrad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, Math.max(cssW, cssH) * 0.78);
    baseGrad.addColorStop(0, '#131b2f');
    baseGrad.addColorStop(0.65, '#0b1122');
    baseGrad.addColorStop(1, '#070b16');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Draw Nano Banana illustrated obsidian altar backdrop (cover crop centered)
    if (altarLoaded && altarImg.naturalWidth > 0) {
      const side = Math.max(cssW, cssH);
      const sx = (cssW - side) / 2;
      const sy = (cssH - side) / 2;
      ctx.save();
      ctx.globalAlpha = 0.94;
      ctx.drawImage(altarImg, sx, sy, side, side);
      ctx.restore();
    }

    // Soft central twilight vignette so glowing rune strokes read effortlessly
    const vig = ctx.createRadialGradient(cx, cy, minSide * 0.08, cx, cy, minSide * 0.66);
    vig.addColorStop(0, 'rgba(6, 10, 22, 0.44)');
    vig.addColorStop(0.62, 'rgba(8, 12, 24, 0.24)');
    vig.addColorStop(1, 'rgba(5, 8, 16, 0.56)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, cssW, cssH);

    // Rotating subtle gilded sanctuary ring
    ctx.save();
    ctx.setLineDash([5, 10]);
    ctx.strokeStyle = 'rgba(217, 177, 95, 0.28)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.78, nowSec * 0.07, nowSec * 0.07 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Orbiting elemental motes
    for (const m of ambientMotes) {
      const a = m.angle + nowSec * m.speed;
      const mx = cx + Math.cos(a) * minSide * m.radiusFrac;
      const my = cy + Math.sin(a) * minSide * m.radiusFrac;
      const twinkle = 0.35 + 0.55 * Math.sin(nowSec * 2.5 + m.phase);
      ctx.save();
      ctx.globalAlpha = twinkle * 0.7;
      ctx.fillStyle = auraColor;
      ctx.beginPath();
      ctx.arc(mx, my, m.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Subtle miss crimson flash border
    if (missFlash > 0) {
      ctx.strokeStyle = `rgba(251, 113, 133, ${missFlash * 0.85})`;
      ctx.lineWidth = 10 * missFlash + 2;
      ctx.strokeRect(2, 2, cssW - 4, cssH - 4);
    }

    // Faint anchor dots inside casting zone
    ctx.fillStyle = 'rgba(246, 238, 220, 0.16)';
    for (let gx = 0; gx <= 4; gx += 1) {
      for (let gy = 0; gy <= 4; gy += 1) {
        const p = normToPx({ x: gx / 4, y: gy / 4 });
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.35, 0, Math.PI * 2);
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

    ctx.beginPath();
    samples.forEach((pt, idx) => {
      const p = normToPx(pt);
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = 'rgba(255, 248, 235, 0.1)';
    ctx.lineWidth = 34;
    ctx.stroke();

    ctx.strokeStyle = rune.glow.replace('0.55', '0.26');
    ctx.lineWidth = 22;
    ctx.stroke();

    ctx.setLineDash([7, 8]);
    ctx.strokeStyle = rune.color;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.setLineDash([]);

    drawChevrons(samples, 'rgba(255, 248, 235, 0.78)');

    if (!railTracker.started || railTracker.offRail) {
      const t = (nowSec * 0.42) % 1;
      const cometIdx = Math.min(samples.length - 1, Math.floor(t * (samples.length - 1)));
      const cp = normToPx(samples[cometIdx]);
      const cometGrad = ctx.createRadialGradient(cp.x, cp.y, 1, cp.x, cp.y, 17);
      cometGrad.addColorStop(0, '#ffffff');
      cometGrad.addColorStop(0.4, rune.color);
      cometGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cometGrad;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, 17, 0, Math.PI * 2);
      ctx.fill();
    }

    if (railTracker.snappedPath.length >= 2) {
      ctx.beginPath();
      railTracker.snappedPath.forEach((pt, idx) => {
        const p = normToPx(pt);
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = rune.glow;
      ctx.lineWidth = 15;
      ctx.stroke();
      ctx.strokeStyle = '#fffdf7';
      ctx.lineWidth = 4.4;
      ctx.stroke();
    }

    if (railTracker.started && railTracker.offRail && pointerNorm) {
      const targetCp = railTracker.checkpoints[railTracker.activeCheckpoint] || railTracker.checkpoints[0];
      const a = normToPx(pointerNorm);
      const b = normToPx(targetCp);
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.9)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const pulseWave = 0.5 + 0.5 * Math.sin(nowSec * 5.2);
    railTracker.checkpoints.forEach((cp, idx) => {
      const p = normToPx(cp);
      const isLit = railTracker.litCheckpoints.includes(idx);
      const isActive = !railTracker.completed && idx === railTracker.activeCheckpoint;

      if (isActive) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 14 + pulseWave * 9, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.9)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, isLit ? 10 : isActive ? 11 : 8, 0, Math.PI * 2);
      ctx.fillStyle = isLit ? '#34d399' : isActive ? rune.color : '#1b2439';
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
        ctx.fillStyle = '#0f1629';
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
    ctx.strokeStyle = 'rgba(246, 238, 220, 0.34)';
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
    ctx.lineWidth = 16;
    ctx.stroke();
    ctx.strokeStyle = coreColor;
    ctx.lineWidth = 4.8;
    ctx.stroke();
    ctx.restore();
  }

  function renderFrame(ts) {
    if (canvas.closest('[hidden]')) {
      rafId = window.requestAnimationFrame(renderFrame);
      return;
    }
    resize();
    const nowSec = ts / 1000;
    const dt = lastFrameTs ? Math.min(0.05, (ts - lastFrameTs) / 1000) : 0.016;
    lastFrameTs = ts;

    if (missFlash > 0) missFlash = Math.max(0, missFlash - dt * 2.8);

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

    // Dual-ring arcane shockwave pulse
    if (pulse) {
      pulse.progress += dt * 2.0;
      if (pulse.progress >= 1) {
        pulse = null;
      } else {
        const cx = cssW / 2;
        const cy = cssH / 2;
        const rad = Math.min(cssW, cssH) * (0.14 + pulse.progress * 0.44);
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - pulse.progress);
        ctx.strokeStyle = pulse.color;
        ctx.lineWidth = 6 * (1 - pulse.progress) + 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = Math.max(0, (1 - pulse.progress) * 0.6);
        ctx.strokeStyle = '#fff8eb';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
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
    setAuraColor,
    triggerPulse,
    triggerMissFlash,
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
