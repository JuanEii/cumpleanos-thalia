// Juego 2 - "Aguapanela o Agua de Panela": Simon Says ritmico (hasta 8 pasos).

import { simonTone, correct, wrong } from './shared/sfx.js';

const TARGET = 8;
const LABELS = ['Aguapanela', 'Agua de Panela'];

export function createGame2(stage, onComplete) {
  stage.style.minHeight = '';
  stage.innerHTML = `
    <div class="game-hud">
      <div class="game-hud__title">🍵 Aguapanela o Agua de Panela</div>
      <div class="game-hud__score">Ronda: <strong id="g2-round">0</strong> / ${TARGET}</div>
    </div>
    <p class="game-hint" id="g2-status" style="text-align:center;margin:.2rem 0 1rem">Mira la secuencia...</p>
    <div class="simon" id="g2-simon">
      <button class="simon__btn" data-i="0" type="button">${LABELS[0]}</button>
      <button class="simon__btn" data-i="1" type="button">${LABELS[1]}</button>
    </div>
    <div class="game-hint">Se ilumina una secuencia: repítela tocando los botones en el mismo orden.</div>
  `;

  const simon = stage.querySelector('#g2-simon');
  const btns = [...simon.querySelectorAll('.simon__btn')];
  const roundEl = stage.querySelector('#g2-round');
  const statusEl = stage.querySelector('#g2-status');

  let sequence = [];
  let playerIndex = 0;
  let accepting = false;
  let done = false;
  const timers = [];
  const wait = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };

  function light(i, cls = 'lit', ms = 380) {
    btns[i].classList.add(cls);
    wait(() => btns[i].classList.remove(cls), ms);
  }

  function nextRound() {
    sequence.push(Math.random() < 0.5 ? 0 : 1);
    roundEl.textContent = sequence.length;
    playback();
  }

  function playback() {
    accepting = false;
    simon.setAttribute('disabled', '');
    statusEl.textContent = 'Observa la secuencia...';
    const step = 620;
    sequence.forEach((i, k) => {
      wait(() => { light(i); simonTone(i); }, 400 + k * step);
    });
    wait(() => {
      accepting = true;
      playerIndex = 0;
      simon.removeAttribute('disabled');
      statusEl.textContent = 'Tu turno: repite la secuencia';
    }, 400 + sequence.length * step + 150);
  }

  function press(i) {
    if (!accepting || done) return;
    if (sequence[playerIndex] === i) {
      light(i, 'lit-ok', 260);
      simonTone(i);
      playerIndex++;
      if (playerIndex === sequence.length) {
        accepting = false;
        correct();
        if (sequence.length >= TARGET) {
          done = true;
          statusEl.textContent = '¡Perfecto! 🎉';
          wait(() => onComplete(), 700);
        } else {
          statusEl.textContent = '¡Bien! Siguiente ronda...';
          wait(nextRound, 900);
        }
      }
    } else {
      accepting = false;
      wrong();
      light(i, 'lit-bad', 500);
      statusEl.textContent = 'Casi... mira otra vez la secuencia';
      wait(playback, 1100);
    }
  }

  btns.forEach((b, i) => b.addEventListener('click', () => press(i)));

  wait(nextRound, 700);

  // destroy
  return () => { timers.forEach(clearTimeout); };
}
