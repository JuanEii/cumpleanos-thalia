// Efectos de sonido con Web Audio API para los juegos.

let ctx = null;
function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, { type = 'sine', dur = 0.18, gain = 0.18, delay = 0, glideTo = null } = {}) {
  const c = ac();
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g); g.connect(c.destination);
  osc.start(t); osc.stop(t + dur + 0.03);
}

// Acorde calido de violonchelo (al recolectar una nota).
export function celloChord(root = 220) {
  tone(root, { type: 'triangle', dur: 0.5, gain: 0.16 });
  tone(root * 1.5, { type: 'sine', dur: 0.5, gain: 0.1, delay: 0.01 });
  tone(root * 2, { type: 'sine', dur: 0.45, gain: 0.07, delay: 0.02 });
}

export function pickup() {
  tone(660, { type: 'triangle', dur: 0.12, gain: 0.14 });
  tone(990, { type: 'sine', dur: 0.14, gain: 0.1, delay: 0.06 });
}

export function correct() {
  tone(523.25, { type: 'sine', dur: 0.16, gain: 0.16 });
  tone(659.25, { type: 'sine', dur: 0.22, gain: 0.14, delay: 0.1 });
}

export function wrong() {
  tone(196, { type: 'sawtooth', dur: 0.35, gain: 0.16, glideTo: 110 });
}

export function flip() {
  tone(440, { type: 'square', dur: 0.06, gain: 0.07 });
}

export function match() {
  tone(587.33, { type: 'triangle', dur: 0.16, gain: 0.14 });
  tone(880, { type: 'sine', dur: 0.3, gain: 0.12, delay: 0.08 });
}

export function win() {
  const seq = [523.25, 659.25, 783.99, 1046.5];
  seq.forEach((f, i) => tone(f, { type: 'triangle', dur: 0.3, gain: 0.16, delay: i * 0.12 }));
}

// Cada boton del Simon tiene su tono.
export function simonTone(idx) {
  const freqs = [329.63, 440.0];
  tone(freqs[idx % 2], { type: 'sine', dur: 0.32, gain: 0.16 });
}
