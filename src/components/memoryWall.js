// Seccion RECUERDOS - nuestro chat, recordado con cariño.

const NOTES = [
  { text: 'Te mandé para el <em>cholado</em>… y para que invitaras a tu mamá. Pequeñas excusas para cuidarte un poquito desde lejos.', from: 'Un detalle', accent: true },
  { text: '"Lees libros a la velocidad que yo me como los buñuelos." Todavía me río de eso.', from: 'Sobre ti' },
  { text: 'Lo de <em>"Tamalgué"</em>: juré que en Ibagué solo vendían tamal. Tú no me bloqueaste, me quisiste igual.', from: 'Mis disparates' },
  { text: '"Soy arrítmico, desrrítmico, inrrítmico, norrítmico." Te hacía reír, y tu risa valía cualquier ridículo.', from: 'Yo, en el piano', accent: true },
  { text: '"Cumpliendo añossssss", me escribiste, así, con mil eses. Me reí solo mirando el teléfono.', from: 'Tu día' },
  { text: '34°C en París, calor horrible… y tú, allá lejos, contándomelo como si nada. Cómo te extraño.', from: 'Tu verano' },
  { text: '🎻 Violonchelo, no violín. Aprendí la lección, porque de ti quería aprenderlo todo.', from: 'Corrección con cariño' },
  { text: 'La discusión eterna: <em>aguapanela</em> vs <em>agua de panela</em>. Que nunca se resuelva, para tener excusa de seguir hablándote.', from: 'Lo nuestro', accent: true },
  { text: '"Tengo el perfil para conquistarte." Lo dije en serio. Y, por un tiempo, lo logré.', from: 'Mi atrevimiento' },
  { text: '358 bis rue de Vaugirard, 75015 París. Un rincón del mundo donde vives tú, y por eso ya me importa.', from: 'Tu lugar' },
];

export function createMemoryWall() {
  const el = document.createElement('section');
  el.className = 'memory';
  el.innerHTML = `
    <span class="section-tag reveal">Nuestro chat</span>
    <h2 class="section-title reveal d1">Cosas que <em>guardé</em> de ti</h2>
    <p class="section-lead reveal d1">Pedacitos de lo nuestro que no quise soltar. Algunos te harán reír, otros me los quedo yo.</p>
    <div class="memory__wall">
      ${NOTES.map((n, i) => `
        <blockquote class="memory__note ${n.accent ? 'accent' : ''} reveal ${i % 2 ? 'd1' : ''}">
          ${n.text}
          <span class="from">${n.from}</span>
        </blockquote>
      `).join('')}
    </div>
  `;
  return el;
}
