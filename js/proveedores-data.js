/*
 * DATOS DE LA GUÍA DE PROVEEDORES
 * -------------------------------
 * Para agregar un proveedor, añade un objeto a PROVEEDORES:
 *   {
 *     id:       'uid-del-proveedor',       // opcional, identificador de origen
 *     nombre:   'Nombre del negocio',
 *     rubro:    'id-del-rubro',            // debe existir en RUBROS
 *     desc:     'Breve descripción para el previo de la tarjeta',
 *     descLarga:'Descripción completa para la ficha (admite saltos de línea \\n\\n)',
 *     logo:     'assets/proveedores/...',  // opcional, insignia circular en tarjeta y ficha
 *     imagen:   'assets/proveedores/...',  // opcional, foto de portada en la tarjeta (si falta, usa fotos[0])
 *     fotos:    ['ruta1.jpg', ...],        // hasta 10 fotos para el carrusel de la ficha
 *     servicios:['Servicio 1', ...],       // máx. 5 viñetas clave (se muestran al abrir la vitrina)
 *     whatsapp: '56912345678',             // opcional, sin + ni espacios
 *     instagram:'usuario',                 // opcional, sin @ ni URL
 *     facebook: 'https://...',             // opcional, URL completa
 *     tiktok:   'https://...',             // opcional, URL completa
 *     web:      'https://...',             // opcional, URL completa
 *     email:    'correo@dominio.cl'        // opcional
 *   }
 */
