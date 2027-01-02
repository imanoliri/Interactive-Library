// Atmospheric Canvas & Tactile FX layer for Settlers of Planet XXXXX: Colony Command.
// Strictly Issue-#55-safe (stage-scoped canvas & DOM bursts, zero fixed overlays,
// zero rounded-rect helper calls, respects prefers-reduced-motion, pauses when hidden).

const HARVESTER_ORIGIN = { xPct: 50, yPct: 6 };
const CALDERA_STRIKE = { xPct: 50, yPct: 28 };
const DOME_CENTER = { xPct: 50, yPct: 54 };
const SORTIE_ORIGIN = { xPct: 79, yPct: 79 };

const fx = {
  canvas: null,
  ctx: null,
  stage: null,
  rafId: 0,
  lastState: null,
  width: 0,
  height: 0,
  lastTime: 0,
  motes: [],
  drones: [],
  pulses: [],
  lanceBeam: 0,
  prefersReduced: false,
};

function initMotes(count = 30) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    out.push({
      x: Math.random(),
      y: Math.random(),
      vx: 0.006 + Math.random() * 0.015,
      vy: (Math.random() - 0.5) * 0.007,
      r: 0.9 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2,
      kind: i % 4 === 0 ? 'spark' : 'dust',
    });
  }
  return out;
}

