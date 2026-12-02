document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('pv-container');
  const searchEl = document.getElementById('pv-search');
  const sortEl = document.getElementById('pv-sort');
  const emptyEl = document.getElementById('pv-empty');
  const viewHome = document.getElementById('pv-view-home');
  const viewRubro = document.getElementById('pv-view-rubro');
  const homeGrid = document.getElementById('pv-rubros-grid');
  if (!container) return;

  const state = { rubro: null, q: '', orden: 'az' };

  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = n => n.replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

  const ICONS = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785a9.87 9.87 0 01-5.031-1.378l-3.741.982.998-3.648a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 5.45 0 9.885 4.434 9.882 9.884-.003 5.45-4.437 9.884-9.886 9.884"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'
  };

  document.querySelector('.pv-search').insertAdjacentHTML('afterbegin', ICONS.search);

  const matches = p => {
    if (p.rubro !== state.rubro) return false;
    if (state.q) return norm(`${p.nombre} ${p.desc}`).includes(norm(state.q));
    return true;
  };

  const servicesList = (p, title) => {
    const s = (p.servicios || []).slice(0, 5);
    if (!s.length) return '';
    return `<div class="pv-services">${title ? `<span class="label-sm">${title}</span>` : ''}<ul>${s.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  };

  const card = p => {
    const photo = p.imagen || (p.fotos && p.fotos[0]);
    const cover = photo
      ? `<img src="${esc(photo)}" alt="${esc(p.nombre)}" loading="lazy">`
      : `<span class="pv-initials">${esc(initials(p.nombre))}</span>`;
    return `<article class="pv-card" data-idx="${PROVEEDORES.indexOf(p)}" tabindex="0" role="button" aria-label="Abrir vitrina de ${esc(p.nombre)}">
      <div class="pv-cover">${cover}</div>
      <div class="pv-body">
        <h3>${esc(p.nombre)}</h3>
        <p>${esc(p.desc)}</p>
        <span class="btn-primary pv-card-cta">Abrir vitrina <span aria-hidden="true">&rarr;</span></span>
      </div>
    </article>`;
  };

  const count = id => PROVEEDORES.filter(p => p.rubro === id).length;

  const rubroCard = r => {
    const n = count(r.id);
    if (!n) {
      return `<article class="rubro-card pv-rubro-card is-soon" aria-label="${esc(r.nombre)} — Muy pronto">
        <div class="rubro-image">
          <img src="${esc(r.img)}" alt="${esc(r.nombre)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
          <div class="pv-rubro-veil">
            <span class="pv-soon-badge">✦ Muy pronto</span>
            <p class="pv-soon-text">Preparando nuevas vitrinas de este rubro</p>
          </div>
        </div>
        <div class="rubro-content">
          <svg class="rubro-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="${r.icon}"/></svg>
          <h3 class="rubro-title">${esc(r.nombre)}</h3>
          <p class="rubro-desc">${esc(r.desc)}</p>
          <a class="label-sm pv-rubro-soon-link" href="https://www.instagram.com/proveedores_delmaule/" target="_blank" rel="noopener">
            ${ICONS.ig} ¡Atentos a nuestras redes! <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </article>`;
    }
    return `<a class="rubro-card pv-rubro-card" href="#${r.id}">
      <div class="rubro-image"><img src="${esc(r.img)}" alt="${esc(r.nombre)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;"></div>
      <div class="rubro-content">
        <svg class="rubro-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="${r.icon}"/></svg>
        <h3 class="rubro-title">${esc(r.nombre)}</h3>
        <p class="rubro-desc">${esc(r.desc)}</p>
        <span class="label-sm pv-rubro-count">${n} ${n === 1 ? 'proveedor disponible' : 'proveedores disponibles'} <span aria-hidden="true">&rarr;</span></span>
      </div>
    </a>`;
  };

  const revealView = (filterOnly = false) => {
    if (!window.Anim) return;
    const view = state.rubro ? viewRubro : viewHome;
    const heading = filterOnly ? [] : [...view.querySelector('.pv-hero').children];
    const cards = state.rubro ? container.querySelectorAll('.pv-card') : homeGrid.children;
    Anim.reveal([...heading, ...cards], { y: 12, duration: 0.55, stagger: 0.04 });
  };

  const render = (animate = false, filterOnly = false) => {
    const rubro = RUBROS.find(r => r.id === state.rubro);
    viewHome.hidden = !!rubro;
    viewRubro.hidden = !rubro;
    document.title = (rubro ? rubro.nombre + ' | ' : 'Guía de Proveedores | ') + 'Red de Proveedores del Maule';

    if (!rubro) {
      homeGrid.innerHTML = RUBROS.map(rubroCard).join('');
      if (animate) revealView();
      return;
    }

    document.getElementById('pv-rubro-title').textContent = rubro.nombre;
    document.getElementById('pv-rubro-desc').textContent = rubro.desc;

    const totalInRubro = count(rubro.id);
    const dir = state.orden === 'za' ? -1 : 1;
    const filtered = PROVEEDORES.filter(matches)
      .sort((a, b) => {
        if (!!a.destacado !== !!b.destacado) return a.destacado ? -1 : 1;
        return dir * a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' });
      });
    document.getElementById('pv-result-count').textContent =
      `${filtered.length} ${filtered.length === 1 ? 'proveedor' : 'proveedores'}`;
    container.innerHTML = filtered.length ? `<div class="pv-grid">${filtered.map(card).join('')}</div>` : '';

    if (!totalInRubro) {
      emptyEl.innerHTML = `<h3>Muy pronto en este rubro</h3>
        <p style="opacity: 0.85; max-width: 480px; margin: 0 auto 24px;">Estamos preparando las vitrinas de nuestros profesionales certificados en esta categoría. ¡Síguenos en Instagram para enterarte de cada incorporación!</p>
        <a class="btn-primary" href="https://www.instagram.com/proveedores_delmaule/" target="_blank" rel="noopener">Seguir @proveedores_delmaule ↗</a>`;
      emptyEl.style.display = 'block';
    } else {
      emptyEl.innerHTML = `<h3>No encontramos proveedores con ese criterio</h3>
        <p style="opacity: 0.8; margin-bottom: 24px;">Prueba con otra búsqueda.</p>
        <button class="btn-secondary" id="pv-reset">Limpiar filtros</button>`;
      emptyEl.style.display = filtered.length ? 'none' : 'block';
      const resetBtn = document.getElementById('pv-reset');
      if (resetBtn) {
        resetBtn.onclick = () => {
          state.q = ''; state.orden = 'az';
          searchEl.value = ''; sortEl.value = 'az';
          render(true, true);
        };
      }
    }

    if (animate) revealView(filterOnly);
  };

  searchEl.addEventListener('input', e => { state.q = e.target.value.trim(); render(); });
  sortEl.addEventListener('change', e => { state.orden = e.target.value; render(true, true); });

  // ---------- Modal de proveedor ----------
  const modal = document.getElementById('pv-modal');
  const mBody = document.getElementById('pv-modal-body');
  let lastFocus = null;

  const contactLinks = p => {
    // Plantilla común para todos los proveedores actuales y los que se incorporen.
    const whatsappMessage = `¡Hola, ${p.nombre}! Vi su trabajo en la vitrina de la Red de Proveedores del Maule y me gustaría conocer más sobre sus servicios y solicitar una cotización para mi evento. ¿Podrían ayudarme? ¡Muchas gracias!`;
    const waBtn = p.whatsapp
      ? `<a class="btn-primary pv-btn-wa" href="https://wa.me/${esc(p.whatsapp)}?text=${encodeURIComponent(whatsappMessage)}" target="_blank" rel="noopener">${ICONS.wa}Cotizar por WhatsApp</a>`
      : '';
    const icons = [];
    if (p.instagram) icons.push(`<a class="pv-icon-btn" href="https://www.instagram.com/${esc(p.instagram)}/" target="_blank" rel="noopener" aria-label="Instagram de ${esc(p.nombre)}" title="Instagram">${ICONS.ig}</a>`);
    if (p.facebook) icons.push(`<a class="pv-icon-btn" href="${esc(p.facebook)}" target="_blank" rel="noopener" aria-label="Facebook de ${esc(p.nombre)}" title="Facebook">${ICONS.fb}</a>`);
    if (p.tiktok) icons.push(`<a class="pv-icon-btn" href="${esc(p.tiktok)}" target="_blank" rel="noopener" aria-label="TikTok de ${esc(p.nombre)}" title="TikTok">${ICONS.tt}</a>`);
    if (p.web) icons.push(`<a class="pv-icon-btn" href="${esc(p.web)}" target="_blank" rel="noopener" aria-label="Sitio web de ${esc(p.nombre)}" title="Sitio web">${ICONS.web}</a>`);
    if (p.email) icons.push(`<a class="pv-icon-btn" href="mailto:${esc(p.email)}" aria-label="Enviar correo a ${esc(p.nombre)}" title="Correo electrónico">${ICONS.mail}</a>`);
    const iconsRow = icons.length ? `<div class="pv-social-icons">${icons.join('')}</div>` : '';
    return `${waBtn}${iconsRow}`;
  };

  const formatParagraphs = text => {
    return String(text || '')
      .split(/\n{2,}/)
      .map(block => block.trim())
      .filter(Boolean)
      .map(block => `<p class="pv-desc-p">${esc(block)}</p>`)
      .join('');
  };

  const openModal = p => {
    const rubro = RUBROS.find(r => r.id === p.rubro) || {};
    const fotos = (p.fotos || []).slice(0, 10);
    const slider = fotos.length ? `<div class="pv-slider">
        <div class="pv-track" id="pv-track">${fotos.map((f, i) => `<div class="pv-slide" style="--slide-bg: url('${esc(new URL(f, document.baseURI).href.replace(/'/g, '%27'))}')"><img src="${esc(f)}" alt="${esc(p.nombre)} - foto ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}"></div>`).join('')}</div>
        ${fotos.length > 1 ? `<button class="pv-arrow prev" aria-label="Foto anterior">&#8249;</button><button class="pv-arrow next" aria-label="Foto siguiente">&#8250;</button>
        <div class="pv-dots">${fotos.map((_, i) => `<span class="pv-dot${i ? '' : ' active'}"></span>`).join('')}</div>` : ''}
      </div>` : `<div class="pv-slider pv-slider-empty"><span class="pv-initials">${esc(initials(p.nombre))}</span></div>`;
    mBody.innerHTML = `${slider}
      <div class="pv-info">
        <span class="label-sm" style="color: var(--color-primary);">${esc(rubro.nombre)}</span>
        <h2 id="pv-modal-title">${esc(p.nombre)}</h2>
        <div class="pv-desc-long">${formatParagraphs(p.descLarga || p.desc)}</div>
        ${servicesList(p, 'Servicios destacados')}
        <div class="pv-modal-actions">${contactLinks(p)}</div>
      </div>`;

    const track = document.getElementById('pv-track');
    if (track && fotos.length > 1) {
      const dots = mBody.querySelectorAll('.pv-dot');
      const go = d => {
        const w = track.clientWidth;
        const i = Math.max(0, Math.min(fotos.length - 1, Math.round(track.scrollLeft / w) + d));
        if (window.gsap) {
          track.style.scrollSnapType = 'none';
          gsap.to(track, { scrollLeft: i * w, duration: 0.7, ease: 'power3.inOut', overwrite: true,
            onComplete: () => { track.style.scrollSnapType = ''; } });
        } else {
          track.scrollTo({ left: i * w, behavior: 'smooth' });
        }
      };
      mBody.querySelector('.prev').onclick = () => go(-1);
      mBody.querySelector('.next').onclick = () => go(1);
      track.addEventListener('scroll', () => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((d, k) => d.classList.toggle('active', k === i));
      }, { passive: true });
    }

    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.pv-close').focus();

    const mCard = modal.querySelector('.pv-modal-card');
    if (window.gsap && !(window.Anim && Anim.reduce)) {
      const mobile = window.matchMedia('(max-width: 768px)').matches;
      gsap.killTweensOf([modal, mCard, '.pv-info > *', '.pv-slide']);
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.35 })
        .fromTo(mCard, mobile ? { yPercent: 100 } : { y: 50, scale: 0.95, opacity: 0 },
          mobile ? { yPercent: 0, duration: 0.6, clearProps: 'transform' } : { y: 0, scale: 1, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' }, 0)
        .from('.pv-slider', { scale: 1.08, duration: 1.1, clearProps: 'transform' }, 0.05)
        .from('.pv-info > *', { y: 22, opacity: 0, duration: 0.6, stagger: 0.07, clearProps: 'transform,opacity' }, 0.2);
    }
  };

  const closeModal = () => {
    document.body.style.overflow = '';
    const mCard = modal.querySelector('.pv-modal-card');
    const done = () => { modal.hidden = true; gsap.set([modal, mCard], { clearProps: 'all' }); };
    if (window.gsap && !(window.Anim && Anim.reduce)) {
      const mobile = window.matchMedia('(max-width: 768px)').matches;
      gsap.killTweensOf([modal, mCard, '.pv-info > *', '.pv-slider']);
      gsap.timeline({ onComplete: done, defaults: { ease: 'power2.in' } })
        .to(mCard, mobile ? { yPercent: 100, duration: 0.4 } : { y: 30, scale: 0.97, opacity: 0, duration: 0.3 }, 0)
        .to(modal, { opacity: 0, duration: 0.35 }, 0.05);
    } else {
      modal.hidden = true;
    }
    if (lastFocus) lastFocus.focus();
  };

  container.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const c = e.target.closest('.pv-card');
    if (c) openModal(PROVEEDORES[c.dataset.idx]);
  });
  container.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('pv-card')) {
      e.preventDefault();
      openModal(PROVEEDORES[e.target.dataset.idx]);
    }
  });
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('.pv-close')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    const track = document.getElementById('pv-track');
    if (track && e.key === 'ArrowRight') mBody.querySelector('.next')?.click();
    if (track && e.key === 'ArrowLeft') mBody.querySelector('.prev')?.click();
  });

  // Los hashes identifican vistas, no anclas que deban desplazar el documento.
  // Evitar la restauración automática al recorrer las vistas con Atrás/Adelante.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const route = (focusHeading = false) => {
    const hash = location.hash.slice(1);
    const r = RUBROS.find(x => x.id === hash);
    state.rubro = r ? r.id : null;
    state.q = ''; state.orden = 'az';
    searchEl.value = ''; sortEl.value = 'az';

    // Cambiar el contenido y colocar la vista antes de iniciar su entrada.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    render();
    const view = r ? viewRubro : viewHome;
    if (focusHeading) view.querySelector('h1').focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    revealView();
  };

  document.addEventListener('click', event => {
    const link = event.target.closest('a.pv-rubro-card[href^="#"], a.pv-back');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(link.href);
    if (url.hash !== location.hash) history.pushState(null, '', url);
    route(true);
  });
  window.addEventListener('hashchange', () => route(true));
  route();
});
