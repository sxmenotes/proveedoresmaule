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
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('open');
            mobileNav.classList.toggle('active');
        });

        // Close menu when clicking a link
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('open');
                mobileNav.classList.remove('active');
            });
        });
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
    
    if ('IntersectionObserver' in window) {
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
        const totalImages = 75;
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
    // 6. Tardes de Novios Fader
    const eventosFader = document.getElementById('eventos-fader');
    if (eventosFader) {
        const eventosImages = [
            'assets/gallery/gal-15.jpg', 'assets/gallery/gal-22.jpg', 'assets/gallery/gal-33.jpg',
            'assets/gallery/gal-45.jpg', 'assets/gallery/gal-50.jpg', 'assets/gallery/gal-58.jpg',
            'assets/gallery/gal-62.jpg', 'assets/gallery/gal-68.jpg', 'assets/gallery/gal-70.jpg',
            'assets/gallery/gal-72.jpg'
        ];
        
        let currentIndex = 0;
        
        setInterval(() => {
            currentIndex = (currentIndex + 1) % eventosImages.length;
            const newSrc = eventosImages[currentIndex];
            
            const newImg = document.createElement('img');
            newImg.src = newSrc;
            newImg.alt = "Tardes de Novios";
            newImg.style.width = '100%';
            newImg.style.height = '100%';
            newImg.style.objectFit = 'cover';
            newImg.style.position = 'absolute';
            newImg.style.top = '0';
            newImg.style.left = '0';
            newImg.style.opacity = '0';
            newImg.style.transition = 'opacity 1s ease-in-out';
            
            eventosFader.appendChild(newImg);
            
            void newImg.offsetWidth;
            newImg.style.opacity = '1';
            
            setTimeout(() => {
                const currentImages = eventosFader.querySelectorAll('img');
                if (currentImages.length > 1) {
                    for (let j = 0; j < currentImages.length - 1; j++) {
                        currentImages[j].remove();
                    }
                }
            }, 1000);
        }, 3500);
    }
});
