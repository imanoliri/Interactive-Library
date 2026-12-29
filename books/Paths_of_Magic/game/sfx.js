// Synthesized Web Audio SFX controller (zero external audio files, WebView-safe).

const RUNE_FREQS = {
  water: [330, 440],
  fire: [392, 587],
  trees: [294, 440],
  earth: [196, 262],
  wind: [494, 659],
  lightning: [523, 784],
  sun: [440, 659],
};

const PENTATONIC = [392, 440, 494, 587, 659, 784, 880, 988, 1175];

export function createSfxController(initialEnabled = true) {
  let enabled = Boolean(initialEnabled);
  let ctx = null;

  function ensureCtx() {
    if (!enabled) return null;
    if (ctx) {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        try {
          ctx.resume();
        } catch (_err) {
          // Ignore autoplay resume errors
        }
      }
      return ctx;
    }
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      ctx = new AudioCtor();
      return ctx;
    } catch (_err) {
      return null;
    }
  }

  function tone(freq, startOffset, duration, type = 'sine', peak = 0.08, endFreq = null) {
    const audio = ensureCtx();
    if (!audio) return;
    try {
      const now = audio.currentTime + startOffset;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_err) {
      // Never let audio errors interrupt gameplay
    }
  }

  return {
    isEnabled() {
      return enabled;
    },
    setEnabled(next) {
      enabled = Boolean(next);
      if (enabled) ensureCtx();
    },
    playCheckpoint(stepIdx = 0) {
      const f = PENTATONIC[Math.min(PENTATONIC.length - 1, Math.max(0, stepIdx))];
      tone(f, 0, 0.14, 'triangle', 0.08);
    },
    playRuneLearned() {
      tone(440, 0, 0.18, 'sine', 0.09);
      tone(554.37, 0.09, 0.22, 'sine', 0.09);
      tone(659.25, 0.18, 0.34, 'triangle', 0.11);
    },
    playCastSuccess(runeId) {
      const pair = RUNE_FREQS[runeId] || [440, 660];
      tone(pair[0], 0, 0.18, 'triangle', 0.1, pair[0] * 1.15);
      tone(pair[1], 0.06, 0.24, 'sine', 0.09, pair[1] * 1.05);
    },
    playCastWrong() {
      tone(220, 0, 0.16, 'sawtooth', 0.055, 130);
    },
    playDamage() {
      tone(160, 0, 0.22, 'square', 0.06, 82);
      tone(110, 0.1, 0.26, 'sawtooth', 0.05, 65);
    },
    playVictory() {
      tone(392, 0, 0.16, 'triangle', 0.09);
      tone(493.88, 0.11, 0.16, 'triangle', 0.09);
      tone(587.33, 0.22, 0.18, 'triangle', 0.09);
      tone(783.99, 0.34, 0.48, 'sine', 0.11);
    },
    playDefeat() {
      tone(329.63, 0, 0.24, 'sine', 0.07);
      tone(261.63, 0.18, 0.24, 'sine', 0.07);
      tone(196, 0.36, 0.38, 'triangle', 0.07, 164);
    },
  };
}
