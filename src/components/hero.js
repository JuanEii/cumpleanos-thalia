// Seccion HERO - portada animada.

export function createHero() {
  const el = document.createElement('section');
  el.className = 'hero';
  el.innerHTML = `
    <p class="hero__kicker reveal">Estés donde estés · París</p>
    <h1 class="hero__title">
      <span class="line-1 reveal">Feliz cumpleaños,</span>
      <span class="line-2 reveal d1">Thalía</span>
    </h1>
    <div class="hero__meta reveal d2">
      <span>🗓️ 10 de Junio</span>
      <span>🗼 París</span>
      <span>🎂 Tu día</span>
    </div>
    <p class="hero__sub reveal d2">Hoy es tu día, y lo armé entero para celebrarte y que te sientas muy amada.</p>
    <p class="hero__scroll reveal d3">cada rincón lleva algo tuyo ↓</p>
  `;
  return el;
}
