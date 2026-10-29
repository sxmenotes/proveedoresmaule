/* Entradas editoriales. Cada elemento tiene una sola animación de aparición. */
(function () {
  if (!window.gsap) return;
  const { gsap, ScrollTrigger } = window;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dynamicTargets = new Set();
  const ease = 'power2.out';

  // API compartida por las vistas y fichas generadas de la vitrina.
  window.Anim = {
    get reduce() { return motionQuery.matches; },
    reveal(targets, opts = {}) {
      const elements = gsap.utils.toArray(targets);
      if (!elements.length) return;
      gsap.killTweensOf(elements);
      if (motionQuery.matches) {
        gsap.set(elements, { clearProps: 'transform,opacity,transition' });
        return;
      }
      elements.forEach(el => dynamicTargets.add(el));
      gsap.set(elements, { transition: 'none' });
      return gsap.fromTo(elements, { opacity: 0, y: opts.y ?? 20 }, {
        opacity: 1, y: 0, duration: opts.duration ?? 0.6, ease,
        stagger: { amount: Math.min(0.3, elements.length * (opts.stagger ?? 0.06)) },
        overwrite: 'auto', clearProps: 'transform,opacity,transition',
        onComplete: () => elements.forEach(el => dynamicTargets.delete(el))
      });
    }
  };
  motionQuery.addEventListener('change', () => {
    if (!motionQuery.matches) return;
    const elements = [...dynamicTargets];
    gsap.killTweensOf(elements);
    gsap.set(elements, { clearProps: 'transform,opacity,transition' });
    dynamicTargets.clear();
  });

  document.addEventListener('DOMContentLoaded', () => {
    const seen = new WeakSet();
    let heroPlayed = false;
    let whatsappPlayed = false;
    const media = gsap.matchMedia();
    media.add({
      desktop: '(min-width: 901px)',
      mobile: '(max-width: 900px)',
      reduce: '(prefers-reduced-motion: reduce)'
    }, context => {
      if (context.conditions.reduce) return;
      const distance = context.conditions.desktop ? 24 : 16;
      const hero = gsap.utils.toArray('.hero-copy > *, .hero-media');
      if (hero.length && !heroPlayed) {
        heroPlayed = true;
        gsap.from(hero, {
          opacity: 0, y: distance, duration: 0.75, ease,
          stagger: 0.08, clearProps: 'transform,opacity'
        });
      }

      // No se animan simultáneamente un contenedor y sus descendientes.
      const candidates = gsap.utils.toArray('.fade-in-up').filter(el =>
        !el.matches('.whatsapp-float, #pv-view-home .pv-hero') && !el.closest('.hero-section') &&
        !el.parentElement.closest('.fade-in-up') && !seen.has(el)
      );
      if (ScrollTrigger && candidates.length) {
        gsap.set(candidates, { opacity: 0, y: distance });
        const enter = batch => {
          batch.forEach(el => seen.add(el));
          gsap.to(batch, {
            opacity: 1, y: 0, duration: 0.65, ease,
            stagger: { amount: Math.min(0.28, batch.length * 0.07) },
            overwrite: 'auto', clearProps: 'transform,opacity'
          });
        };
        ScrollTrigger.batch(candidates, {
          start: 'top 94%', once: true, interval: 0.08,
          onEnter: enter, onEnterBack: enter
        });
      }
      const whatsapp = document.querySelector('.whatsapp-float');
      if (whatsapp && !whatsappPlayed) {
        whatsappPlayed = true;
        gsap.from(whatsapp, { opacity: 0, y: 12, duration: 0.5, delay: 0.3, ease, clearProps: 'transform,opacity' });
      }
    });

    // Fuentes e imágenes pueden cambiar las posiciones de inicio del scroll.
    if (ScrollTrigger) {
      if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
      if (document.readyState === 'complete') ScrollTrigger.refresh();
      else window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    }
  });
})();
