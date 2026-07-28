---
name: Exhale Maule
---

# Design System: Red de Proveedores del Maule
**Project ID:** 8218466771800270354

## 1. Visual Theme & Atmosphere
El diseño sigue la estética **"Exhale"** y el **Minimalismo Dimensional**. Huye de la planitud del diseño moderno tradicional empleando una profundidad sutil, sombras suaves (Ambient Shadows) y capas orgánicas. Prioriza el espacio en blanco (whitespace) para permitir que la fotografía de alta calidad destaque, creando una experiencia digital que evoca estar hojeando una revista editorial de lujo encuadernada en lino. Su ambiente es luminoso, boutique, elegante y orgánico, íntimamente conectado a los paisajes viñateros y terratenientes del Maule.

## 2. Color Palette & Roles
*   **Sage Green / Verde Salvia (`#7C9473`)**: Color primario (Primary). Utilizado para acciones clave, botones principales y acentos de marca. Representa el crecimiento, la naturaleza y la elegancia orgánica de la red.
*   **Dark Moss / Verde Musgo Oscuro (`#3F5138`)**: Color de contraste (Neutral Color). Se utiliza como color primario para el texto y la iconografía para garantizar la legibilidad manteniendo un tono más suave y orgánico que el negro puro.
*   **Dusty Rose / Rosa Empolvado (`#F1DCD4`)**: Acento secundario (Secondary Color). Usado con moderación para destacar categorías de proveedores, aportar calidez romántica y sutiles toques decorativos.
*   **Soft Champagne / Champán Suave (`#D9C08B`)**: Acento terciario (Tertiary Color). Proporciona estados de foco (focus states) luminosos y acentos adicionales de lujo sutil.
*   **Warm Ecru / Blanco Cálido (`#FBF8F2`)**: Fondo principal. El "lienzo" del sistema de diseño. Este blanco roto cálido ofrece una sensación premium que es más agradable a la vista que el blanco puro, reforzando la estética "Exhale".

## 3. Typography Rules
La jerarquía tipográfica se basa en una tensión de alto contraste entre una fuente serif con mucho carácter y una sans-serif muy espaciada.

*   **Headlines (Titulares):** `Cormorant Garamond` (Variant 2). Utilizado para todos los títulos principales. El alto contraste entre trazos finos y gruesos, típico de las serifas modernas, evoca lujo, tradición y un marcado estilo de alta moda / editorial contemporáneo.
*   **Body & UI (Cuerpo y UI):** `Montserrat`. Para lograr esa sensación "aireada", el espaciado entre letras (letter-spacing) se aumenta ligeramente en todos los estilos de cuerpo.
*   **Labels (Etiquetas):** `Montserrat` en mayúsculas (uppercase) con un "tracking" (letter-spacing) muy generoso para mantener una apariencia moderna y organizada.

## 4. Component Stylings
*   **Buttons (Botones):** 
    *   *Primarios:* Forma de píldora (rounded-full), fondo Sage Green (`#7C9473`) con texto en Dark Moss.
    *   *Secundarios:* Transparentes con borde de 1px en Sage Green y texto espaciado.
    *   *Interacción:* En estado 'hover', los botones se elevan sutilmente aumentando su sombra en lugar de cambiar agresivamente de color.
*   **Cards/Containers (Tarjetas):** Fondos blancos o Ecru muy claros con bordes redondeados estándar (0.5rem - `rounded-lg`). Deben incluir una sombra ambiental muy suave. La tipografía dentro de las tarjetas debe tener un padding interno generoso (al menos 24px).
*   **Shadows (Sombras):** "Ambient Shadows". Sombras muy difusas, de baja opacidad con un ligero tinte de Dark Moss (e.g., `rgba(63, 81, 56, 0.1)`). Hace que los elementos parezcan flotar suavemente sobre el fondo Ecru.
*   **Glassmorphism:** Las barras de navegación (navbar) utilizan un desenfoque de fondo alto (backdrop-filter: blur de 15px+) con un fondo Ecru al 85% de opacidad para mantener la translucidez.

## 5. Layout Principles
*   **Rhythm & Grid:** Se utiliza un **Fluid Grid** con un contenedor máximo (`container-max: 1200px`) para asegurar el aspecto editorial en pantallas anchas. Las decisiones de padding y margin se basan en una unidad base de 8px.
*   **The "Breath" (El Respiro):** Espacios verticales muy amplios (`section-gap: 120px+`) entre las grandes secciones de la landing page para evitar que la interfaz se sienta saturada o desordenada.
*   **Organic Masks (Máscaras Orgánicas):** Uso de máscaras SVG (e.g., siluetas de hojas de vid) en imágenes destacadas para romper la cuadrícula rígida y conectar con la identidad regional del Maule.
