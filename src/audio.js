// ============================================================
// Sintetizador "My Way" con Web Audio API (sin archivos de audio).
// Genera una melodia de balada lenta en bucle, con un boton flotante.
// ============================================================

const NOTE = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
  R: 0, // silencio
};

// Frase melodica inspirada en "My Way" (And now... the end is near...).
// [nota, duracion en pulsos]
const MELODY = [
  ['C4', 0.5], ['C4', 0.5], ['F4', 1.5], ['F4', 0.5], ['F4', 1],
  ['A4', 1], ['A4', 1], ['G4', 0.75], ['F4', 0.25], ['F4', 1.5], ['R', 0.5],
  ['C5', 0.5], ['A4', 0.5], ['F4', 1], ['G4', 1],
  ['A4', 1.5], ['G4', 0.5], ['F4', 2], ['R', 0.5],
  ['C5', 0.5], ['C5', 0.5], ['D5', 1.5], ['C5', 0.5], ['A4', 1],
  ['F4', 1], ['G4', 1], ['A4', 1.5], ['G4', 0.5], ['F4', 2], ['R', 1],
];

const BPM = 70;
const BEAT = 60 / BPM;

let ctx = null;
let master = null;
let isPlaying = false;
let timerId = null;
let btn = null;

function ensureContext() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.0;
  master.connect(ctx.destination);
}

function playNote(freq, start, dur) {
  if (!freq) return; // silencio
  const t = start;
  const g = ctx.createGain();
  g.connect(master);

  // Voz principal (sine) + armonico calido (triangle).
  const o1 = ctx.createOscillator();
  o1.type = 'sine';
  o1.frequency.value = freq;
  const o2 = ctx.createOscillator();
  o2.type = 'triangle';
  o2.frequency.value = freq * 2;
  const g2 = ctx.createGain();
  g2.gain.value = 0.18;
  o2.connect(g2);
  g2.connect(g);
  o1.connect(g);

  const peak = 0.5;
  const a = 0.04, r = Math.min(0.4, dur * 0.5);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.setValueAtTime(peak, t + Math.max(a, dur - r));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  o1.start(t); o2.start(t);
  o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}

function scheduleLoop() {
  let t = ctx.currentTime + 0.1;
  for (const [name, beats] of MELODY) {
    const dur = beats * BEAT;
    playNote(NOTE[name], t, dur * 0.96);
    t += dur;
  }
  const totalMs = (t - ctx.currentTime) * 1000;
  timerId = setTimeout(() => { if (isPlaying) scheduleLoop(); }, totalMs - 60);
}

function fade(to, time = 0.6) {
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(to, now + time);
}

export function startMusic() {
  ensureContext();
  if (ctx.state === 'suspended') ctx.resume();
  if (isPlaying) return;
  isPlaying = true;
  fade(0.22, 0.8);
  scheduleLoop();
  updateButton();
}

export function stopMusic() {
  if (!isPlaying) return;
  isPlaying = false;
  if (timerId) clearTimeout(timerId);
  if (ctx) fade(0.0, 0.5);
  updateButton();
}

export function toggleMusic() {
  isPlaying ? stopMusic() : startMusic();
}

function updateButton() {
  if (!btn) return;
  btn.textContent = isPlaying ? '⏸' : '▶';
  btn.setAttribute('aria-label', isPlaying ? 'Pausar musica' : 'Reproducir musica');
  btn.classList.toggle('playing', isPlaying);
}

export function setupAudio() {
  btn = document.createElement('button');
  btn.className = 'audio-btn';
  btn.type = 'button';
  btn.textContent = '▶';
  btn.setAttribute('aria-label', 'Reproducir musica');
  btn.addEventListener('click', (e) => { e.stopPropagation(); toggleMusic(); });
  document.body.appendChild(btn);

  // Se activa en el primer gesto del usuario (requisito de autoplay del navegador).
  const kickoff = () => {
    if (!isPlaying) startMusic();
    window.removeEventListener('pointerdown', kickoff);
    window.removeEventListener('keydown', kickoff);
  };
  window.addEventListener('pointerdown', kickoff, { once: false });
  window.addEventListener('keydown', kickoff, { once: false });
}
