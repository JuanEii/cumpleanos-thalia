// Explosion de confetti dorado/rosa al completar los 3 juegos.

let canvas, ctx, pieces = [], running = false;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement('canvas');
  canvas.id = 'confetti-canvas';
  document.body.appendChild(canvas);
  ctx = canvas.getContext('2d');
  resize();
  window.addEventListener('resize', resize, { passive: true });
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const COLORS = ['#C9A84C', '#E8D08A', '#E8A0B0', '#FDF6EC', '#7B2D42'];

export function burst(count = 160) {
  ensureCanvas();
  const W = window.innerWidth;
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: W / 2 + (Math.random() - 0.5) * W * 0.4,
      y: window.innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -16 - 4,
      g: 0.35 + Math.random() * 0.2,
      size: Math.random() * 8 + 4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      life: 1,
    });
  }
  if (!running) { running = true; requestAnimationFrame(loop); }
}

function loop() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const p of pieces) {
    p.vy += p.g;
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.99;
    p.rot += p.vr;
    if (p.y > window.innerHeight * 0.75) p.life -= 0.012;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  }
  pieces = pieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);

  if (pieces.length > 0) {
    requestAnimationFrame(loop);
  } else {
    running = false;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

// Una celebracion mas larga: varias rafagas escalonadas.
export function celebrate() {
  burst(180);
  setTimeout(() => burst(120), 350);
  setTimeout(() => burst(140), 800);
}
