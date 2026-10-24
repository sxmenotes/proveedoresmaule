// 0. Force scroll to top on reload
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.onload = function() {
  setTimeout(function() {
    window.scrollTo(0, 0);
  }, 10);
};

document.addEventListener('DOMContentLoaded', () => {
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
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Fade-in on Scroll Animation
    const fadeElements = document.querySelectorAll('.fade-in-up');

    if ('IntersectionObserver' in window && !window.gsap) {
        // Only hide elements if observer is supported
        fadeElements.forEach(el => el.classList.add('scroll-hidden'));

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

    // 4. Form Validation Simulation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            // Basic frontend validation
            const name = document.getElementById('name').value.trim();
            const type = document.getElementById('type').value;
            const message = document.getElementById('message').value.trim();

            if (!name || !type || !message) {
                alert('Por favor, completa todos los campos requeridos.');
                return;
            }

            // Simulate sending
            btn.textContent = 'Enviando...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Mensaje Enviado';
                btn.style.backgroundColor = '#3F5138';
                btn.style.color = '#fff';
                btn.style.opacity = '1';

                // Note: The prompt requires us to simulate the send or use mailto, and leave a note.
                // We're simulating success here for the demo.
                alert('Gracias por tu mensaje. Nos contactaremos pronto.\n\n(Nota Técnica: Esta es una simulación del envío. En producción, este formulario debe conectarse a un servicio real.)');

                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 5. Dynamic Live Gallery (Mosaico Vivo)
    const galleryContainer = document.getElementById('live-gallery');
    if (galleryContainer) {
        const totalImages = 159;
        const totalSlots = 10;

        // Generate array of image paths
        const allImages = Array.from({length: totalImages}, (_, i) => `assets/gallery/gal-${i+1}.jpg`);

        // Track currently displayed images to avoid duplicates
        let displayedImages = new Set();

        // Initialize the first 10 images (since HTML already has gal-1 to gal-10)
        for (let i = 0; i < totalSlots; i++) {
            displayedImages.add(allImages[i]);
        }

        const getRandomImage = () => {
            const available = allImages.filter(img => !displayedImages.has(img));
            if (available.length === 0) return null;
            const randomIndex = Math.floor(Math.random() * available.length);
            return available[randomIndex];
        };

        // Setup intervals for each slot
        for (let i = 0; i < totalSlots; i++) {
            const slot = document.getElementById(`slot-${i}`);
            if (!slot) continue;

            // Random interval between 2500ms and 4500ms for each slot
            const interval = 2500 + Math.random() * 2000;

            setInterval(() => {
                // Find the current top-most visible image
                const images = slot.querySelectorAll('img');
                const oldImg = images[images.length - 1];
                const oldSrc = oldImg ? oldImg.getAttribute('src') : null;

                const newSrc = getRandomImage();
                if (!newSrc) return;

                // Update tracking
                if (oldSrc) displayedImages.delete(oldSrc);
                displayedImages.add(newSrc);

                // Create new image for cross-fade
                const newImg = document.createElement('img');
                newImg.src = newSrc;
                newImg.alt = "Evento";
                newImg.style.opacity = '0';

                slot.appendChild(newImg);

                // Trigger reflow to ensure transition runs
                void newImg.offsetWidth;

                // Fade in
                newImg.style.opacity = '1';

                // Cleanup: Remove all but the newest image after transition completes
                setTimeout(() => {
                    const currentImages = slot.querySelectorAll('img');
                    if (currentImages.length > 1) {
                        for (let j = 0; j < currentImages.length - 1; j++) {
                            currentImages[j].remove();
                        }
                    }
                }, 1000); // 1s matches the CSS transition time

            }, interval);
        }
    }
    // 6. Tardes de Novios Video Control
    const video = document.getElementById('tardes-video');
    const unmuteBtn = document.getElementById('unmute-btn');
    const muteIcon = document.getElementById('mute-icon');

    if (video && unmuteBtn) {
        unmuteBtn.addEventListener('click', () => {
            if (video.muted) {
                video.muted = false;
                // Icono de volumen activo
                muteIcon.innerHTML = `
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                `;
            } else {
                video.muted = true;
                // Icono de mute
                muteIcon.innerHTML = `
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                    <line x1="23" y1="9" x2="17" y2="15"></line>
                    <line x1="17" y1="9" x2="23" y2="15"></line>
                `;
            }
        });
    }
});
