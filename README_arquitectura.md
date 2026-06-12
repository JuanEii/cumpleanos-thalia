# 🎻 Feliz Cumpleaños, Thalía — Arquitectura del Proyecto

> Sitio de cumpleaños para Thalía French · 10 de Junio · Desarrollar con Claude Code

---

## Stack elegido

| Capa | Tecnología | Por qué |
|------|-----------|---------|
| Framework | **Vite + Vanilla JS** | Cero dependencias de framework, bundle pequeño, deploy estático |
| Estilos | **CSS custom properties + animaciones nativas** | Sin Tailwind, control total del diseño |
| Audio | **Web Audio API** (síntesis in-browser) | No requiere archivos de audio, genera melodía de "My Way" |
| Deploy | **Netlify / GitHub Pages** | Un push → URL pública permanente |
| Hosting | **index.html estático** | Funciona desde cualquier PC sin servidor |

---

## Estructura de archivos

```
thalia-bday/
├── index.html              ← Entrada principal
├── vite.config.js          ← Config de Vite
├── package.json
├── public/
│   └── favicon.ico
└── src/
    ├── main.js             ← Orquestador principal (loader, audio, scroll reveal)
    ├── audio.js            ← Sintetizador Web Audio API — melodía My Way
    ├── particles.js        ← Partículas de fondo (canvas bg)
    ├── utils/
    │   ├── confetti.js     ← Explosión de confetti al ganar
    │   └── scrollReveal.js ← IntersectionObserver reveal
    ├── components/
    │   ├── hero.js         ← Sección hero con título animado
    │   ├── qualities.js    ← Grid de cualidades de Thalía
    │   ├── health.js       ← Sección de deseos de salud
    │   ├── memoryWall.js   ← "Muro de recuerdos" — frases del chat
    │   └── finalMessage.js ← Mensaje de cierre + firma
    └── games/
        ├── gameManager.js  ← Orquesta los 3 juegos, progresión entre ellos
        ├── game1-notes.js  ← Juego 1: Recolecta notas en París
        ├── game2-cello.js  ← Juego 2: Simon Says con notas de violonchelo
        ├── game3-memory.js ← Juego 3: Memory de frases del chat
        └── shared/
            ├── renderer.js ← Helpers de canvas (plataformas, BG París)
            └── sfx.js      ← Efectos de sonido con Web Audio
```

---

## Secciones de la página (orden vertical)

```
1. LOADER     — Pantalla de bienvenida con nombre animado (2.5s)
2. HERO       — "Feliz Cumpleaños / Thalía" · 10 de Junio · París
3. CUALIDADES — 6 tarjetas con contexto real del chat
4. JUEGOS     — 3 mini-juegos en secuencia (ver abajo)
5. SALUD      — Deseos para sus procesos de salud
6. RECUERDOS  — Muro de frases reales/inspiradas del chat
7. FINAL      — Cita + firma "Juan Esteban · 10·06·2026"
```

---

## Los 3 Mini-juegos

### Juego 1 — "Notas en París" (plataformer)
- Personaje: silueta de Thalía con violonchelo
- Escenario: skyline nocturno de París con Torre Eiffel
- Mecánica: moverse con flechas/WASD + saltar, recolectar 15 notas ♪
- Plataformas distribuidas en 3 alturas
- Al recolectar cada nota → SFX de acorde de violonchelo
- Completar → desbloquea Juego 2

### Juego 2 — "¿Aguapanela o Agua de Panela?" (Simon Says rítmico)
- Referencia directa al chat (la discusión sobre cómo se dice)
- Pantalla con dos botones gigantes: "Aguapanela" | "Agua de Panela"
- Se ilumina una secuencia, el jugador la repite
- Cada ronda agrega un paso más (hasta 8)
- Tono correcto = verde/acorde · Error = rojo/disonancia
- Completar → desbloquea Juego 3

### Juego 3 — "Memory de Recuerdos" (Match de cartas)
- 8 pares de tarjetas (16 cartas total)
- Contenido de las tarjetas: íconos + frases del chat:
  - 🎻 Violonchelo · 📚 Libros en 2 días · 🍹 Cholado · ☕ Café
  - 🗼 París · 💌 Besitos · 🌡️ 34°C en Francia · 🤪 Pendejaditas
- Match correcto → SFX + destello dorado
- Completar los 3 juegos → CONFETTI + sección final se revela

---

## Paleta de colores

```css
:root {
  --deep:        #0D0818;   /* fondo profundo noche París */
  --wine:        #7B2D42;   /* vino bordeaux */
  --gold:        #C9A84C;   /* oro parisino */
  --gold-light:  #E8D08A;   /* oro suave */
  --blush:       #E8A0B0;   /* rosa empolvado */
  --cream:       #FDF6EC;   /* crema texto */
  --paris-blue:  #2B3A5E;   /* azul París nocturno */
}
```

