// Orquestador de los 3 juegos: maneja intros, progresion y desbloqueo final.

import { createGame1 } from './game1-notes.js';
import { createGame2 } from './game2-cello.js';
import { createGame3 } from './game3-memory.js';
import { win } from './shared/sfx.js';

const GAMES = [
  {
    title: 'Notas en París',
    emoji: '🎵',
    intro: 'Llevo a Thalía por los tejados de París a recoger 15 notas ♪. Muévela con las flechas o WASD, y salta con ↑ / W / espacio. Cada nota es una cosita que me gusta de ti.',
    factory: createGame1,
  },
  {
    title: 'Aguapanela o Agua de Panela',
    emoji: '🍵',
    intro: 'Nuestra discusión favorita, hecha juego. Observa la secuencia que se ilumina y repítela. Cada ronda agrega un paso, hasta llegar a 8. Sin trampas, como aquellas charlas.',
    factory: createGame2,
  },
  {
    title: 'Memory de Recuerdos',
    emoji: '🃏',
    intro: 'Ocho pares con pedacitos de lo nuestro. Encuéntralos todos: cada match es un recuerdo que vuelve, con su destello dorado.',
    factory: createGame3,
  },
];

export function createGamesSection() {
  const el = document.createElement('section');
  el.className = 'games';
  el.id = 'juegos';
  el.innerHTML = `
    <span class="section-tag reveal">Tres juegos, tres excusas para quererte</span>
    <h2 class="section-title reveal d1">Juega un rato <em>conmigo</em></h2>
    <p class="section-lead reveal d1" style="margin-inline:auto">Los hice pensando en ti. Complétalos los tres y te abro la carta que te escribí.</p>
    <div class="games__progress reveal d1">
      ${GAMES.map((_, i) => `<span class="dot" data-i="${i}"></span>`).join('')}
    </div>
    <div class="game-stage reveal d1" id="game-stage"></div>
    <p class="game-hint reveal d1" id="game-hint"></p>
  `;

  const stage = el.querySelector('#game-stage');
  const hint = el.querySelector('#game-hint');
  const dots = [...el.querySelectorAll('.dot')];
  let current = 0;
  let activeDestroy = null;

  function setDots() {
    dots.forEach((d, i) => {
      d.classList.toggle('done', i < current);
      d.classList.toggle('active', i === current);
    });
  }

  function cleanup() {
    if (activeDestroy) { try { activeDestroy(); } catch (_) {} activeDestroy = null; }
    stage.innerHTML = '';
  }

  function showIntro(index) {
    cleanup();
    setDots();
    const g = GAMES[index];
    const ov = document.createElement('div');
    ov.className = 'game-overlay';
    ov.innerHTML = `
      <div>
        <h3>${g.emoji} Juego ${index + 1} — ${g.title}</h3>
        <p>${g.intro}</p>
        <button class="btn" type="button">Jugar</button>
      </div>`;
    ov.querySelector('button').addEventListener('click', () => startGame(index));
    stage.appendChild(ov);
    hint.textContent = `Juego ${index + 1} de ${GAMES.length}`;
  }

  function startGame(index) {
    cleanup();
    setDots();
    activeDestroy = GAMES[index].factory(stage, () => onComplete(index)) || null;
  }

  function onComplete(index) {
    win();
    current = index + 1;
    setDots();
    if (index < GAMES.length - 1) {
      showOutro(index);
    } else {
      finish();
    }
  }

  function showOutro(index) {
    cleanup();
    const ov = document.createElement('div');
    ov.className = 'game-overlay';
    ov.innerHTML = `
      <div>
        <h3>✨ Juego ${index + 1} completado</h3>
        <p>${index === 0 ? 'Recogiste todas mis razones. Ahora sí: la discusión más importante de la historia.' : 'Hermoso. Falta solo uno y te abro la carta.'}</p>
        <button class="btn" type="button">Siguiente →</button>
      </div>`;
    ov.querySelector('button').addEventListener('click', () => showIntro(index + 1));
    stage.appendChild(ov);
  }

  function finish() {
    cleanup();
    const ov = document.createElement('div');
    ov.className = 'game-overlay';
    ov.innerHTML = `
      <div>
        <h3>🎉 Lo lograste, mi amor</h3>
        <p>Jugaste conmigo hasta el final. Mi carta ya está abierta para ti, justo aquí abajo.</p>
        <button class="btn" type="button">Leer mi carta 💌</button>
      </div>`;
    ov.querySelector('button').addEventListener('click', () => {
      document.getElementById('final')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    stage.appendChild(ov);
    window.dispatchEvent(new CustomEvent('games:allComplete'));
  }

  // Arranque diferido para no competir con el loader.
  setTimeout(() => showIntro(0), 100);

  return el;
}
