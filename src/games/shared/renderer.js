// Helpers de canvas: fondo de Paris nocturno, Torre Eiffel y plataformas.

// Dibuja el cielo, estrellas y skyline de Paris con la Torre Eiffel.
export function drawParisBackground(ctx, W, H, stars) {
  // Cielo
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#0D0818');
  sky.addColorStop(0.5, '#1a1633');
  sky.addColorStop(1, '#2B3A5E');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Luna
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#E8D08A';
  ctx.beginPath();
  ctx.arc(W * 0.82, H * 0.2, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.15;
  ctx.beginPath();
  ctx.arc(W * 0.82, H * 0.2, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Estrellas titilantes
  if (stars) {
    for (const s of stars) {
      s.tw += s.twv;
      ctx.globalAlpha = 0.4 + 0.4 * Math.sin(s.tw);
      ctx.fillStyle = '#FDF6EC';
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }
    ctx.globalAlpha = 1;
  }

  // Skyline lejano
  ctx.fillStyle = 'rgba(13,8,24,0.85)';
  const base = H * 0.78;
  let x = 0;
  let seed = 7;
  while (x < W) {
    const rnd = (Math.sin(seed) * 0.5 + 0.5);
    const bw = 28 + rnd * 30;
    const bh = 30 + rnd * 70;
    ctx.fillRect(x, base - bh, bw, bh + 40);
    x += bw + 6;
    seed += 1.3;
  }

  drawEiffel(ctx, W * 0.5, base, H * 0.5);
}

// Torre Eiffel estilizada centrada en (cx) con base en (baseY).
export function drawEiffel(ctx, cx, baseY, height) {
  const topW = 4;
  const botW = height * 0.42;
  const topY = baseY - height;

  ctx.save();
  ctx.strokeStyle = 'rgba(201,168,76,0.55)';
  ctx.fillStyle = 'rgba(201,168,76,0.16)';
  ctx.lineWidth = 2;

  // Silueta (dos curvas)
  ctx.beginPath();
  ctx.moveTo(cx - topW / 2, topY);
  ctx.quadraticCurveTo(cx - botW * 0.18, baseY - height * 0.5, cx - botW / 2, baseY);
  ctx.lineTo(cx + botW / 2, baseY);
  ctx.quadraticCurveTo(cx + botW * 0.18, baseY - height * 0.5, cx + topW / 2, topY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Plataformas horizontales de la torre
  ctx.beginPath();
  const y1 = baseY - height * 0.32;
  const w1 = botW * 0.32;
  ctx.moveTo(cx - w1, y1); ctx.lineTo(cx + w1, y1);
  const y2 = baseY - height * 0.62;
  const w2 = botW * 0.18;
  ctx.moveTo(cx - w2, y2); ctx.lineTo(cx + w2, y2);
  ctx.stroke();

  // Antena con luz
  ctx.fillStyle = '#E8A0B0';
  ctx.beginPath();
  ctx.arc(cx, topY - 4, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Plataforma dorada con borde.
export function drawPlatform(ctx, x, y, w, h) {
  ctx.save();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(201,168,76,0.9)');
  g.addColorStop(1, 'rgba(123,45,66,0.9)');
  ctx.fillStyle = g;
  roundRect(ctx, x, y, w, h, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(232,208,138,0.8)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

// Nota musical brillante.
export function drawNote(ctx, x, y, r, pulse) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 0.85 + 0.15 * Math.sin(pulse);
  ctx.shadowColor = '#E8D08A';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#E8D08A';
  ctx.font = `${r * 2.4}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('♪', 0, 0);
  ctx.restore();
}

// Silueta de Thalia con violonchelo (jugador del juego 1).
export function drawPlayer(ctx, x, y, w, h, facing) {
  ctx.save();
  ctx.translate(x + w / 2, y);
  if (facing < 0) ctx.scale(-1, 1);

  // Cuerpo / vestido
  ctx.fillStyle = '#E8A0B0';
  ctx.beginPath();
  ctx.moveTo(-w * 0.32, h);
  ctx.lineTo(w * 0.32, h);
  ctx.lineTo(w * 0.16, h * 0.45);
  ctx.lineTo(-w * 0.16, h * 0.45);
  ctx.closePath();
  ctx.fill();

  // Cabeza
  ctx.fillStyle = '#FDF6EC';
  ctx.beginPath();
  ctx.arc(0, h * 0.28, w * 0.18, 0, Math.PI * 2);
  ctx.fill();

  // Pelo
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath();
  ctx.arc(0, h * 0.24, w * 0.2, Math.PI, Math.PI * 2);
  ctx.fill();

  // Violonchelo
  ctx.fillStyle = '#7B2D42';
  ctx.beginPath();
  ctx.ellipse(w * 0.34, h * 0.6, w * 0.16, h * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#C9A84C';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w * 0.34, h * 0.3);
  ctx.lineTo(w * 0.34, -h * 0.1);
  ctx.stroke();
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function makeStars(W, H, n = 40) {
  return Array.from({ length: n }, () => ({
    x: Math.random() * W,
    y: Math.random() * H * 0.7,
    r: Math.random() * 1.6 + 0.4,
    tw: Math.random() * Math.PI * 2,
    twv: Math.random() * 0.05 + 0.01,
  }));
}
