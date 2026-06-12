// Seccion CUALIDADES - celebrar quien es ella (contexto real del chat).

const QUALITIES = [
  {
    icon: '📚',
    title: 'Cómo lees el mundo',
    text: 'Lees libros a la velocidad que yo me como los buñuelos. Esa manera tuya de devorar historias y volver con los ojos brillando es de las cosas más lindas que tienes.',
  },
  {
    icon: '🎻',
    title: 'Tu lado artista',
    text: 'Tocabas el violonchelo, y aunque haga rato no lo abraces, sigo creyendo que todo lo que pasa por tus manos termina sonando bonito.',
  },
  {
    icon: '🗼',
    title: 'Tu valentía',
    text: 'Te fuiste a París tú sola, aguantaste 34°C de calor horrible y aun así lo cuentas con gracia. Te comes la vida con un coraje que se admira.',
  },
  {
    icon: '😄',
    title: 'Tu risa',
    text: 'Bastaba una bobada — aguapanela o agua de panela — para sacarte esa risa que alegra el día. Ojalá hoy te rías muchísimo.',
  },
  {
    icon: '💛',
    title: 'Tu manera de querer',
    text: 'Cómo cuidas a tu mamá, a los tuyos, a tu gente. Quien tiene tu cariño tiene un tesoro, y eso merece celebrarse.',
  },
  {
    icon: '✨',
    title: 'Tu cabeza',
    text: 'Tus consejos valen oro y tu forma de ver las cosas hace querer ser mejor. Eres inteligente de un modo que da gusto.',
  },
];

export function createQualities() {
  const el = document.createElement('section');
  el.className = 'qualities';
  el.innerHTML = `
    <span class="section-tag reveal">Por qué celebrarte</span>
    <h2 class="section-title reveal d1">Mil razones para <em>festejarte</em> hoy</h2>
    <p class="section-lead reveal d1">Hoy es tu día. Quiero que lo pases pensando en todo lo bonito que eres. Esto es apenas una probadita.</p>
    <div class="qualities__grid">
      ${QUALITIES.map((q, i) => `
        <article class="q-card reveal ${i % 3 === 1 ? 'd1' : i % 3 === 2 ? 'd2' : ''}">
          <div class="q-card__icon">${q.icon}</div>
          <h3 class="q-card__title">${q.title}</h3>
          <p class="q-card__text">${q.text}</p>
        </article>
      `).join('')}
    </div>
  `;
  return el;
}
