// Revela elementos con .reveal cuando entran al viewport.

export function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  );

  els.forEach((el) => io.observe(el));
}

// Permite registrar elementos creados despues (p.ej. al revelar el final).
export function observeReveal(el) {
  if (!el) return;
  requestAnimationFrame(() => el.classList.add('visible'));
}