const RUBROS = [
  { id: 'infraestructura', img: 'assets/infraestructura.jpeg', desc: 'Centros de eventos, viñedos, producción integral, wedding planners y arriendo de carpas y mobiliario.', nombre: 'Producción, Locaciones e Implementación', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { id: 'moda', img: 'assets/moda.jpeg', desc: 'Alta costura, trajes de sastre, orfebrería en argollas, estilismo de maquillaje y peinado profesional.', nombre: 'Moda, Estética y Joyería', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' },
  { id: 'produccion', img: 'assets/gallery/gal-76.jpg', desc: 'Amplificación, iluminación perimetral, pistas LED y música en vivo para el protocolo.', nombre: 'Producción Técnica y Audio', icon: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3' },
  { id: 'audiovisual', img: 'assets/audiovisual.jpeg', desc: 'Fotografía documental, fotorreportaje artístico, videografía cinematográfica y tomas aéreas.', nombre: 'Registro Audiovisual', icon: 'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9zM15 13a3 3 0 11-6 0 3 3 0 016 0z' },
  { id: 'diseno', img: 'assets/diseno.jpeg', desc: 'Diseño editorial, papelería fina y decoración ecológica o floral sustentable.', nombre: 'Diseño y Ambientación', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM12 9a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM12 21a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM9 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0zM21 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0z' },
  { id: 'gastronomia', img: 'assets/gallery/gal-77.jpg', desc: 'Banquetería de alta gama, barras móviles de coctelería premium y viñedos locales para catas.', nombre: 'Gastronomía y Vitivinicultura', icon: 'M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z' },
  { id: 'traslados', img: 'assets/gallery/gal-78.jpg', desc: 'Vehículos clásicos, modernos y transporte de lujo para una llegada espectacular.', nombre: 'Autos y Traslados', icon: 'm21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8M7 14h.01M17 14h.01M5 10h14a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4a2 2 0 012-2zM5 18v2M19 18v2' },
  { id: 'animacion', img: 'assets/gallery/gal-37.jpg', desc: 'Cabinas fotográficas, shows en vivo, plataformas 360 y dinámicas interactivas.', nombre: 'Animación y Entretenimiento', icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664zM21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { id: 'ceremonias', img: 'assets/gallery/gal-79.jpg', desc: 'Maestros de ceremonia, oficios personalizados y rituales significativos para celebrar uniones.', nombre: 'Ceremonias Simbólicas', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' }
];

const PROVEEDORES = [
  {
    id: 'qdC4lSChhoT86MlkFhq8JU0OpQF2',
    nombre: 'Agencia de Bodas',
    rubro: 'infraestructura',
    desc: 'Más de 12 años de experiencia en Wedding Planning: organización integral, coordinación del gran día, ceremonias simbólicas personalizadas, asistencia a la novia y niñera de bodas.',
    descLarga: 'Somos Wedding Planners con más de 12 años de experiencia haciendo realidad bodas llenas de amor, dedicación y detalles inolvidables. Acompañamos a cada pareja con asesoría profesional y soluciones integrales para que vivan su matrimonio con total tranquilidad y confianza.\n\nOfrecemos desde la organización integral de principio a fin y la coordinación completa del día del evento, hasta ceremonias simbólicas personalizadas, asistente personal exclusiva para la novia, servicio de niñera de bodas y producción de bodas petit y de destino.',
    imagen: 'assets/proveedores/fotos/agencia-de-bodas-4.jpg',
    fotos: [
      'assets/proveedores/fotos/agencia-de-bodas-4.jpg',
      'assets/proveedores/fotos/agencia-de-bodas-5.jpg',
      'assets/proveedores/fotos/agencia-de-bodas-1.jpg',
      'assets/proveedores/fotos/agencia-de-bodas-3.jpg',
      'assets/proveedores/fotos/agencia-de-bodas-2.jpg'
    ],
    servicios: [
      'Organización integral y asesoría de Wedding Planner',
      'Coordinación del día del matrimonio y bodas de destino',
      'Ceremonias simbólicas personalizadas con maestro de ceremonia',
      'Asistente personal exclusiva para la novia',
      'Servicio de niñera de bodas para invitados'
    ],
    whatsapp: '56972392225',
    instagram: 'agenciadebodas',
    facebook: 'https://facebook.com/agenciadebodas',
    tiktok: 'https://www.tiktok.com/@agencia_debodas'
  },
  {
    id: 'XK2jokTLLJWyEKvpHuDpLiZ4vCg2',
    nombre: 'ANTü enfermería integral',
    rubro: 'moda',
    desc: 'Una experiencia de joyería en vivo para tu boda: estación de Piercing Party con perforación humanizada y enfoque clínico para regalar a tus invitados un recuerdo para toda la vida.',
    descLarga: 'ANTÜ enfermería integral lleva innovación y experiencias únicas a tu matrimonio. Dirigido por Paola Tello Daziano, enfermera con diplomado en manejo del dolor y especialista en perforación humanizada con enfoque clínico.\n\n💍✨ PIERCING PARTY by ANTÜ\n¿Te imaginas ir a un matrimonio y salir con un piercing? Una experiencia innovadora donde tus invitados podrán elegir sus aros y vivir un momento diferente, entretenido y lleno de estilo.\n\nLa experiencia es realizada por una enfermera profesional capacitada en perforación humanizada de orejas, utilizando sistemas de aplicación manual a presión y cumpliendo con estrictas medidas de higiene y seguridad durante todo el servicio.',
    imagen: 'assets/proveedores/fotos/antu-enfermeria-integral-3.jpg',
    fotos: [
      'assets/proveedores/fotos/antu-enfermeria-integral-3.jpg',
      'assets/proveedores/fotos/antu-enfermeria-integral-1.jpg',
      'assets/proveedores/fotos/antu-enfermeria-integral-2.jpg',
      'assets/proveedores/fotos/antu-enfermeria-integral-4.jpg',
      'assets/proveedores/fotos/antu-enfermeria-integral-5.jpg',
      'assets/proveedores/fotos/antu-enfermeria-integral-6.jpg'
    ],
    servicios: [
      'Piercing Party en vivo para invitados',
      'Selección de aros delicados y joyería',
      'Atención por enfermera especialista',
      'Perforación humanizada a presión manual',
      'Protocolos clínicos de higiene y seguridad'
    ],
    whatsapp: '56965849326',
    instagram: 'antu_enfermeria_integral',
    facebook: 'https://www.facebook.com/enfermerapaolatellodaziano'
  },
  {
    id: 'o3scm7dW6BVOMa90tmYBnABFZKV2',
    nombre: 'Arriendo Clásicos Colchagua',
    rubro: 'traslados',
    desc: 'Elegancia atemporal sobre ruedas: colección original de autos Ford Modelo A de los años 30, con chofer de etiqueta y brindis de espumante para un traslado de novios inolvidable.',
    descLarga: 'Contamos con una hermosa colección de autos clásicos de los años 30 de la marca Ford, modelo A en sus distintas versiones. Todos los vehículos se mantienen originales y en impecable estado, conducidos por profesionales capacitados para brindar un servicio de primer nivel.\n\nLos novios pueden elegir el auto por fotografías o coordinando una visita presencial a toda la colección. El día del evento el vehículo se presenta al menos una hora antes con su conductor vestido de etiqueta, traslada a la novia junto a su padrino hacia la ceremonia y, al salir los recién casados, se les recibe con un brindis de espumante rumbo a la recepción, con opción de parada en ruta para sesión fotográfica.\n\nPartner oficial de www.llegolanovia.cl — Lo hacemos con amor.',
    imagen: 'assets/proveedores/fotos/arriendo-clasicos-colchagua-5.jpg',
    fotos: [
      'assets/proveedores/fotos/arriendo-clasicos-colchagua-5.jpg',
      'assets/proveedores/fotos/arriendo-clasicos-colchagua-1.jpg',
      'assets/proveedores/fotos/arriendo-clasicos-colchagua-2.jpg',
      'assets/proveedores/fotos/arriendo-clasicos-colchagua-3.jpg',
      'assets/proveedores/fotos/arriendo-clasicos-colchagua-4.jpg',
      'assets/proveedores/fotos/arriendo-clasicos-colchagua-6.jpg',
      'assets/proveedores/fotos/arriendo-clasicos-colchagua-7.jpg'
    ],
    servicios: [
      'Colección original Ford Modelo A (años 30)',
      'Chofer profesional vestido de etiqueta',
      'Traslado de la novia y padrino a la ceremonia',
      'Brindis con espumante para los recién casados',
      'Parada en ruta para sesión fotográfica'
    ],
    whatsapp: '56988077451',
    web: 'https://www.llegolanovia.cl'
  },
  {
    id: '2L86sDTifQMkZO0uXmuoNSEeci33',
    nombre: 'Batucada Euforia',
    rubro: 'animacion',
    desc: 'Toda la energía y el color del carnaval brasileño en vivo: más de 18 años encendiendo fiestas de matrimonio con percusión, bailarines, capoeira, zanquistas y shows interactivos.',
    descLarga: 'En Batucada Euforia contamos con más de 18 años de trayectoria en el rubro del entretenimiento y los espectáculos en vivo, transformando celebraciones en experiencias llenas de energía, ritmo, color y alegría.\n\nNos especializamos en llevar el espíritu del verdadero carnaval brasileño a matrimonios, centros de eventos, fiestas privadas y celebraciones corporativas. Nuestra propuesta artística integra batucada en vivo, mulatas y bailarines de carnaval, capoeira, malabaristas, zanquistas y animación festiva de cotillón, adaptándonos a la esencia de cada evento para sorprender a los novios y sus invitados.',
    logo: 'assets/proveedores/fotos/batucada-euforia-1.jpg',
    imagen: 'assets/proveedores/fotos/batucada-euforia-3.jpg',
    fotos: [
      'assets/proveedores/fotos/batucada-euforia-3.jpg',
      'assets/proveedores/fotos/batucada-euforia-2.jpg',
      'assets/proveedores/fotos/batucada-euforia-4.jpg',
      'assets/proveedores/fotos/batucada-euforia-5.jpg',
      'assets/proveedores/fotos/batucada-euforia-6.jpg',
      'assets/proveedores/fotos/batucada-euforia-7.jpg',
      'assets/proveedores/fotos/batucada-euforia-8.jpg',
      'assets/proveedores/fotos/batucada-euforia-9.jpg',
      'assets/proveedores/fotos/batucada-euforia-10.jpg',
      'assets/proveedores/fotos/batucada-euforia-1.jpg'
    ],
    servicios: [
      'Batucada en vivo y percusión brasileña',
      'Mulatas y bailarines de carnaval',
      'Espectáculo de capoeira y acrobacias',
      'Malabaristas y personajes zanquistas',
      'Show de cotillón y animación interactiva'
    ],
    whatsapp: '56983980801',
    instagram: 'euforiatalca',
    tiktok: 'https://www.tiktok.com/@euforiabatucada'
  },
  {
    id: 'ervJzXVALMOQD79ST9uyapbCIUF2',
    nombre: 'CeleDress',
    rubro: 'moda',
    desc: 'Moda circular para brillar en cada evento: arriendo de vestidos de fiesta y novia civil en tallas XS a XXL, accesorios completos y asesoría personalizada con test de colorimetría.',
    descLarga: 'CeleDress es un emprendimiento que impulsa la moda circular, creado por Constanza Corveleyn en 2024 con la misión de ayudar a las mujeres a brillar ahorrándoles tiempo, dinero y estrés.\n\nOfrecemos arriendo de vestidos y conjuntos formales y semiformales para invitadas y novias civiles en tallas desde la XS hasta la XXL, junto con todos los complementos necesarios —tapados, kimonos, capas, carteras, calzado, aros de fiesta y corbatas o corbatines para hacer match en pareja— encontrando el look completo en un solo lugar.\n\nCada prueba en nuestro showroom es sin costo e incluye asesoría personalizada y test de colorimetría básica para encontrar tu tono ideal.',
    imagen: 'assets/proveedores/fotos/celedress-3.jpg',
    fotos: [
      'assets/proveedores/fotos/celedress-1.jpg',
      'assets/proveedores/fotos/celedress-2.jpg',
      'assets/proveedores/fotos/celedress-5.jpg',
      'assets/proveedores/fotos/celedress-3.jpg',
      'assets/proveedores/fotos/celedress-4.jpg'
    ],
    servicios: [
      'Arriendo de vestidos y conjuntos de invitada y novia civil (XS a XXL)',
      'Complementos: tapados, kimonos, capas, carteras y zapatos',
      'Arriendo de corbatas y corbatines para match en pareja',
      'Venta de aros de fiesta y accesorios',
      'Showroom sin costo con asesoría y test de colorimetría básica'
    ],
    instagram: 'cele.dress',
    web: 'https://calendar.app.google/9U5mZ2zy6AZUbMmS6'
  },
  {
    id: 'Ob31ezBi2LdhSaw6DMtAyRWaSM33',
    nombre: 'Edo Gonzalez',
    rubro: 'audiovisual',
    desc: 'Fotografía documental de bodas con más de 10 años de trayectoria: retratamos cada emoción desde los preparativos hasta el último baile con un estilo natural y sin poses forzadas.',
    descLarga: 'Edo Gonzalez es fotógrafo de bodas con más de 10 años de experiencia retratando historias con un estilo natural y auténtico, sin poses forzadas.\n\nAcompañamos a los novios desde los primeros preparativos, la ceremonia y la sesión de pareja hasta el último baile. Ofrecemos sesiones pre-boda y post-boda, entrega de todas las fotografías en alta resolución sin marcas de agua en formato digital y opción de álbum físico.',
    imagen: 'assets/proveedores/fotos/edo-gonzalez-7.jpg',
    fotos: [
      'assets/proveedores/fotos/edo-gonzalez-7.jpg',
      'assets/proveedores/fotos/edo-gonzalez-1.jpg',
      'assets/proveedores/fotos/edo-gonzalez-2.jpg',
      'assets/proveedores/fotos/edo-gonzalez-3.jpg',
      'assets/proveedores/fotos/edo-gonzalez-4.jpg',
      'assets/proveedores/fotos/edo-gonzalez-5.jpg',
      'assets/proveedores/fotos/edo-gonzalez-6.jpg',
      'assets/proveedores/fotos/edo-gonzalez-8.jpg',
      'assets/proveedores/fotos/edo-gonzalez-9.jpg',
      'assets/proveedores/fotos/edo-gonzalez-10.jpg'
    ],
    servicios: [
      'Cobertura completa de boda (preparativos a fiesta)',
      'Sesiones pre-boda y post-boda disponibles',
      'Fotografías en alta resolución sin marcas de agua',
      'Entrega digital y opción de álbum físico',
      'Disponibilidad nacional e internacional'
    ],
    whatsapp: '56999736143',
    instagram: 'edogonzalez.cl',
    facebook: 'https://www.facebook.com/share/1LxUsrq616/',
    web: 'https://edogonzalez.cl'
  },
  {
    id: 'uu6B9X2I3WcNtP8Vh2mn2sHyqyq2',
    nombre: 'Gacitúa Producciones y Eventos',
    rubro: 'infraestructura',
    desc: 'Producción integral, banquetería y arriendo de implementación para matrimonios: carpas, mobiliario, vajilla y cristalería con planificación completa de principio a fin.',
    descLarga: 'Gacitúa Producciones y Eventos SpA ofrece soluciones integrales para la realización de matrimonios y celebraciones, acompañando a cada pareja desde la planificación inicial hasta el montaje y ejecución completa del evento.\n\nContamos con tres líneas de servicio que pueden contratarse de forma integrada o independiente: organización y producción completa del evento, servicio de banquetería de alta gastronomía y arriendo de implementación (carpas, mesas de madera y vestidas, sillas, vajilla, cristalería y equipamiento completo para eventos).',
    imagen: 'assets/proveedores/fotos/gacitua-producciones-1.jpg',
    fotos: [
      'assets/proveedores/fotos/gacitua-producciones-1.jpg',
      'assets/proveedores/fotos/gacitua-producciones-4.jpg',
      'assets/proveedores/fotos/gacitua-producciones-2.jpg',
      'assets/proveedores/fotos/gacitua-producciones-5.jpg',
      'assets/proveedores/fotos/gacitua-producciones-3.jpg'
    ],
    servicios: [
      'Organización, planificación y producción integral de eventos',
      'Servicio de banquetería, asados y mesas de postres',
      'Arriendo de carpas y montaje de salones',
      'Arriendo de mobiliario (mesas rústicas, vestidas y sillas)',
      'Arriendo de vajilla, cristalería y mantelería completa'
    ],
    whatsapp: '56959088421',
    instagram: 'gacituaproduccionesyeventos'
  },
  {
    id: 'e803xTJNIteJKg9eDlvvnalDf9z1',
    nombre: 'Paola Herbust',
    rubro: 'diseno',
    desc: 'Diseño floral de autor, ambientación de ceremonias y recepciones, y papelería personalizada para bodas con propuestas elegantes y llenas de armonía.',
    descLarga: 'Paola Herbust se especializa en transformar cada celebración a través del diseño floral, la ambientación de espacios y los detalles gráficos personalizados, creando atmósferas únicas que reflejan la esencia de los novios.\n\nDesarrollamos propuestas integrales que abarcan desde el ramo de novia, tocados y boutonnières en flores naturales, hasta la decoración de iglesias y altares de ceremonia, centros de mesa, ambientación de buffet de postres con flores naturales y diseño de papelería para eventos (seating plan, menús, números de mesa y señalética).',
    imagen: 'assets/proveedores/fotos/paola-herbust-3.jpg',
    fotos: [
      'assets/proveedores/fotos/paola-herbust-3.jpg',
      'assets/proveedores/fotos/paola-herbust-1.jpg',
      'assets/proveedores/fotos/paola-herbust-2.jpg',
      'assets/proveedores/fotos/paola-herbust-5.jpg',
      'assets/proveedores/fotos/paola-herbust-4.jpg'
    ],
    servicios: [
      'Ramos de novia, tocados y boutonnières en flores naturales',
      'Decoración floral de iglesias, altares y ceremonias',
      'Ambientación integral de bodas, salones y centros de mesa',
      'Montaje y decoración floral en buffet de postres',
      'Papelería de bodas (seating plan, menús y señalética)'
    ],
    whatsapp: '56972024715',
    instagram: 'paola.herbust',
    facebook: 'https://www.facebook.com/paola.herbust.7'
  },
  {
    id: 'HsyRWLOnLHagX7tZ1xeOWSZuzuP2',
    nombre: 'Relojería y Joyería Neny',
    rubro: 'moda',
    desc: 'Joyería y relojería con dedicación por los detalles: argollas de matrimonio, anillos de compromiso, ilusiones y accesorios finos con una atención cercana y personalizada.',
    descLarga: 'Relojería y Joyería Neny es una marca creada con esfuerzo, dedicación y amor por los detalles, nacida con el sueño de ofrecer un espacio cercano y confiable donde cada pareja y cliente encuentre esa joya, argolla o reloj especial para celebrar los momentos más importantes de su vida.\n\nNos caracteriza el compromiso, la responsabilidad y el cariño en cada asesoría, construyendo relaciones basadas en la confianza y entregando alternativas de calidad en argollas de matrimonio, anillos de compromiso, ilusiones, cadenas, aros, pulseras y relojes Festina.',
    imagen: 'assets/proveedores/fotos/relojeria-joyeria-neny-4.jpg',
    fotos: [
      'assets/proveedores/fotos/relojeria-joyeria-neny-4.jpg',
      'assets/proveedores/fotos/relojeria-joyeria-neny-3.jpg',
      'assets/proveedores/fotos/relojeria-joyeria-neny-1.jpg',
      'assets/proveedores/fotos/relojeria-joyeria-neny-2.jpg',
      'assets/proveedores/fotos/relojeria-joyeria-neny-5.jpg'
    ],
    servicios: [
      'Argollas de matrimonio y anillos de compromiso',
      'Anillos de ilusión y diseños juveniles',
      'Cadenas con dije, pulseras y aros finos',
      'Relojes marca Festina',
      'Atención personalizada y asesoría cercana'
    ],
    whatsapp: '56996234090',
    instagram: 'relojeriayjoyerianeny',
    facebook: 'https://www.facebook.com/joyasneny',
    web: 'https://www.joyeriayrelojerianeny.cl'
  }
];
