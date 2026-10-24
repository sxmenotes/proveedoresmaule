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

## Estructura de archivos
El proyecto está construido con tecnologías web estándar (HTML5, CSS3, JS Vanilla) para máxima mantenibilidad:

```
.
├── index.html          # Estructura semántica principal y contenido de las 6 secciones.
├── css/
│   └── styles.css      # Estilos CSS3 empleando Custom Properties para variables de diseño.
├── js/
│   └── main.js         # Lógica de frontend: navegación suave, menú móvil, interacciones y validación de formulario.
├── assets/             # Directorio destinado a alojar fotografías reales, ilustraciones e íconos.
├── DESIGN.md           # Sistema de diseño extraído desde Stitch.
├── README.md           # Documentación del proyecto.
├── sitemap.xml         # Mapa del sitio para indexación en buscadores.
├── robots.txt          # Archivo de configuración para rastreadores web.
└── LICENSE             # Archivo legal de derechos de autor.
```

## Cómo verlo en local

### Pantalla temporal de construcción

`en-construccion.html` es la portada temporal, con estilos en `css/en-construccion.css`.
Se puede abrir directamente para revisarla. `index.html` y `proveedores.html`
cargan `js/construction-gate.js` al principio: en un dominio público redirigen a
esa portada; al abrir los archivos directamente o servirlos desde `localhost`,
`127.0.0.1` o `[::1]`, muestran el sitio en desarrollo. El desarrollo local
requiere JavaScript; sin él se muestra la portada temporal.

Para publicar este modo, incluir los tres archivos nuevos junto con ambos HTML.
Para finalizarlo, cambiar `constructionEnabled` a `false` en
`js/construction-gate.js` y quitar el bloque `<noscript>` de redirección de ambos
HTML. Esta portada es un aviso visual, no un control de acceso a los archivos.

El proyecto no requiere de ningún servidor, framework de desarrollo (build step) ni compilador para visualizarse.
Para ejecutarlo, simplemente abre el archivo `index.html` en tu navegador web preferido (Chrome, Safari, Firefox, Edge) haciendo doble clic sobre él.

## Fuente de la información institucional
Toda la información institucional (nombres de los nodos, misión, origen, contacto) ha sido provista y estructurada en base al informe técnico oficial proporcionado por la organización:
*   **Fuente primaria:** Documento "Informe_Red_Proveedores_del_Maule.pdf".
*   **Verificación pública:** Cuentas oficiales de Instagram `@proveedores_delmaule` y Facebook `@tardedenoviosolimpo`.

## Créditos
Diseñado y desarrollado a través del estudio de Antigravity utilizando el entorno de Google Stitch para la ideación del sistema visual ("Exhale Maule" - Variante Editorial Serif) y tecnologías web nativas para la implementación final.
