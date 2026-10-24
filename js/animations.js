/* Animaciones globales con GSAP */
(function () {
  if (!window.gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'power3.out';

  /* API usada por otras páginas (muestrario, modal) */
  window.Anim = {
    reduce,
    // Entrada escalonada de elementos recién renderizados
    reveal(targets, opts = {}) {
      const els = gsap.utils.toArray(targets);
      if (!els.length) return;
      gsap.killTweensOf(els);
      if (reduce) { gsap.set(els, { clearProps: 'all' }); return; }
      gsap.fromTo(els,
        { opacity: 0, y: opts.y ?? 36, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: opts.duration ?? 0.8,
          ease: EASE,
          stagger: { each: opts.stagger ?? 0.07, from: 'start' },
          clearProps: 'transform,opacity', // devuelve el control al hover en CSS
          overwrite: true
        });
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    /* 1. Elementos .fade-in-up: aparecen suavemente al hacer scroll */
    const fades = gsap.utils.toArray('.fade-in-up').filter(el => !el.matches('#rubros .rubro-card, .whatsapp-float'));
    gsap.utils.toArray('.fade-in-up').forEach(el => { el.style.transition = 'none'; });
    if (!reduce && window.ScrollTrigger) {
      gsap.set(fades, { opacity: 0, y: 40 });
      ScrollTrigger.batch(fades, {
        start: 'top 92%',
        once: true,
        onEnter: batch => gsap.to(batch, {
          opacity: 1, y: 0, duration: 1, ease: EASE,
          stagger: 0.12, overwrite: true, clearProps: 'transform,opacity'
        })
      });
    } else {
      gsap.set(fades, { clearProps: 'all' });
    }
    if (reduce) return;

    /* 3. Hero de la landing: textos en cascada + parallax suave de la foto */
    const heroText = document.querySelector('#inicio .grid-hero > div:first-child');
    if (heroText) {
      gsap.from(heroText.children, {
        y: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.14, delay: 0.3, clearProps: 'transform,opacity'
      });
      const heroImg = document.querySelector('#inicio img');
      if (heroImg && window.ScrollTrigger) {
        gsap.from(heroImg, { scale: 1.12, duration: 1.8, ease: 'power2.out' });
        gsap.to(heroImg, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true }
        });
      }
    }

    /* 4. Tarjetas de rubros (landing): entrada escalonada por fila */
    if (window.ScrollTrigger) {
      const cards = gsap.utils.toArray('#rubros .rubro-card');
      if (cards.length) {
        cards.forEach(c => { c.style.transitionDelay = '0s'; });
        ScrollTrigger.batch(cards, {
          start: 'top 90%', once: true,
          onEnter: b => gsap.fromTo(b,
            { opacity: 0, y: 50, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: EASE, stagger: 0.12, overwrite: true, clearProps: 'transform,opacity' })
        });
      }

      /* Títulos de sección */
      gsap.utils.toArray('section h2').forEach(h => {
        gsap.from(h, {
          y: 30, opacity: 0, duration: 1, ease: EASE, clearProps: 'transform,opacity',
          scrollTrigger: { trigger: h, start: 'top 90%', once: true }
        });
      });

      /* Galería: aparición escalonada del mosaico */
      const slots = gsap.utils.toArray('.collage-slot');
      if (slots.length) {
        gsap.from(slots, {
          opacity: 0, scale: 0.92, duration: 0.8, ease: EASE, stagger: 0.08, clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#live-gallery', start: 'top 85%', once: true }
        });
      }
    }

    /* 6. Botón flotante de WhatsApp: entrada con rebote leve */
    gsap.from('.whatsapp-float', { scale: 0, duration: 0.8, ease: 'back.out(1.8)', delay: 1.2, clearProps: 'transform' });

    /* 7. Botones: micro-interacción magnética suave */
    if (window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });
        btn.addEventListener('mousemove', e => {
          const r = btn.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.15);
          yTo((e.clientY - r.top - r.height / 2) * 0.25);
        });
        btn.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
      });
    }
  });
})();
