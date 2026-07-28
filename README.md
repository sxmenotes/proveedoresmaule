# Red de Proveedores del Maule — Landing Page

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
└── LICENSE             # Archivo legal de derechos de autor.
```

## Cómo verlo en local
El proyecto no requiere de ningún servidor, framework de desarrollo (build step) ni compilador para visualizarse.
Para ejecutarlo, simplemente abre el archivo `index.html` en tu navegador web preferido (Chrome, Safari, Firefox, Edge) haciendo doble clic sobre él.

## Contenido pendiente antes de publicar
Antes de llevar esta Landing Page a un entorno de producción (en vivo), se deben completar las siguientes tareas:
*   **Fotografías reales:** Reemplazar los espacios visuales (como la ilustración del viñedo en el inicio y la imagen de "Tardes de Novios") con fotografías profesionales en alta resolución que representen a los miembros de la red.
*   **Feed real de Instagram:** La sección "Instagram" cuenta con placeholders estáticos. Debe ser reemplazada o conectada utilizando la API oficial de Instagram Graph (o un widget de terceros tipo Elfsight/SnapWidget) para mostrar el feed actualizado de `@proveedores_delmaule`.
*   **Formulario conectado a un servicio real:** Actualmente, el formulario en la sección "Contacto" simula el envío mediante JavaScript (ver `js/main.js`). Debe integrarse un backend o un servicio de envío de correos (ej. Formspree, EmailJS, o un script PHP/Node) para procesar las solicitudes reales.
*   **Revisión final:** Ajustar las paletas, tipografías e imágenes finales en conjunto con la fundadora, Marjorie Díaz.
*   **Enlace real a Facebook:** Verificar el funcionamiento del enlace a `@tardedenoviosolimpo` y todos los CTAs de comunicación directa.

## Fuente de la información institucional
Toda la información institucional (nombres de los nodos, misión, origen, contacto) ha sido provista y estructurada en base al informe técnico oficial proporcionado por la organización:
*   **Fuente primaria:** Documento "Informe_Red_Proveedores_del_Maule.pdf".
*   **Verificación pública:** Cuentas oficiales de Instagram `@proveedores_delmaule` y Facebook `@tardedenoviosolimpo`.

## Créditos
Diseñado y desarrollado a través del estudio de Antigravity utilizando el entorno de Google Stitch para la ideación del sistema visual ("Exhale Maule" - Variante Editorial Serif) y tecnologías web nativas para la implementación final.
