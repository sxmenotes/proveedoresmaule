document.addEventListener('DOMContentLoaded', () => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    if (mobileMenuBtn && mobileNav) {
        const setMenuOpen = open => {
            mobileMenuBtn.classList.toggle('open', open);
            mobileNav.classList.toggle('active', open);
            mobileMenuBtn.setAttribute('aria-expanded', String(open));
            mobileMenuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        };
        mobileMenuBtn.addEventListener('click', () => {
            setMenuOpen(!mobileNav.classList.contains('active'));
        });

        // Close menu when clicking a link
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                setMenuOpen(false);
            });
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                setMenuOpen(false);
                mobileMenuBtn.focus();
            }
        });
        window.matchMedia('(max-width: 1200px)').addEventListener('change', () => setMenuOpen(false));
    }

    // 2. Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: motionQuery.matches ? 'instant' : 'smooth'
                });
            }
        });
    });

    // 3. Fade-in on Scroll Animation
    const fadeElements = document.querySelectorAll('.fade-in-up');

    if ('IntersectionObserver' in window && !window.gsap && !motionQuery.matches) {
        // Only hide elements if observer is supported
        fadeElements.forEach(el => el.classList.add('scroll-hidden', 'scroll-fallback'));

        const observerOptions = {
            root: null,
            rootMargin: '50px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('scroll-hidden');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => {
            observer.observe(el);
        });
    }

    // Si cambia la preferencia, el fallback deja visibles los bloques pendientes.
    motionQuery.addEventListener('change', () => {
        if (motionQuery.matches) fadeElements.forEach(el => el.classList.remove('scroll-hidden'));
    });

    // 4. Testimonios: cambio manual, sin temporizadores ni saltos de altura.
    const carousel = document.querySelector('.testimonial-carousel');
    if (carousel) {
        const slides = [...carousel.querySelectorAll('.testimonial-slide')];
        const counter = document.getElementById('testimonial-count');
        let current = 0;
        const move = direction => {
            const previous = slides[current];
            if (window.gsap) gsap.killTweensOf(previous);
            previous.hidden = true;
            previous.classList.remove('active');
            previous.style.removeProperty('opacity');
            previous.style.removeProperty('transform');
            current = (current + direction + slides.length) % slides.length;
            const next = slides[current];
            next.hidden = false;
            next.classList.add('active');
            counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
            if (window.Anim) Anim.reveal(next, { y: 8, duration: 0.35 });
        };
        carousel.querySelector('.prev').addEventListener('click', () => move(-1));
        carousel.querySelector('.next').addEventListener('click', () => move(1));
    }

    // 5. Un solo cambio de foto a la vez, únicamente con la galería visible.
    const gallery = document.getElementById('live-gallery');
    if (gallery && 'IntersectionObserver' in window) {
        const slots = [...gallery.querySelectorAll('.collage-slot')];
        const allImages = Array.from({ length: 159 }, (_, i) => `assets/gallery/gal-${i + 1}.jpg`);
        const displayed = new Set(slots.map(slot => slot.querySelector('img').getAttribute('src')));
        let inView = false;
        let timer = null;
        let pending = false;
        let slotIndex = 0;
        const active = () => inView && !document.hidden && !motionQuery.matches;
        const schedule = () => {
            clearTimeout(timer);
            timer = null;
            if (active() && !pending) timer = setTimeout(replaceImage, 900);
        };
        const replaceImage = async () => {
            if (!active() || pending || !slots.length) return;
            pending = true;
            const available = allImages.filter(src => !displayed.has(src));
            const src = available[Math.floor(Math.random() * available.length)];
            const slot = slots[slotIndex++ % slots.length];
            const previous = slot.querySelector('img');
            const image = new Image();
            image.alt = 'Encuentro de proveedores y parejas en un evento de la red';
            image.decoding = 'async';
            image.src = src;
            try {
                await image.decode();
                if (!active()) return;
                image.style.opacity = '0';
                slot.appendChild(image);
                displayed.delete(previous.getAttribute('src'));
                displayed.add(src);
                if (window.gsap) {
                    await new Promise(resolve => {
                        gsap.to(image, { opacity: 1, duration: 0.45, ease: 'power1.inOut', onComplete: resolve });
                    });
                } else {
                    image.style.opacity = '1';
                }
                previous.remove();
                image.style.removeProperty('opacity');
            } catch {
                // Una imagen fallida conserva la fotografía anterior y permite otro intento.
            } finally {
                pending = false;
                schedule();
            }
        };
        const observer = new IntersectionObserver(entries => {
            inView = entries[0].isIntersecting;
            schedule();
        }, { threshold: 0 });
        observer.observe(gallery);
        document.addEventListener('visibilitychange', schedule);
        motionQuery.addEventListener('change', schedule);
        window.addEventListener('pagehide', () => clearTimeout(timer));
        window.addEventListener('pageshow', schedule);
    }

    // 6. El video descansa fuera de pantalla y permite pausar o activar el sonido.
    const video = document.getElementById('tardes-video');
    const playButton = document.getElementById('video-play-btn');
    const soundButton = document.getElementById('unmute-btn');
    const muteIcon = document.getElementById('mute-icon');
    if (video && playButton && soundButton) {
        let inView = false;
        let wantsPlayback = !motionQuery.matches;
        const syncPlayback = () => {
            if (inView && !document.hidden && wantsPlayback) video.play().catch(() => {});
            else video.pause();
        };
        const syncButton = () => {
            playButton.textContent = video.paused ? 'Reproducir' : 'Pausar';
            playButton.setAttribute('aria-label', video.paused ? 'Reproducir video' : 'Pausar video');
        };
        video.addEventListener('play', syncButton);
        video.addEventListener('pause', syncButton);
        playButton.addEventListener('click', () => {
            wantsPlayback = video.paused;
            syncPlayback();
        });
        soundButton.addEventListener('click', () => {
            video.muted = !video.muted;
            soundButton.setAttribute('aria-label', video.muted ? 'Activar sonido' : 'Silenciar video');
            soundButton.setAttribute('aria-pressed', String(!video.muted));
            muteIcon.innerHTML = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
                (video.muted
                    ? '<line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>'
                    : '<path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>');
        });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(entries => {
                inView = entries[0].isIntersecting;
                syncPlayback();
            }, { threshold: 0.15 }).observe(video);
        } else {
            inView = true;
            syncPlayback();
        }
        document.addEventListener('visibilitychange', syncPlayback);
        motionQuery.addEventListener('change', () => {
            wantsPlayback = !motionQuery.matches;
            syncPlayback();
        });
        window.addEventListener('pagehide', () => video.pause());
        window.addEventListener('pageshow', syncPlayback);
    }
});