---

## Tipografía

```css
/* Display: elegante, italiano */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap');

/* Cuerpo: limpio */
--font-display: 'Playfair Display', Georgia, serif;
--font-body:    'Lato', system-ui, sans-serif;
```

---

## Audio — Web Audio API "My Way"

El módulo `src/audio.js` sintetiza la melodía reconocible de *My Way* usando osciladores:

```js
// Ejemplo simplificado
const melody = [
  // [frecuenciaHz, duracionBeats, volumen]
  [293.66, 1.5, 0.7], [329.63, 0.5, 0.5], ...
];
// Oscilador tipo 'sine' + armónico 'triangle' para calidez
// Loop infinito, fadeOut suave al pausar
```

Botón flotante ▶/⏸ siempre visible. Se activa en primer click en cualquier juego.

---

## Deploy (paso a paso para Claude Code)

### Opción A — Netlify Drop (más rápido, sin cuenta de GitHub)
```bash
npm run build          # genera /dist
# Arrastrar la carpeta /dist a netlify.com/drop
# → URL pública en <30 segundos
```

### Opción B — GitHub Pages
```bash
# 1. Crear repo en GitHub
git init && git add . && git commit -m "🎻 feliz cumple thalia"
git remote add origin https://github.com/TU_USUARIO/thalia-bday.git
git push -u origin main

# 2. En GitHub → Settings → Pages → Source: GitHub Actions
# 3. Crear .github/workflows/deploy.yml (incluido abajo)
```

### Opción C — Vercel (recomendado si tienes cuenta)
```bash
npm i -g vercel
vercel --prod
# → URL: https://thalia-bday.vercel.app
```

---

## .github/workflows/deploy.yml
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with: { node-version: 18 }
      - run: npm ci && npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## Contexto del chat para los juegos y textos

Frases / referencias reales para usar en la UI:

| Referencia | Contexto | Usar en |
|-----------|----------|---------|
| "Tamalgué" | JE llamó a Ibagué así porque vendían puro tamal | Easter egg / tooltip |
| "Agua de panela vs Aguapanela" | Discusión larga y divertida | **Juego 2** completo |
| El cholado + Nequi | Él le mandó para el cholado y para invitar a su mamá | Tarjeta de recuerdos |
| "Dos invisitados" | JE dijo que él y el papá de Thalía son hermanos de sentimiento | Tarjeta de recuerdos |
| "Lees libros a la velocidad que yo como buñuelos" | Sobre que devoró el libro en 2 días | Tarjeta de cualidades |
| Violonchelo | Thalía lo toca (no violín — JE se confundió) | Personaje del juego 1 |
| 34°C en París | Ella dijo que hacía calor horrible | Decorado del juego 1 |
| Frijoles de la abuela | La abuela mandó frijoles dulces cuando tuvo COVID | Recuerdo |
| "Soy arrítmico, desrrítmico, inrrítmico, norrítmico" | JE sobre sus clases de piano | Texto cómico |
| "Tengo el perfil para conquistarte" | JE respondiendo a su consejo laboral | Frase de cierre |
| 358 bis rue de Vaugirard 75015 Paris | Su dirección real | Marcador en mapa decorativo |
| "Cumpliendo añossssssssss" | Lo que ella respondió el día de su cumpleaños | Frase del hero |

---

## Comandos para Claude Code

```bash
# Iniciar desde cero
cd thalia-bday
npm create vite@latest . -- --template vanilla
npm install
# Copiar los archivos de src/ según estructura arriba
npm run dev    # localhost:5173

# Build final
npm run build

# Preview del build
npm run preview
```

---

## Checklist de implementación

- [ ] `index.html` — estructura base, meta tags, imports
- [ ] `src/main.js` — inicializar loader, particles, scrollReveal, secciones
- [ ] `src/audio.js` — sintetizador My Way, play/pause/loop
- [ ] `src/particles.js` — canvas bg con partículas doradas
- [ ] `src/utils/confetti.js` — confetti al completar los 3 juegos
- [ ] `src/utils/scrollReveal.js` — IntersectionObserver
- [ ] `src/components/hero.js` — hero section
- [ ] `src/components/qualities.js` — 6 tarjetas de cualidades
- [ ] `src/components/health.js` — sección de salud
- [ ] `src/components/memoryWall.js` — muro de recuerdos del chat
- [ ] `src/components/finalMessage.js` — cierre + firma
- [ ] `src/games/gameManager.js` — orquestador de juegos
- [ ] `src/games/game1-notes.js` — plataformer París
- [ ] `src/games/game2-cello.js` — Simon Says aguapanela
- [ ] `src/games/game3-memory.js` — Memory de recuerdos
- [ ] Deploy a Netlify/Vercel → URL pública

---

*Hecho con ❤️ por Juan Esteban para Thalía · 10 de Junio de 2026 · París, Francia*
