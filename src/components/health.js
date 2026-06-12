// Seccion SALUD - deseo para su nuevo año, con cariño.

export function createHealth() {
  const el = document.createElement('section');
  el.className = 'health';
  el.innerHTML = `
    <span class="section-tag reveal">Mi deseo para tu nuevo año</span>
    <h2 class="section-title reveal d1">Que lo cumplas <em>feliz</em> y sana</h2>
    <div class="health__card reveal d1">
      <div class="health__icon">🕊️</div>
      <p class="health__text">
        Antes que cualquier regalo, te deseo <strong>salud y calma</strong>. Que
        este año que empiezas hoy te encuentre fuerte, cuidada y rodeada de gente
        que te quiera bien.
      </p>
      <p class="health__text">
        ¿Te acuerdas de los <strong>frijoles dulces</strong> que te mandó mi
        abuela? Ese cariño que llega sin que lo pidas es el que te deseo a
        montones: alguien que te lleve sopa a la cama y te cuide cuando estés
        malita.
      </p>
      <p class="health__text">
        Pásala lindo hoy. Ríete, déjate consentir y sopla las velitas pidiendo
        algo grande. Cuídate mucho — por ti, por los tuyos, y aunque sea un
        poquito, por mí. 💛
      </p>
    </div>
  `;
  return el;
}
