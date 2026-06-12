// Juego 1 - "Notas en Paris": plataformer. Recolecta las 15 notas ♪.

import {
  drawParisBackground, drawPlatform, drawNote, drawPlayer, makeStars,
} from './shared/renderer.js';
import { celloChord, pickup } from './shared/sfx.js';

const W = 720, H = 420;
const G = 0.55, JUMP = -12, ACCEL = 0.8, MAX = 4.4, FRICTION = 0.78;

const PLATFORMS = [
  { x: 0, y: 392, w: W, h: 28 },     // suelo
  { x: 90, y: 312, w: 150, h: 16 },
  { x: 320, y: 300, w: 130, h: 16 },
  { x: 540, y: 320, w: 160, h: 16 },
  { x: 180, y: 222, w: 140, h: 16 },
  { x: 440, y: 210, w: 150, h: 16 },
  { x: 60, y: 140, w: 130, h: 16 },
  { x: 320, y: 130, w: 130, h: 16 },
  { x: 560, y: 150, w: 140, h: 16 },
];

const NOTE_POS = [
  [60, 366], [200, 366], [460, 366], [680, 366],
  [160, 288], [385, 276], [580, 296], [650, 296],
  [250, 198], [470, 186], [540, 186],
  [110, 116], [385, 106], [600, 126], [660, 126],
];

export function createGame1(stage, onComplete) {
  stage.style.minHeight = '';
  stage.innerHTML = `
    <div class="game-hud">
      <div class="game-hud__title">🎵 Notas en París</div>
      <div class="game-hud__score">Notas: <strong id="g1-score">0</strong> / 15</div>
    </div>
    <canvas class="game-canvas" id="g1-canvas" width="${W}" height="${H}"></canvas>
    <div class="game-hint">Flechas / WASD para moverte · ↑ / W / espacio para saltar. En móvil usa los botones.</div>
    <div class="g1-touch" style="display:flex;gap:.6rem;justify-content:center;margin-top:.8rem">
      <button class="btn btn--ghost" data-k="left" type="button" aria-label="Izquierda">◀</button>
      <button class="btn btn--ghost" data-k="jump" type="button" aria-label="Saltar">⤒</button>
      <button class="btn btn--ghost" data-k="right" type="button" aria-label="Derecha">▶</button>
    </div>
  `;

  const canvas = stage.querySelector('#g1-canvas');
  const ctx = canvas.getContext('2d');
  const scoreEl = stage.querySelector('#g1-score');

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const stars = makeStars(W, H, 46);
  const player = { x: 30, y: 350, w: 26, h: 40, vx: 0, vy: 0, onGround: false, facing: 1 };
  const notes = NOTE_POS.map(([x, y]) => ({ x, y, got: false }));
  let collected = 0;
  let pulse = 0;
  let raf = 0;
  let done = false;

  const keys = { left: false, right: false, jump: false };

  function onKey(down) {
    return (e) => {
      const k = e.key.toLowerCase();
      if (['arrowleft', 'a'].includes(k)) keys.left = down;
      else if (['arrowright', 'd'].includes(k)) keys.right = down;
      else if (['arrowup', 'w', ' ', 'spacebar'].includes(k)) keys.jump = down;
      else return;
      e.preventDefault();
    };
  }
  const kd = onKey(true), ku = onKey(false);
  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);

  // Botones tactiles
  stage.querySelectorAll('.g1-touch button').forEach((b) => {
    const k = b.dataset.k;
    const set = (v) => (e) => { e.preventDefault(); keys[k] = v; };
    b.addEventListener('pointerdown', set(true));
    b.addEventListener('pointerup', set(false));
    b.addEventListener('pointerleave', set(false));
    b.addEventListener('pointercancel', set(false));
  });

  function overlap(a, p) {
    return a.x < p.x + p.w && a.x + a.w > p.x && a.y < p.y + p.h && a.y + a.h > p.y;
  }

  function update() {
    // Horizontal
    if (keys.left) { player.vx -= ACCEL; player.facing = -1; }
    if (keys.right) { player.vx += ACCEL; player.facing = 1; }
    if (!keys.left && !keys.right) player.vx *= FRICTION;
    player.vx = Math.max(-MAX, Math.min(MAX, player.vx));
    player.x += player.vx;
    player.x = Math.max(0, Math.min(W - player.w, player.x));
    for (const p of PLATFORMS) {
      if (overlap(player, p)) {
        if (player.vx > 0) player.x = p.x - player.w;
        else if (player.vx < 0) player.x = p.x + p.w;
        player.vx = 0;
      }
    }

    // Vertical
    if (keys.jump && player.onGround) { player.vy = JUMP; player.onGround = false; pickup(); }
    player.vy += G;
    player.y += player.vy;
    player.onGround = false;
    for (const p of PLATFORMS) {
      if (overlap(player, p)) {
        if (player.vy > 0) { player.y = p.y - player.h; player.onGround = true; }
        else if (player.vy < 0) player.y = p.y + p.h;
        player.vy = 0;
      }
    }
    if (player.y > H + 80) { player.x = 30; player.y = 350; player.vy = 0; } // red de seguridad

    // Notas
    const cx = player.x + player.w / 2, cy = player.y + player.h / 2;
    for (const n of notes) {
      if (n.got) continue;
      if (Math.hypot(cx - n.x, cy - n.y) < 26) {
        n.got = true;
        collected++;
        scoreEl.textContent = collected;
        if (collected % 4 === 0) celloChord(196 + collected * 6); else pickup();
        if (collected >= notes.length && !done) {
          done = true;
          setTimeout(() => onComplete(), 500);
        }
      }
    }
  }

  function render() {
    drawParisBackground(ctx, W, H, stars);
    for (const p of PLATFORMS) if (p.y < 392) drawPlatform(ctx, p.x, p.y, p.w, p.h);
    pulse += 0.08;
    for (const n of notes) if (!n.got) drawNote(ctx, n.x, n.y, 8, pulse);
    drawPlayer(ctx, player.x, player.y, player.w, player.h, player.facing);
  }

  function loop() {
    if (!done) update();
    render();
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);

  // destroy
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('keydown', kd);
    window.removeEventListener('keyup', ku);
  };
}
