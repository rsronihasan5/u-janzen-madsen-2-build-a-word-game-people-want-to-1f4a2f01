// audio.js — tiny WebAudio bleeps, no audio files.
// One job: make every sound the game plays, and the mute toggle.

let ctx = null;
let on = true;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, durMs, type = 'sine', vol = 0.12, whenMs = 0) {
  if (!on) return;
  const ac = ensureCtx();
  if (!ac) return;
  const t0 = ac.currentTime + whenMs / 1000;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + durMs / 1000);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + durMs / 1000 + 0.02);
}

export const sfx = {
  setOn(value) { on = value; },
  isOn() { return on; },
  pick() { tone(520, 70, 'triangle', 0.10); },
  unpick() { tone(340, 60, 'triangle', 0.08); },
  submit() { tone(523, 110, 'sine', 0.12); tone(659, 110, 'sine', 0.12, 90); tone(784, 160, 'sine', 0.12, 180); },
  error() { tone(180, 180, 'sawtooth', 0.08); tone(140, 220, 'sawtooth', 0.07, 90); },
  coin() { tone(988, 90, 'sine', 0.10); tone(1319, 140, 'sine', 0.10, 80); },
  lexSteal() { tone(220, 160, 'square', 0.06); tone(165, 200, 'square', 0.06, 110); },
  denied() { tone(784, 90, 'triangle', 0.11); tone(1047, 130, 'triangle', 0.11, 80); },
  hint() { tone(660, 80, 'sine', 0.09); tone(880, 120, 'sine', 0.09, 70); },
  roundEnd() { tone(392, 140, 'sine', 0.11); tone(523, 140, 'sine', 0.11, 130); tone(659, 220, 'sine', 0.11, 260); },
  click() { tone(440, 50, 'triangle', 0.07); },
};
