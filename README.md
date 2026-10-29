# Red de Proveedores del Maule — Landing Page

## Historial de Versiones

### v1.2.0
- **SEO Técnico Completo:** Implementación de metadatos avanzados para motores de búsqueda.
- **Archivos de Indexación:** Creación de `sitemap.xml` y `robots.txt` para guiar a los rastreadores web.
- **Open Graph y Twitter Cards:** Integración de meta etiquetas para enriquecer la previsualización de enlaces al compartir en redes sociales (WhatsApp, Instagram, Facebook).
- **Datos Estructurados (JSON-LD):** Inserción de Schema Markup tipo "Organization" para mejorar el posicionamiento local y el panel de conocimiento de Google.
- **Optimización de Rendimiento (Lazy Loading):** Adición del atributo `loading="lazy"` a todas las imágenes secundarias (galería y rubros) para mejorar la velocidad de carga inicial.
- **SEO On-Page:** Agregado de etiqueta `canonical`, `keywords` y optimización de descripción.

### v1.1.1
- **Sección Tardes de Novios actualizada:** Se reemplazó el fader de imágenes por un reproductor de video en bucle (`tarde_de_novios.mp4`).
- **Control de Audio:** Inclusión de un control interactivo (botón flotante) manejado por JavaScript para activar y desactivar el sonido del video.
- **Diseño Adaptativo (Layout):** Corrección estructural del contenedor del video mediante flexbox y CSS nativo para mantener correctamente la relación de aspecto (16:9) sin romper la cuadrícula y preservando la altura alineada al bloque de texto.
- **Banners Informativos:** Adición de dos banners utilizando las variables de diseño de la web (colores y tipografía). Uno superior ("Mientras esperas...") y uno inferior (créditos del video).

## Descripción del proyecto
Este proyecto es la página de aterrizaje (Landing Page One-Page) oficial para la "Red de Proveedores del Maule", la primera red de profesionales del rubro de bodas y eventos. El objetivo del sitio es comunicar la propuesta de valor de la asociación gremial, dirigir tráfico calificado hacia sus canales oficiales (Instagram y línea de atención) y fomentar tanto a parejas buscando proveedores de calidad como a nuevos proveedores a unirse a la red. El diseño emplea una estética elegante, luminosa y orgánica (estilo "Exhale").

## Actualización editorial de la landing

La portada da paso al previo fotográfico de proveedores, seguido de la presentación
institucional, Tardes de Novios, galería, testimonios, Instagram y contacto. La
paleta y las fuentes originales se mantienen; `css/landing.css` reúne la adaptación
editorial y sus tamaños para móvil. El menú y el botón principal de inicio abren
la vitrina directamente.

`js/animations.js` coordina las entradas sin animar simultáneamente bloques y
sus descendientes. Usa `gsap.matchMedia` para adaptar la distancia de aparición
y respetar cambios de la preferencia de movimiento reducido. Las entradas se
reproducen una sola vez, sin parallax ni seguimiento del puntero. La API `Anim`
sigue disponible para las fichas y vistas de proveedores.

La galería mantiene un solo temporizador y carga la siguiente imagen antes del
fundido. Cambia una foto aproximadamente cada 1,4 segundos (900 ms de espera y
450 ms de transición, más el tiempo de carga). Sus cambios se detienen fuera de pantalla, con la pestaña oculta o con
movimiento reducido. El video también se pausa fuera de pantalla y dispone de
controles de reproducción y sonido. Su marco recupera los 500 px de alto y las
esquinas redondeadas de la versión anterior a la reforma, con el video cubriendo el contenedor. Los testimonios cambian manualmente y
reservan su altura para evitar saltos.

## Estructura de archivos
El proyecto está construido con tecnologías web estándar (HTML5, CSS3, JS Vanilla) para máxima mantenibilidad:

```
.
├── index.html          # Estructura y contenido de las 8 secciones de la landing.
├── css/
│   ├── landing.css     # Adaptación editorial de la landing.
│   └── styles.css      # Estilos CSS3 empleando Custom Properties para variables de diseño.
├── js/
│   ├── main.js         # Menú, anclas, testimonios, galería y controles del video.
│   └── animations.js   # Entradas GSAP y API compartida de animación.
├── assets/             # Directorio destinado a alojar fotografías reales, ilustraciones e íconos.
├── DESIGN.md           # Sistema de diseño extraído desde Stitch.
├── README.md           # Documentación del proyecto.
├── sitemap.xml         # Mapa del sitio para indexación en buscadores.
└── robots.txt          # Archivo de configuración para rastreadores web.
```

## Cómo verlo en local

### Pantalla temporal de construcción

`index.html` muestra el sitio institucional completo. La sección «Nuestros
proveedores» presenta una composición fotográfica de Arriendo Clásicos Colchagua, Edo
Gonzalez y Batucada Euforia como adelanto de la vitrina y un botón
«Explorar la vitrina» que lleva a `proveedores.html`. El menú
usa una única entrada «Proveedores», que lleva directamente a `proveedores.html`
tanto en escritorio como en móvil y aparece activa dentro de la vitrina.

La vitrina está habilitada (`constructionEnabled = false` en
`js/construction-gate.js`). `en-construccion.html` se conserva como página
temporal para usos futuros.

El proyecto no requiere de ningún servidor, framework de desarrollo (build step) ni compilador para visualizarse.
Para ejecutarlo, simplemente abre el archivo `index.html` en tu navegador web preferido (Chrome, Safari, Firefox, Edge) haciendo doble clic sobre él.

## Fuente de la información institucional
Toda la información institucional (nombres de los nodos, misión, origen, contacto) ha sido provista y estructurada en base al informe técnico oficial proporcionado por la organización:
*   **Fuente primaria:** Documento "Informe_Red_Proveedores_del_Maule.pdf".
*   **Verificación pública:** Cuentas oficiales de Instagram `@proveedores_delmaule` y Facebook `@tardedenoviosolimpo`.

## Créditos
Diseñado y desarrollado a través del estudio de Antigravity utilizando el entorno de Google Stitch para la ideación del sistema visual ("Exhale Maule" - Variante Editorial Serif) y tecnologías web nativas para la implementación final.
