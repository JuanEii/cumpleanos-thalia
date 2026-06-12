import './style.css';

import { initParticles } from './particles.js';
import { setupAudio } from './audio.js';
import { initScrollReveal } from './utils/scrollReveal.js';

import { createHero } from './components/hero.js';
import { createQualities } from './components/qualities.js';
import { createGamesSection } from './games/gameManager.js';
import { createHealth } from './components/health.js';
import { createMemoryWall } from './components/memoryWall.js';
import { createFinalMessage } from './components/finalMessage.js';

const app = document.getElementById('app');

// 1) Construir la pagina en orden vertical (ver README: Secciones de la pagina)
app.append(
  createHero(),
  createQualities(),
  createGamesSection(),
  createHealth(),
  createMemoryWall(),
  createFinalMessage(),
);

// 2) Fondo de particulas doradas
initParticles(document.getElementById('bg-particles'));

// 3) Boton flotante de audio (melodia "My Way")
setupAudio();

// 4) Scroll reveal sobre todo lo que tenga .reveal
initScrollReveal();

// 5) Quitar el loader despues de 2.5s
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    document.body.style.removeProperty('overflow');
  }, 2500);
});

// Evitar scroll mientras el loader esta visible
document.body.style.overflow = 'hidden';
