// Fondo de particulas doradas flotando como polvo de estrellas sobre Paris.

export function initParticles(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COLORS = ['#C9A84C', '#E8D08A', '#E8A0B0', '#FDF6EC'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = Math.floor(window.innerWidth * dpr);
    h = canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    const area = window.innerWidth * window.innerHeight;
    const count = Math.max(28, Math.min(120, Math.round(area / 14000)));
    particles = Array.from({ length: count }, () => spawn());
  }

  function spawn() {
    return {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.8 + 0.4,
      vy: Math.random() * 0.25 + 0.05,
      vx: (Math.random() - 0.5) * 0.18,
      a: Math.random() * 0.5 + 0.2,
      tw: Math.random() * Math.PI * 2,
      twv: Math.random() * 0.03 + 0.008,
      c: COLORS[(Math.random() * COLORS.length) | 0],
    };
  }

  function frame() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx;
      p.tw += p.twv;
      if (p.y < -10) { p.y = window.innerHeight + 10; p.x = Math.random() * window.innerWidth; }
      if (p.x < -10) p.x = window.innerWidth + 10;
      if (p.x > window.innerWidth + 10) p.x = -10;

      const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!reduced) requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  if (reduced) frame(); // un solo render estatico
  else requestAnimationFrame(frame);
}