function initDrones(count = 14) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    out.push({
      angle: (i / count) * Math.PI * 2,
      orbitR: 0.07 + (i % 3) * 0.055,
      speed: 0.45 + (i % 4) * 0.16,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return out;
}

function sizeCanvas() {
  const { canvas, stage } = fx;
  if (!canvas || !stage) return;
  const rect = stage.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  if (w !== fx.width || h !== fx.height) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    fx.width = w;
    fx.height = h;
    if (fx.ctx) fx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
}

function drawFrame(now) {
  const { canvas, ctx, stage, lastState } = fx;
  if (!canvas || !ctx || !stage || !document.body.contains(canvas)) {
    fx.rafId = 0;
    return;
  }
  if (canvas.closest('[hidden]')) {
    fx.rafId = window.requestAnimationFrame(drawFrame);
    return;
  }

  sizeCanvas();
  const w = fx.width;
  const h = fx.height;
  if (w <= 2 || h <= 2) {
    fx.rafId = window.requestAnimationFrame(drawFrame);
    return;
  }

  const dt = fx.lastTime ? Math.min(0.05, (now - fx.lastTime) / 1000) : 0.016;
  fx.lastTime = now;
  const t = now * 0.001;
  ctx.clearRect(0, 0, w, h);

  const state = lastState;
  const siphonPct = state ? Math.max(0, Math.min(100, state.siphon || 0)) : 12;
  const isVictory = Boolean(state && state.status === 'victory');
  const isDefeat = Boolean(state && state.status === 'defeat');
  const shieldOn = Boolean(state && state.techs && state.techs.sky_shield);
  const collarOn = Boolean(state && state.techs && state.techs.mantle_collar);
  const relayOn = Boolean(state && state.relayActive);
  const relayEta = Boolean(state && state.relaySignalEta > 0);
  const lanceReady = Boolean(state && state.techs && state.techs.rail_lance && state.power >= 25);

  const hx = w * (HARVESTER_ORIGIN.xPct / 100);
  const hy = h * (HARVESTER_ORIGIN.yPct / 100);
  const sx = w * (CALDERA_STRIKE.xPct / 100);
  const sy = h * (CALDERA_STRIKE.yPct / 100);
  const dx = w * (DOME_CENTER.xPct / 100);
  const dy = h * (DOME_CENTER.yPct / 100);

  // 1. Subtle ambient heat/twilight wash
  if (isVictory) {
    const g = ctx.createRadialGradient(dx, dy * 0.65, w * 0.03, dx, dy * 0.85, w * 0.68);
    g.addColorStop(0, 'rgba(56, 224, 208, 0.22)');
    g.addColorStop(0.5, 'rgba(251, 191, 36, 0.12)');
    g.addColorStop(1, 'rgba(10, 16, 29, 0.05)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (isDefeat || siphonPct >= 75) {
    const g = ctx.createRadialGradient(sx, sy, w * 0.02, dx, dy, w * 0.68);
    g.addColorStop(0, 'rgba(244, 63, 94, 0.24)');
    g.addColorStop(1, 'rgba(15, 10, 18, 0.18)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // 2. 0.47 Hz Mantle Resonator harmonic ripples
  if (collarOn) {
    ctx.save();
    for (let i = 0; i < 3; i += 1) {
      const phase = ((t * 0.47 + i / 3) % 1);
      const rx = w * (0.1 + phase * 0.26);
      const ry = h * (0.07 + phase * 0.18);
      ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - phase) * 0.45})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(dx, dy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Harvester orbital siphon beam
  if (!isVictory) {
    const pulseW = Math.sin(t * 5.2) * 1.6;
    const beamW = Math.max(3, 3.5 + siphonPct * 0.12) + pulseW;
    ctx.save();
    const glowGrad = ctx.createLinearGradient(hx, hy, sx, sy);
    glowGrad.addColorStop(0, 'rgba(251, 113, 133, 0.85)');
    glowGrad.addColorStop(0.65, 'rgba(239, 68, 68, 0.62)');
    glowGrad.addColorStop(1, 'rgba(249, 115, 22, 0.92)');
    ctx.strokeStyle = glowGrad;
    ctx.lineWidth = beamW * 2.2;
    ctx.globalAlpha = 0.26;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    ctx.globalAlpha = 0.88;
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = Math.max(2, beamW * 0.42);
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    // Caldera impact flare
    const flareR = 12 + (siphonPct / 100) * 18 + Math.sin(t * 7.5) * 2.5;
    const fg = ctx.createRadialGradient(sx, sy, 1, sx, sy, flareR);
    fg.addColorStop(0, '#fef08a');
    fg.addColorStop(0.4, 'rgba(249, 115, 22, 0.72)');
    fg.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(sx, sy, flareR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Celebratory prime-ratio orbital rings on victory
    ctx.save();
    [2, 3, 5, 7].forEach((prime, idx) => {
      const rx = w * (0.1 + idx * 0.055 + Math.sin(t + prime) * 0.006);
      const ry = rx * 0.28;
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(56, 224, 208, 0.55)' : 'rgba(253, 224, 71, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(dx, h * 0.16, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();
  }

  // 4. MHD Plasma Sky-Shield canopy arc
  if (shieldOn) {
    ctx.save();
    const shieldPulse = 0.7 + 0.3 * Math.sin(t * 2.4);
    const rx = w * 0.21;
    const ry = h * 0.18;
    const sg = ctx.createRadialGradient(dx, dy - ry * 0.1, rx * 0.18, dx, dy, rx * 1.15);
    sg.addColorStop(0, `rgba(56, 224, 208, ${0.06 * shieldPulse})`);
    sg.addColorStop(0.75, `rgba(34, 211, 238, ${0.22 * shieldPulse})`);
    sg.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(dx, dy + h * 0.03, rx, ry, 0, Math.PI, 0, false);
    ctx.fill();

    ctx.strokeStyle = `rgba(103, 232, 249, ${0.72 * shieldPulse})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(dx, dy + h * 0.03, rx, ry, 0, Math.PI, 0, false);
    ctx.stroke();
    ctx.restore();
  }

  // 5. Swarm-Relay drones arcing overhead
  if (relayOn || relayEta) {
    ctx.save();
    fx.drones.forEach((d, idx) => {
      const ang = d.angle + t * d.speed * (relayOn ? 1.1 : 0.7);
      const px = dx + Math.cos(ang) * w * (d.orbitR + 0.14);
      const py = h * 0.17 + Math.sin(ang) * h * 0.055;
      const alpha = relayOn ? 0.9 : 0.55 + 0.3 * Math.sin(t * 3 + d.phase);
      ctx.fillStyle = idx % 5 === 0 ? `rgba(253, 224, 71, ${alpha})` : `rgba(125, 211, 252, ${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, relayOn ? 2.4 : 1.9, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  // 6. Ready rail-lance target line preview
  if (lanceReady && !isVictory) {
    ctx.save();
    const ox = w * (SORTIE_ORIGIN.xPct / 100);
    const oy = h * (SORTIE_ORIGIN.yPct / 100);
    ctx.setLineDash([6, 7]);
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(sx, sy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 7. Firing 38° Tectonic Rail-Lance beam flash
  if (fx.lanceBeam > 0) {
    fx.lanceBeam = Math.max(0, fx.lanceBeam - dt * 1.1);
    const a = fx.lanceBeam;
    const ox = w * (SORTIE_ORIGIN.xPct / 100);
    const oy = h * (SORTIE_ORIGIN.yPct / 100);
    ctx.save();
    ctx.strokeStyle = `rgba(56, 224, 208, ${a * 0.7})`;
    ctx.lineWidth = 22 * a + 4;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${a})`;
    ctx.lineWidth = 6 * a + 2;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(hx, hy);
    ctx.stroke();
    ctx.restore();
  }

  // 8. Action shockwave pulses
  if (fx.pulses.length > 0) {
    const alive = [];
    for (const p of fx.pulses) {
      p.progress += dt * 1.9;
      if (p.progress >= 1) continue;
      const px = w * (p.xPct / 100);
      const py = h * (p.yPct / 100);
      const rad = 14 + p.progress * Math.min(w, h) * 0.14;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p.progress);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 4 * (1 - p.progress) + 1;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      alive.push(p);
    }
    fx.pulses = alive;
  }

  // 9. Atmospheric volcanic dust motes & sparks
  if (!fx.prefersReduced) {
    ctx.save();
    for (const m of fx.motes) {
      m.x = (m.x + m.vx * dt) % 1;
      m.y = (m.y + m.vy * dt + 1) % 1;
      const twinkle = 0.45 + 0.55 * Math.sin(t * 2.2 + m.phase);
      const px = m.x * w;
      const py = m.y * h;
      ctx.fillStyle = m.kind === 'spark'
        ? `rgba(253, 186, 116, ${0.42 * twinkle})`
        : `rgba(186, 230, 253, ${0.18 * twinkle})`;
      ctx.beginPath();
      ctx.arc(px, py, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  fx.rafId = window.requestAnimationFrame(drawFrame);
}

export function mountColonyFx(stage, state) {
  if (!stage) return;
  const canvas = stage.querySelector('.cc-fx-canvas');
  if (!canvas) return;
  fx.stage = stage;
  fx.canvas = canvas;
  fx.ctx = canvas.getContext('2d');
  fx.lastState = state;
  fx.prefersReduced = Boolean(
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  if (fx.motes.length === 0) fx.motes = initMotes(30);
  if (fx.drones.length === 0) fx.drones = initDrones(14);
  if (!fx.rafId && fx.ctx) {
    fx.lastTime = 0;
    fx.rafId = window.requestAnimationFrame(drawFrame);
  }
}

export function updateColonyFx(state) {
  fx.lastState = state;
}

export function triggerColonyPulse(xPct, yPct, color = '#38e0d0') {
  fx.pulses.push({ xPct, yPct, color, progress: 0 });
  if (fx.pulses.length > 12) fx.pulses = fx.pulses.slice(-12);
}

export function triggerRailLanceBeam() {
  fx.lanceBeam = 1.0;
  triggerColonyPulse(HARVESTER_ORIGIN.xPct, HARVESTER_ORIGIN.yPct, '#fde047');
  triggerColonyPulse(SORTIE_ORIGIN.xPct, SORTIE_ORIGIN.yPct, '#38e0d0');
}

export function triggerColonyBurst(xPct, yPct, label, tone = 'info') {
  if (!fx.stage) return;
  const host = fx.stage.querySelector('.cc-fx-bursts');
  if (!host) return;
  const el = document.createElement('span');
  el.className = `cc-burst is-${tone}`;
  el.style.left = `${xPct}%`;
  el.style.top = `${yPct}%`;
  el.textContent = label;
  host.appendChild(el);
  window.setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, 1150);
}
