// Juego 3 - "Memory de Recuerdos": 8 pares (16 cartas) con frases del chat.

import { flip, match, win } from './shared/sfx.js';

const PAIRS = [
  { emoji: '🎻', label: 'Violonchelo' },
  { emoji: '📚', label: 'Libros en 2 dias' },
  { emoji: '🍹', label: 'Cholado' },
  { emoji: '☕', label: 'Cafe' },
  { emoji: '🗼', label: 'Paris' },
  { emoji: '💌', label: 'Besitos' },
  { emoji: '🌡️', label: '34°C en Francia' },
  { emoji: '🤪', label: 'Pendejaditas' },
];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createGame3(stage, onComplete) {
  stage.style.minHeight = '';
  const deck = shuffle(PAIRS.flatMap((p, id) => [{ ...p, id }, { ...p, id }]));

  stage.innerHTML = `
    <div class="game-hud">
      <div class="game-hud__title">🃏 Memory de Recuerdos</div>
      <div class="game-hud__score">Pares: <strong id="g3-score">0</strong> / ${PAIRS.length}</div>
    </div>
    <div class="memgrid" id="g3-grid">
      ${deck.map((c, idx) => `
        <div class="memcard" data-id="${c.id}" data-idx="${idx}" role="button" tabindex="0">
          <div class="memcard__inner">
            <div class="memcard__face memcard__face--front">🎵</div>
            <div class="memcard__face memcard__face--back">
              <span class="emoji">${c.emoji}</span>${c.label}
            </div>
          </div>
        </div>`).join('')}
    </div>
    <div class="game-hint">Toca dos cartas: si coinciden, se quedan. Encuentra los ${PAIRS.length} pares.</div>
  `;

  const grid = stage.querySelector('#g3-grid');
  const scoreEl = stage.querySelector('#g3-score');
  const cards = [...grid.querySelectorAll('.memcard')];

  let selected = [];
  let locked = false;
  let matched = 0;
  let done = false;
  const timers = [];

  function onCard(card) {
    if (locked || done) return;
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flip();
    selected.push(card);

    if (selected.length < 2) return;

    locked = true;
    const [a, b] = selected;
    if (a.dataset.id === b.dataset.id) {
      const t = setTimeout(() => {
        a.classList.add('matched');
        b.classList.add('matched');
        match();
        matched++;
        scoreEl.textContent = matched;
        selected = [];
        locked = false;
        if (matched === PAIRS.length && !done) {
          done = true;
          win();
          setTimeout(() => onComplete(), 700);
        }
      }, 360);
      timers.push(t);
    } else {
      const t = setTimeout(() => {
        a.classList.remove('flipped');
        b.classList.remove('flipped');
        selected = [];
        locked = false;
      }, 850);
      timers.push(t);
    }
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => onCard(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onCard(card); }
    });
  });

  // destroy
  return () => { timers.forEach(clearTimeout); };
}
