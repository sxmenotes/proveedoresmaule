# Red de Proveedores del Maule — Plataforma Oficial & Guía de Proveedores

Sitio web institucional y **Guía de Proveedores (Vitrina Virtual)** oficial de la **Red de Proveedores del Maule**, la primera asociación gremial de profesionales del rubro de bodas, matrimonios y eventos de la Región del Maule, Chile.

🌐 **Producción:** [https://www.redproveedoresdelmaule.cl/](https://www.redproveedoresdelmaule.cl/)  
📸 **Instagram oficial:** [@proveedores_delmaule](https://www.instagram.com/proveedores_delmaule/)

---

## 1. Propósito del Proyecto

El proyecto conecta de forma directa —sin intermediarios y bajo un sello de calidad certificada— a parejas y organizadores de celebraciones con empresas locales del Maule. Su arquitectura combina dos experiencias complementarias:

1. **Landing Institucional Editorial (`index.html`):** Presenta el propósito gremial de la red, su historia y liderazgo, la feria expositiva **«Tardes de Novios»**, una galería viva de eventos reales, testimonios de novios, feed de Instagram en tiempo real y canales de contacto directo.
2. **Guía de Proveedores (`proveedores.html`):** Un directorio interactivo y curado donde los visitantes exploran los **9 rubros oficiales** de una celebración, filtran en tiempo real, previsualizan cada marca y abren su **vitrina modal** con carrusel fotográfico, historia, listado de servicios y contacto directo vía WhatsApp y redes sociales.

---

## 2. Sistema de Diseño: *«Exhale Maule»*

El lenguaje visual responde al sistema de diseño editorial **«Exhale Maule»** (documentado en [`DESIGN.md`](DESIGN.md)), concebido como una revista nupcial impresa: luminosa, cálida, orgánica y libre de saturación visual.

| Token CSS | Valor | Rol Visual |
| :--- | :--- | :--- |
| `--color-bg` | `#FBF9F5` | Alabastro cálido — lienzo principal del sitio |
| `--color-surface` | `#F4EFEA` | Arena suave — tarjetas, banners y contenedores secundarios |
| `--color-primary` | `#9E7B66` | Terracota / Taupe — acentos editoriales, etiquetas y bordes |
| `--color-secondary` | `#D4AF37` | Champagne — destellos sutiles y detalles de distinción |
| `--color-neutral` | `#2C2623` | Carbón — tipografía principal y botones primarios |
| `--color-neutral-light` | `#6E655F` | Piedra — textos descriptivos y metadatos |

- **Tipografía de titulares (`--font-heading`):** *Cormorant Garamond* (Serif editorial con énfasis en cursivas expresivas).
- **Tipografía de lectura e interfaz (`--font-body`):** *Montserrat* (Sans-serif geométrica limpia para cuerpo, etiquetas y botones).

---

## 3. Arquitectura del Proyecto

El sitio está construido íntegramente con **HTML5 semántico, CSS3 moderno (Custom Properties, Grid, Flexbox) y JavaScript Vanilla (ES6+)**, sin dependencias de compilación (*zero-build*) para garantizar máxima velocidad de carga, longevidad y facilidad de mantenimiento.

```text
.
├── index.html                  # Landing institucional con 7 secciones editoriales
├── proveedores.html            # Guía de Proveedores (Vitrina Virtual interactiva)
├── en-construccion.html        # Pantalla temporal de mantenimiento (uso opcional)
├── DESIGN.md                   # Especificación completa del sistema de diseño "Exhale Maule"
├── README.md                   # Documentación general y guía de mantenimiento
├── sitemap.xml                 # Mapa XML para indexación en motores de búsqueda
├── robots.txt                  # Reglas para rastreadores web
├── css/
│   ├── styles.css              # Variables globales, reset, tipografía, navbar y componentes base
│   ├── landing.css             # Composición editorial de la portada y responsividad móvil
│   └── proveedores.css         # Estilos de la Guía de Proveedores, tarjetas, filtros y modal
├── js/
│   ├── main.js                 # Navbar móvil, carrusel de testimonios, galería viva y control de video
│   ├── animations.js           # Motor de animaciones con GSAP + ScrollTrigger y soporte a11y
│   ├── proveedores-data.js     # Base de datos declarativa de RUBROS y PROVEEDORES
│   ├── proveedores.js          # Lógica de filtrado, búsqueda, URL params, tarjetas y vitrina modal
│   └── construction-gate.js    # Interruptor opcional para redirigir la vitrina a mantenimiento
└── assets/
    ├── gallery/                # Fotografías reales de encuentros y ferias de la red (gal-1 .. gal-79)
    ├── proveedores/
    │   └── fotos/              # Fotografías optimizadas de cada proveedor (portadas, galerías y logos)
    ├── tarde_de_novios.mp4     # Registro audiovisual de Expobodas / Tardes de Novios
    └── ...                     # Logotipos, íconos y portadas de rubros
```

---

## 4. Guía de Proveedores (`proveedores.html`)

### 4.1. Los 9 Rubros Oficiales (`RUBROS`)
Definidos en [`js/proveedores-data.js`](js/proveedores-data.js):

1. **`infraestructura`** — *Producción, Locaciones e Implementación*: Centros de eventos, viñedos, producción integral, *wedding planners* y arriendo de carpas y mobiliario.
2. **`moda`** — *Moda, Estética y Joyería*: Alta costura, arriendo de vestidos, orfebrería en argollas, estilismo y experiencias de joyería en vivo.
3. **`produccion`** — *Música en vivo y Producción Técnica*: Música en vivo para la ceremonia, cóctel y recepción, amplificación, iluminación perimetral y pistas LED.
4. **`audiovisual`** — *Registro Audiovisual*: Fotografía documental, fotorreportaje artístico, videografía cinematográfica y tomas aéreas.
5. **`diseno`** — *Diseño y Ambientación*: Diseño floral de autor, ambientación de ceremonias/salones y papelería fina para bodas.
6. **`gastronomia`** — *Gastronomía y Vitivinicultura*: Banquetería de alta gama, barras móviles de coctelería premium y viñedos locales.
7. **`traslados`** — *Autos y Traslados*: Vehículos clásicos, modernos y transporte de etiqueta para los novios.
8. **`animacion`** — *Animación y Entretenimiento*: Shows de carnaval y batucada en vivo, cabinas fotográficas, plataformas 360 y dinámicas interactivas.
9. **`ceremonias`** — *Ceremonias Simbólicas*: Maestros de ceremonia, oficios personalizados y rituales significativos.

> **Estado automático «✦ Muy pronto»:** Cualquier rubro que aún tenga `0` proveedores registrados en `PROVEEDORES` se muestra automáticamente con un velo translúcido editorial (`.pv-rubro-card.is-soon`) indicando *«✦ Muy pronto»*, sin requerir configuración manual. En cuanto se agrega el primer proveedor a ese rubro, la tarjeta se desbloquea sola.

### 4.2. Proveedores Activos Actualmente
| Proveedor | Rubro (`id`) | Especialidad Principal |
| :--- | :--- | :--- |
| **Agencia de Bodas** | `infraestructura` | *Wedding Planner*, coordinación del gran día, ceremonias simbólicas, asistente de novia y niñera de bodas |
| **Centro de Eventos Olimpo** | `infraestructura` | Tres salones versátiles, amplias áreas verdes, Apart Hotel, gastronomía, ambientación, jefa de protocolo y *wedding planner* |
| **Entre platos y Momentos** | `infraestructura` | Organización y producción integral de eventos, banquetería y arriendo de mobiliario y vajilla |
| **ANTü enfermería integral** | `moda` | Estación de *Piercing Party* en vivo con perforación humanizada y enfoque clínico |
| **Aurus Joyería** | `moda` | Línea NOVIOS AURUS para elección de argollas, red de 76 tiendas en Chile, lingotes y monedas de oro |
| **CeleDress** | `moda` | Moda circular: arriendo de vestidos de fiesta y novia civil (XS a XXL), accesorios y colorimetría |
| **CMora Estilista** | `moda` | Estilista profesional a domicilio con más de 10 años de experiencia: peinados, maquillaje, uñas y coloración |
| **Relojería y Joyería Neny** | `moda` | Argollas de matrimonio, anillos de compromiso, ilusiones, joyas finas y relojería |
| **Torrealba joyas** | `moda` | Orfebrería y alta joyería: argollas de matrimonio, anillos de compromiso, clases y talleres de joyería |
| **Víctor saxofonista** | `produccion` | Saxofonista profesional en vivo para matrimonios, ceremonias, cócteles, recepciones y celebraciones |
| **Cristián Devia Fotografía** | `audiovisual` | Fotografía, video, Dron y Photobook para matrimonios de alto perfil, ganador del Wedding Award |
| **Edo Gonzalez** | `audiovisual` | Fotografía documental de bodas sin poses forzadas, pre-boda y post-boda |
| **KR Fotografía** | `audiovisual` | Fotografía documental de bodas con más de 10 años de experiencia y paquetes Full Boda, Premium y Civil |
| **BEZUVA** | `diseno` | Diseño y elaboración de invitaciones, souvenirs, recuerdos personalizados y detalles especiales |
| **Kintu, detalles con alma** | `diseno` | Diseño, papelería y decoración de bodas y eventos: invitaciones, papelería complementaria, recuerdos y complementos decorativos |
| **Paola Herbust** | `diseno` | Diseño floral para novias, decoración de iglesias/altares, ambientación de bodas y papelería |
| **Ceviches don ceviche** | `gastronomia` | Carro móvil de ceviches, barra de ceviches, shots de ceviche y estaciones gastronómicas de Gohan |
| **Dulces y Copas** | `gastronomia` | Bar móvil de coctelería premium tradicional y de autor (con y sin alcohol), charcutería, snacks dulces y salados, y concursos |
| **Arriendo Clásicos Colchagua** | `traslados` | Colección original de autos Ford Modelo A (años 30) con chofer de etiqueta y brindis |
| **A7PRO PRODUCCIONES** | `animacion` | DJ, sonido, iluminación, animación, Plataforma Infinity 360, Espejo Mágico, Fotocabina Premium, Robots LED, Fiesta Flúor y efectos especiales |
| **Batucada Euforia** | `animacion` | Espectáculo de carnaval brasileño en vivo: percusión, bailarines, capoeira y zanquistas |
| **M&P Eventos** | `animacion` | *Magic Mirror*, álbum de recuerdos, plataforma 360°, *audio guestbook* y chispas frías |
| **Photo Click** | `animacion` | Cabina fotográfica, cámara 360, *Glitter Bar*, *VideoBook*, *AudioBook*, *Mirror Men*, robots LED y shows temáticos |

### 4.3. Lineamientos de Diseño de las Vitrinas
Para mantener una experiencia limpia y consistente en todas las tarjetas:
- **Sin etiquetas geográficas:** No se muestran etiquetas de ciudad o nodo en las tarjetas ni en las fichas modales.
- **Tarjeta de vista previa (`.pv-card`):**
  - **Foto siempre horizontal (`aspect-ratio: 16 / 10`):** Recorte uniforme con `object-fit: cover` para que todas las portadas mantengan proporción horizontal idéntica, sin importar la orientación original de la fotografía.
  - **Largo uniforme y puntos suspensivos:** Todas las tarjetas de la grilla comparten la misma altura (`grid-auto-rows: 1fr`); el título se reserva a 2 líneas y la descripción previa (`desc`) se recorta automáticamente a 3 líneas con puntos suspensivos (`...`), reservando el texto completo (`descLarga`) y los servicios únicamente para el modal al abrir la vitrina.
  - Incluye el nombre del proveedor, la descripción previa y el llamado a la acción `Abrir vitrina →`.
- **Ficha Modal (`.pv-modal`):** Al abrir la vitrina se despliega:
  - Carrusel interactivo con miniaturas (hasta 10 fotos, navegable por clic o teclado `←` / `→`).
  - Historia y propuesta completa del proveedor (`descLarga`).
  - Lista de hasta **5 servicios clave (`servicios`)**.
  - Botón principal **«Cotizar por WhatsApp»** + **botones circulares solo-ícono (`.pv-icon-btn`)** para redes sociales (`instagram`, `facebook`, `tiktok`, `web`, `email`), evitando desbordes de texto.

---

## 5. Cómo Agregar o Actualizar un Proveedor

Cuando un proveedor entrega su archivo `.json` de registro:

1. **Descargar y optimizar sus fotografías:**
   - Guardar las imágenes en `assets/proveedores/fotos/<slug-proveedor>-1.jpg`, `-2.jpg`, etc.
   - Aplicar rotación EXIF automática, convertir a RGB, redimensionar a un máximo de `1600px` en su lado mayor y comprimir en JPEG (`quality: 82`).
2. **Registrar el objeto en [`js/proveedores-data.js`](js/proveedores-data.js):**

```javascript
{
  id: 'uid-del-json',
  nombre: 'Nombre del Proveedor',
  rubro: 'diseno', // ID de uno de los 9 rubros en RUBROS
  desc: 'Descripción breve y atractiva (1 párrafo corto) para la tarjeta previa.',
  descLarga: 'Descripción completa en primera o tercera persona.\n\nSepara párrafos con doble salto de línea.',
  logo: 'assets/proveedores/fotos/slug-logo.jpg', // Opcional
  imagen: 'assets/proveedores/fotos/slug-portada.jpg', // Foto horizontal o destacada para la tarjeta
  fotos: [
    'assets/proveedores/fotos/slug-1.jpg',
    'assets/proveedores/fotos/slug-2.jpg'
  ],
  servicios: [
    'Servicio destacado 1',
    'Servicio destacado 2',
    'Servicio destacado 3',
    'Servicio destacado 4',
    'Servicio destacado 5'
  ],
  whatsapp: '56912345678',                 // Opcional, solo dígitos con código de país
  instagram: 'usuario_sin_arroba',         // Opcional
  facebook: 'https://www.facebook.com/...',// Opcional
  tiktok: 'https://www.tiktok.com/@...',   // Opcional
  web: 'https://...',                      // Opcional
  email: 'contacto@dominio.cl'             // Opcional
}
```

---

## 6. Características Técnicas Destacadas

- **Animaciones conscientes y accesibles (`js/animations.js`):** Implementadas con `GSAP` y `ScrollTrigger` usando `gsap.matchMedia`. Respeta automáticamente la preferencia del sistema operativo `prefers-reduced-motion: reduce`, desactivando desplazamientos y transiciones innecesarias.
- **Galería Dinámica Inteligente (`#live-gallery`):** Mosaico de 10 ranuras que rota fotografías de eventos reales precargando la imagen entrante antes del fundido. Se pausa automáticamente cuando la sección sale del *viewport* (`IntersectionObserver`) o cuando la pestaña del navegador está en segundo plano (`visibilitychange`).
- **Reproductor «Tardes de Novios»:** Video HTML5 con controles personalizados de reproducción/sonido y pausa automática fuera de pantalla.
- **Rutas compartibles en la Guía:** La vitrina sincroniza el estado con la URL (`proveedores.html?rubro=moda`), permitiendo compartir enlaces directos a una categoría específica y navegar con los botones Atrás/Adelante del navegador (`popstate`).
- **SEO & Metadatos enriquecidos:** Incluye datos estructurados `Schema.org (Organization)` en formato JSON-LD, etiquetas *Open Graph*, *Twitter Cards*, `sitemap.xml` y `robots.txt`.

---

## 7. Ejecución en Entorno Local

El proyecto no requiere `npm`, bundlers ni servidores backend:

```bash
# Opción 1: Abrir directamente en el navegador
open index.html

# Opción 2: Servir localmente con Python para probar rutas y URL params
python3 -m http.server 8080
# Luego visita http://localhost:8080
```

---

## 8. Historial de Versiones

- **v2.0.0 — Lanzamiento de la Guía de Proveedores (Actual):**
  - Construcción e integración de la **Guía de Proveedores (`proveedores.html`)** conectada al catálogo real de profesionales de la red.
  - Incorporación de los primeros 9 proveedores verificados con sus galerías optimizadas localmente (`Agencia de Bodas`, `ANTü enfermería integral`, `Arriendo Clásicos Colchagua`, `Batucada Euforia`, `CeleDress`, `Edo Gonzalez`, `Gacitúa Producciones y Eventos`, `Paola Herbust` y `Relojería y Joyería Neny`).
  - Redefinición del rubro `infraestructura` a **«Producción, Locaciones e Implementación»** para abarcar productoras integrales, *wedding planners* y arriendo de carpas/mobiliario.
  - Tarjetas de vista previa con resumen editorial + botón de acción, botones circulares solo-ícono para redes sociales en el modal, velo automático *«✦ Muy pronto»* para rubros en preparación y banner informativo de actualización continua.
- **v1.2.0 — SEO Técnico y Rediseño Editorial:**
  - Implementación de JSON-LD, Open Graph, Twitter Cards, `sitemap.xml`, `robots.txt` y `css/landing.css`.
- **v1.1.1 — Sección Audiovisual Tardes de Novios:**
  - Integración del reproductor de video con control de audio e intersección de pantalla.
