// audio-synth.js — tiny synthesized sounds, no audio files, no network.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export function playFind(streak) {
  const base = 620 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.26, 'triangle', 0.10);
}

export function playMiss() {
  tone(180, 0, 0.20, 'square', 0.07);
  tone(140, 0.09, 0.24, 'square', 0.06);
}

export function playHint() {
  tone(880, 0, 0.14, 'triangle', 0.12);
  tone(1174, 0.10, 0.20, 'triangle', 0.12);
}

export function playTick() { tone(1046, 0, 0.06, 'sine', 0.05); }

export function playBlink() { tone(740, 0, 0.07, 'triangle', 0.06); }

export function playWorldClear() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.16));
}

export function playGameOver() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.34, 'sine', 0.14));
}
