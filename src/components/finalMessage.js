// Seccion FINAL - carta de amor. Se desbloquea al completar los 3 juegos.

import { celebrate } from '../utils/confetti.js';

export function createFinalMessage() {
  const el = document.createElement('section');
  el.className = 'final locked';
  el.id = 'final';
  el.innerHTML = `
    <div class="final__wrap">
      <span class="section-tag reveal">Mi carta para ti</span>
      <p class="final__quote reveal d1">Vive este año a tu manera, sin pedirle permiso a nadie. Y sé tan feliz como yo fui contigo.</p>
      <p class="final__msg reveal d1">
        Thalía: gracias por cada conversación, por cada pendejadita, por cada vez
        que me dejaste quererte. No sé dónde nos lleve la vida ni con quién, pero
        hoy es tu cumpleaños y necesitaba que lo supieras: fuiste, y de alguna
        forma sigues siendo, de lo más bonito que me ha pasado.
      </p>
      <p class="final__msg reveal d1">
        Que cumplas muchísimos más. Con salud, con libros, con viajes, con risas
        y con rincones nuevos de París por descubrir. Y que nunca, jamás, se
        resuelva lo de la aguapanela. 🎻
      </p>
      <p class="final__sign reveal d2">Con todo lo que soy, Juan Esteban</p>
      <p class="final__date reveal d2">10 · 06 · 2026 · para Thalía, en París</p>
    </div>
    <div class="final__lock">
      <div>
        <span class="big">💌</span>
        <p>Completa los 3 juegos y te abro mi carta</p>
      </div>
    </div>
  `;

  // Al completar los juegos: desbloquear + confetti.
  let unlocked = false;
  window.addEventListener('games:allComplete', () => {
    if (unlocked) return;
    unlocked = true;
    el.classList.remove('locked');
    celebrate();
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  return el;
}
