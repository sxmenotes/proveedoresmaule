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
  { id: 'produccion', img: 'assets/gallery/gal-76.jpg', desc: 'Música en vivo para la ceremonia, cóctel y recepción, amplificación, iluminación perimetral y pistas LED.', nombre: 'Música en vivo y Producción Técnica', icon: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3' },
  { id: 'audiovisual', img: 'assets/audiovisual.jpeg', desc: 'Fotografía documental, fotorreportaje artístico, videografía cinematográfica y tomas aéreas.', nombre: 'Registro Audiovisual', icon: 'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9zM15 13a3 3 0 11-6 0 3 3 0 016 0z' },
  { id: 'diseno', img: 'assets/diseno.jpeg', desc: 'Diseño editorial, papelería fina y decoración ecológica o floral sustentable.', nombre: 'Diseño y Ambientación', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM12 9a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM12 21a3 3 0 1 0 0-6 3 3 0 1 0 0 6zM9 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0zM21 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0z' },
  { id: 'gastronomia', img: 'assets/gallery/gal-77.jpg', desc: 'Banquetería de alta gama, barras móviles de coctelería premium y viñedos locales para catas.', nombre: 'Gastronomía y Vitivinicultura', icon: 'M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z' },
  { id: 'traslados', img: 'assets/gallery/gal-78.jpg', desc: 'Vehículos clásicos, modernos y transporte de lujo para una llegada espectacular.', nombre: 'Autos y Traslados', icon: 'm21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8M7 14h.01M17 14h.01M5 10h14a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4a2 2 0 012-2zM5 18v2M19 18v2' },
  { id: 'animacion', img: 'assets/gallery/gal-37.jpg', desc: 'Cabinas fotográficas, shows en vivo, plataformas 360 y dinámicas interactivas.', nombre: 'Animación y Entretenimiento', icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664zM21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { id: 'ceremonias', img: 'assets/gallery/gal-79.jpg', desc: 'Maestros de ceremonia, oficios personalizados y rituales significativos para celebrar uniones.', nombre: 'Ceremonias Simbólicas', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' }
];

const PROVEEDORES = [
  {
    id: 'PI3l47cAzjOrLlgv26jtNIfDwFI2',
    nombre: 'A7PRO PRODUCCIONES',
    rubro: 'animacion',
    desc: 'Empresa dedicada a la producción, entretenimiento y ambientación de eventos: DJ, sonido e iluminación profesional, animación y conducción, Plataforma Infinity 360, Espejo Mágico, Fotocabina Premium, Robots LED, Fiesta Flúor y efectos especiales.',
    descLarga: 'A7Pro Producciones | Creamos experiencias, producimos emociones.\n\nSomos A7Pro Producciones, una empresa dedicada a la producción, entretenimiento y ambientación de eventos, especializada en transformar celebraciones en experiencias memorables. Nos apasiona crear momentos únicos, combinando tecnología, creatividad, música y efectos visuales para que cada evento tenga su propia identidad y se convierta en un recuerdo inolvidable.\n\nContamos con experiencia en el rubro del entretenimiento y producción de eventos, ofreciendo soluciones innovadoras y servicios que se adaptan a las necesidades de cada cliente. Nuestro compromiso es entregar una atención cercana, profesional y personalizada, cuidando cada detalle desde la planificación hasta la ejecución, para que nuestros clientes disfruten con tranquilidad y confianza.\n\nNos distinguimos por integrar servicios de entretenimiento, producción audiovisual, iluminación, sonido y experiencias interactivas, aportando dinamismo, elegancia y originalidad a cada celebración. Trabajamos con equipamiento especializado y propuestas que combinan impacto visual, diversión y calidad, buscando siempre superar las expectativas.\n\nParticipamos en matrimonios, fiestas de 15 años, graduaciones, galas, cumpleaños, eventos corporativos, celebraciones institucionales y actividades especiales, adaptando nuestros servicios a distintos estilos, públicos y presupuestos.\n\nEn A7Pro creemos que cada celebración merece brillar. Por eso, más que ofrecer servicios, diseñamos experiencias que conectan personas, generan emociones y crean recuerdos que permanecen en el tiempo. En A7Pro puedes contratar servicios individuales o combinarlos en paquetes personalizados para lograr una celebración a tu medida.',
    imagen: 'assets/proveedores/fotos/a7pro-producciones-1.jpg',
    fotos: [
      'assets/proveedores/fotos/a7pro-producciones-1.jpg',
      'assets/proveedores/fotos/a7pro-producciones-2.jpg',
      'assets/proveedores/fotos/a7pro-producciones-3.jpg',
      'assets/proveedores/fotos/a7pro-producciones-4.jpg',
      'assets/proveedores/fotos/a7pro-producciones-5.jpg'
    ],
    servicios: [
      'DJ, sonido e iluminación profesional y Fiesta Flúor',
      'Animación y conducción de eventos con dinámicas participativas',
      'Plataforma Infinity 360: videos Full HD, cámara lenta y entrega por QR',
      'Espejo Mágico Fotográfico y Fotocabina Premium con recuerdos e impresiones',
      'Show de Robots LED, máquinas de chispa fría, producción y asesoría'
    ],
    whatsapp: '56998975599',
    instagram: 'a7pro.cl',
    facebook: 'https://www.facebook.com/a7pro.cl',
    tiktok: 'https://www.tiktok.com/a7pro.cl',
    web: 'https://www.a7pro.cl'
  },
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
    id: '0KqRlwQJCxXT4JSEOiQqKPMHNkv2',
    nombre: 'Aurus Joyería',
    rubro: 'moda',
    desc: 'Joyería con red de 76 tiendas a nivel nacional y línea NOVIOS AURUS enfocada en el acompañamiento de las parejas para elegir sus argollas de matrimonio, además de fabricación de lingotes y comercialización de monedas de oro.',
    descLarga: 'Aurus Joyería es una empresa en Chile, parte de Farallones Holding, con una red de 76 tiendas a nivel nacional. Además, somos fabricantes de lingotes de oro de inversión y comercializamos monedas de oro. Por nuestra cobertura y trayectoria, somos la joyería con mayor presencia en Chile.\n\nNuestra línea NOVIOS AURUS se encarga del acompañamiento de las parejas en la elección de sus argollas. El matrimonio marca el comienzo de una nueva etapa y cada detalle merece ser elegido con tiempo, dedicación y cariño. Entendemos que cada pareja es la representación de un amor único y especial por lo que queremos que cada pareja tenga las argollas de sus sueños, unas argollas que los represente y sean el vínculo sempiterno de un amor sin límites.',
    imagen: 'assets/proveedores/fotos/aurus-joyeria-2.jpg',
    fotos: [
      'assets/proveedores/fotos/aurus-joyeria-2.jpg',
      'assets/proveedores/fotos/aurus-joyeria-1.jpg',
      'assets/proveedores/fotos/aurus-joyeria-3.jpg',
      'assets/proveedores/fotos/aurus-joyeria-4.jpg',
      'assets/proveedores/fotos/aurus-joyeria-5.jpg'
    ],
    servicios: [
      'Línea NOVIOS AURUS: acompañamiento a parejas en la elección de sus argollas',
      'Argollas de matrimonio',
      'Red de 76 tiendas a nivel nacional',
      'Fabricación de lingotes de oro de inversión',
      'Comercialización de monedas de oro'
    ],
    whatsapp: '56712616341',
    instagram: 'aurusjoyeria',
    facebook: 'https://www.facebook.com/Aurusjoyeria/?locale=es_LA',
    tiktok: 'https://www.tiktok.com/@aurusjoyeriacl',
    web: 'https://www.aurusjoyeria.cl/'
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
    id: 'T8RtnKm0PqejN83wNnNCzM2Gk853',
    nombre: 'BEZUVA',
    rubro: 'diseno',
    desc: 'Empresa familiar con 6 años de experiencia dedicada a crear detalles únicos y personalizados para matrimonios y todo tipo de celebraciones: diseño y elaboración de invitaciones, souvenirs, recuerdos personalizados y detalles especiales.',
    descLarga: 'Bezuva es una empresa familiar con 6 años de experiencia dedicados a crear detalles únicos y personalizados para matrimonios y todo tipo de celebraciones.\n\nNuestro trabajo nace de la pasión por crear, la dedicación y el cariño que ponemos en cada proyecto, cuidando cada detalle para entregar productos que reflejen la identidad, los sueños y el estilo de cada cliente.\n\nA lo largo de estos seis años hemos crecido como emprendimiento, llevando nuestras creaciones a distintas ciudades de la Región del Maule y extendiendo nuestro servicio a todo Chile mediante envíos a otras regiones.\n\nNos enorgullece ser parte de historias especiales, aportar creatividad a cada celebración y demostrar que detrás de cada detalle existe una familia que trabaja con compromiso y amor.',
    imagen: 'assets/proveedores/fotos/bezuva-4.jpg',
    fotos: [
      'assets/proveedores/fotos/bezuva-4.jpg',
      'assets/proveedores/fotos/bezuva-2.jpg',
      'assets/proveedores/fotos/bezuva-1.jpg',
      'assets/proveedores/fotos/bezuva-3.jpg',
      'assets/proveedores/fotos/bezuva-5.jpg'
    ],
    servicios: [
      'Diseño y elaboración de invitaciones',
      'Souvenirs',
      'Recuerdos personalizados',
      'Detalles especiales para matrimonios y celebraciones',
      'Envíos a todo Chile'
    ],
    whatsapp: '56958472604',
    instagram: 'bezuva.desing',
    facebook: 'https://www.facebook.com/share/1ELxeqYB4c/'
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
    id: 'TjscfiSUERNtxxGqIBTHlyWAzRh2',
    nombre: 'Centro de Eventos Olimpo',
    rubro: 'infraestructura',
    desc: 'Complejo integral compuesto por tres salones versátiles adaptables a cualquier capacidad y estilo, amplias áreas verdes y Apart Hotel para la comodidad de usted y sus invitados.',
    descLarga: '¡Donde cada celebración cobra vida!\n\nExperimente la fusión de la elegancia clásica y la energía contemporánea en el centro de eventos más exclusivo de Curicó. Descubra nuestro complejo integral diseñado para superar sus expectativas. Un centro de eventos inigualable compuesto por tres salones versátiles adaptables a cualquier capacidad y estilo, amplias áreas verdes, y nuestro exclusivo Apart Hotel para brindar comodidad total a usted y sus invitados.',
    imagen: 'assets/proveedores/fotos/centro-de-eventos-olimpo-4.jpg',
    fotos: [
      'assets/proveedores/fotos/centro-de-eventos-olimpo-4.jpg',
      'assets/proveedores/fotos/centro-de-eventos-olimpo-2.jpg',
      'assets/proveedores/fotos/centro-de-eventos-olimpo-1.jpg',
      'assets/proveedores/fotos/centro-de-eventos-olimpo-3.jpg',
      'assets/proveedores/fotos/centro-de-eventos-olimpo-5.jpg'
    ],
    servicios: [
      'Gastronomía',
      'Ambientación',
      'Jefa de protocolo',
      'Wedding planner'
    ],
    whatsapp: '56978600627',
    instagram: 'eventosolimpocurico',
    facebook: 'https://facebook.com/centtodeeventosolimpo',
    web: 'http://olimpocentrodeeventoscurico.cl'
  },
  {
    id: 'kt6NOCMMSgZRdyxXK27Jvfa7nFw1',
    nombre: 'Ceviches don ceviche',
    rubro: 'gastronomia',
    desc: 'Emprendimiento gastronómico con 10 años de experiencia dedicado a ceviches frescos, bowls, gohan y ensaladas, llevando a celebraciones y eventos su carro móvil de ceviches, barra y shots de ceviche.',
    descLarga: 'Ceviches Don Ceviche es un emprendimiento gastronómico con 10 años de experiencia, dedicado a ofrecer ceviches frescos, bowls, gohan y ensaladas, preparados con ingredientes de calidad y mucho sabor. Nos especializamos en comida rápida, saludable y deliciosa.\n\nAdemás, llevamos nuestra experiencia a celebraciones y eventos con nuestro carro móvil de ceviches y shots de ceviche, ofreciendo una propuesta original, fresca y sofisticada para hacer de cada ocasión un momento especial. Realizamos servicios para matrimonios, cumpleaños, bautizos, baby showers y eventos corporativos.',
    imagen: 'assets/proveedores/fotos/ceviches-don-ceviche-2.jpg',
    fotos: [
      'assets/proveedores/fotos/ceviches-don-ceviche-2.jpg',
      'assets/proveedores/fotos/ceviches-don-ceviche-1.jpg',
      'assets/proveedores/fotos/ceviches-don-ceviche-3.jpg',
      'assets/proveedores/fotos/ceviches-don-ceviche-4.jpg'
    ],
    servicios: [
      'Carro móvil de ceviches: estación de preparación y servicio en vivo',
      'Barra de ceviches: variedad de sabores y combinaciones',
      'Shots de ceviche: porciones individuales ideales para cócteles y celebraciones',
      'Estaciones gastronómicas: propuestas de Gohan y otras alternativas frescas',
      'Servicios para matrimonios, cumpleaños, bautizos, baby showers y eventos corporativos'
    ],
    whatsapp: '56993240990',
    instagram: 'ceviches_don_ceviche'
  },
  {
    id: 'H7LYMordFvfsFQfD63Xcgr1PAR63',
    nombre: 'CMora Estilista',
    rubro: 'moda',
    desc: 'Estilista profesional con más de 10 años de experiencia en el mundo de la belleza, ofreciendo servicio exclusivo a domicilio en peinados, maquillaje, uñas y coloración.',
    descLarga: 'Soy estilista profesional con más de 10 años de experiencia en el mundo de la belleza, ofreciendo un servicio exclusivo a domicilio para brindar comodidad y una atención personalizada a cada clienta.\n\nMi pasión es realzar la belleza natural de cada persona, cuidando cada detalle y creando estilos únicos para cada ocasión. Me diferencia la dedicación, el compromiso y el amor por mi trabajo, entregando una experiencia de belleza profesional en la comodidad de tu hogar.\n\nMe especializo en peinados, maquillaje, uñas y coloración, entre otros servicios.',
    imagen: 'assets/proveedores/fotos/cmora-estilista-1.jpg',
    fotos: [
      'assets/proveedores/fotos/cmora-estilista-1.jpg',
      'assets/proveedores/fotos/cmora-estilista-3.jpg',
      'assets/proveedores/fotos/cmora-estilista-2.jpg',
      'assets/proveedores/fotos/cmora-estilista-4.jpg',
      'assets/proveedores/fotos/cmora-estilista-5.jpg'
    ],
    servicios: [
      'Peinados',
      'Maquillaje',
      'Uñas',
      'Coloración',
      'Servicio exclusivo a domicilio con atención personalizada'
    ],
    whatsapp: '56984454794',
    instagram: 'cmora.estilista'
  },
  {
    id: 'i7qJOfIetaXdA71pswHNnHkDtJB2',
    nombre: 'Cristián Devia Fotografía',
    rubro: 'audiovisual',
    desc: 'Fotografía, video, Dron y Photobook para matrimonios. Más de 120 bodas de experiencia con equipo de hasta cinco personas, 10 horas de trabajo, 9 años de trayectoria y ganador del Wedding Award.',
    descLarga: 'Fotografía, video, Dron y Photobook. Más de 120 matrimonios de experiencia fotografiando grandes bodas en las viñas, hoteles, haciendas y centros de eventos más exclusivos y renombrados del valle de Colchagua y toda la sexta región, incluyendo también el valle del Cachapoal y Maipo, y desde 2026, Maule.\n\nOfrecemos fotografía y video con equipo de hasta cinco personas, 10 horas de trabajo, servicio de alto nivel en todo ámbito, 9 años de experiencia y grandes resultados, dirigido mayoritariamente a matrimonios de alto perfil. Ganador del Wedding Award.',
    imagen: 'assets/proveedores/fotos/cristian-devia-1.jpg',
    fotos: [
      'assets/proveedores/fotos/cristian-devia-1.jpg',
      'assets/proveedores/fotos/cristian-devia-2.jpg',
      'assets/proveedores/fotos/cristian-devia-3.jpg',
      'assets/proveedores/fotos/cristian-devia-4.jpg',
      'assets/proveedores/fotos/cristian-devia-5.jpg'
    ],
    servicios: [
      'Fotografía y video con equipo de hasta cinco personas',
      '10 horas de trabajo en matrimonios',
      'Tomas aéreas con Dron',
      'Photobook incluido',
      '9 años de experiencia y más de 120 matrimonios (Ganador del Wedding Award)'
    ],
    whatsapp: '56935815346',
    instagram: 'cristian.devia.bodas'
  },
  {
    id: 'T621blCd6ePIJtM4Nne9kpaCoL92',
    nombre: 'Dulces y Copas',
    rubro: 'gastronomia',
    desc: 'Bar móvil maulino con servicio personalizado de coctelería premium tradicional y de autor, con y sin alcohol (mocktails y jugos), charcutería, snacks dulces y salados, y concursos para niñas, niños, adolescentes y adultos.',
    descLarga: 'Somos un bar móvil maulino que ofrece un nuevo concepto para las celebraciones, donde podrás disfrutar de un servicio personalizado de coctelería, charcutería, snacks dulces y salados como nunca antes lo has vivido.\n\nNos destacamos por entregar una atención cercana, pero con estándares internacionales. Elevamos tu experiencia y la de tus invitados al más alto nivel. Todos disfrutan por igual: niñas, niños, adolescentes y adultos!',
    logo: 'assets/proveedores/fotos/dulces-y-copas-4.jpg',
    imagen: 'assets/proveedores/fotos/dulces-y-copas-2.jpg',
    fotos: [
      'assets/proveedores/fotos/dulces-y-copas-2.jpg',
      'assets/proveedores/fotos/dulces-y-copas-1.jpg',
      'assets/proveedores/fotos/dulces-y-copas-3.jpg',
      'assets/proveedores/fotos/dulces-y-copas-5.jpg',
      'assets/proveedores/fotos/dulces-y-copas-4.jpg'
    ],
    servicios: [
      'Servicio personalizado de coctelería premium tradicional y de autor',
      'Opciones con y sin alcohol (mocktails y jugos)',
      'Charcutería',
      'Snacks dulces y salados',
      'Concursos'
    ],
    whatsapp: '56982200549',
    instagram: 'dulcesycopas'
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
    nombre: 'Entre platos y Momentos',
    rubro: 'infraestructura',
    desc: 'Producción integral, banquetería y arriendo de implementación para matrimonios: carpas, mobiliario, vajilla y cristalería con planificación completa de principio a fin.',
    descLarga: 'Entre platos y Momentos ofrece soluciones integrales para la realización de matrimonios y celebraciones, acompañando a cada pareja desde la planificación inicial hasta el montaje y ejecución completa del evento.\n\nContamos con tres líneas de servicio que pueden contratarse de forma integrada o independiente: organización y producción completa del evento, servicio de banquetería de alta gastronomía y arriendo de implementación (carpas, mesas de madera y vestidas, sillas, vajilla, cristalería y equipamiento completo para eventos, con proveedores asociados).',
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
      'Arriendo de mobiliario (mesas rústicas, vestidas y sillas)',
      'Arriendo de vajilla, cristalería y mantelería completa'
    ],
    whatsapp: '56959088421',
    instagram: 'entreplatosymomentos'
  },
  {
    id: 'aw4bvLHiYNNERGou18JXlNsOt3I2',
    nombre: 'Kintu, detalles con alma',
    rubro: 'diseno',
    desc: 'Empresa familiar con 20 años de experiencia y trayectoria en el rubro del diseño, papelería y decoración de bodas y eventos: papelería inicial (invitaciones), papelería complementaria, recuerdos y complementos decorativos.',
    descLarga: 'Kintu es una empresa familiar de la Región del Maule con 20 años de experiencia y trayectoria en el rubro del diseño, papelería y decoración de Bodas y eventos. Con nosotros encontrarás desde tu papelería inicial (invitaciones), papelería complementaria, recuerdos y mucho más.',
    imagen: 'assets/proveedores/fotos/kintu-1.jpg',
    fotos: [
      'assets/proveedores/fotos/kintu-1.jpg',
      'assets/proveedores/fotos/kintu-2.jpg',
      'assets/proveedores/fotos/kintu-3.jpg',
      'assets/proveedores/fotos/kintu-4.jpg',
      'assets/proveedores/fotos/kintu-5.jpg'
    ],
    servicios: [
      'Invitaciones',
      'Recuerdos',
      'Papelería complementaria',
      'Complementos decorativos'
    ],
    whatsapp: '56932140127',
    instagram: 'kintudetallesconalma',
    facebook: 'https://facebook.com/kintudetallesconalma',
    tiktok: 'http://tiktok.com/kintudetallesconalma',
    web: 'http://kintu-red.vercel.app'
  },
  {
    id: 'ZVU0hw7qOQYMEF9ZUzPXXSqfakS2',
    nombre: 'KR Fotografía',
    rubro: 'audiovisual',
    desc: 'Jorge Carriel, fotógrafo de bodas con más de 10 años de experiencia documentando emociones auténticas, miradas reales y momentos espontáneos desde los preparativos hasta la fiesta, con paquetes Full Boda, Premium y Civil.',
    descLarga: 'Hola, soy Jorge Carriel, fotógrafo de Bodas, con más de 10 años de experiencia. Mi trabajo se centra en capturar emociones auténticas, miradas reales y momentos que cuentan historias.\n\nCada boda es irrepetible; mi objetivo es documentarlas de forma auténtica, capturando emociones, detalles y momentos espontáneos desde el inicio hasta el final. Cada imagen está pensada para contar la historia auténtica de tu boda, con toda la emoción, naturalidad y sensibilidad que merece. Desde los preparativos hasta el último abrazo, acompaño cada momento con discreción y una mirada atenta.\n\nCuento con 3 paquetes fotográficos que se pueden adaptar a tus necesidades:\n• Full Boda: Cobertura completa (Getting ready, Ceremonia, Sesión familiar, Sesión novios y Fiesta hasta las 01:00 am), 350 fotografías editadas en Google Drive, Photobook Novios 30x30 cm de 70 páginas, video horizontal (4 a 6 min) y extractos de video sin editar (entrega de 3 a 4 semanas).\n• Premium: Cobertura completa (Ceremonia, Sesión familiar, Sesión novios y Fiesta hasta las 01:00 am), 250 fotografías editadas en Google Drive, Photobook Novios 30x30 cm de 50 páginas, video horizontal (4 a 6 min) y extractos de video sin editar (entrega de 3 a 4 semanas).\n• Civil: Cobertura del Civil, sesión de recién casados y familiar a la salida, 50 fotografías editadas en alta resolución vía Google Drive (entrega en 2 semanas).',
    imagen: 'assets/proveedores/fotos/kr-fotografia-2.jpg',
    fotos: [
      'assets/proveedores/fotos/kr-fotografia-2.jpg',
      'assets/proveedores/fotos/kr-fotografia-1.jpg',
      'assets/proveedores/fotos/kr-fotografia-3.jpg',
      'assets/proveedores/fotos/kr-fotografia-4.jpg',
      'assets/proveedores/fotos/kr-fotografia-5.jpg'
    ],
    servicios: [
      'Paquete Full Boda: cobertura desde getting ready hasta fiesta (01:00 am), 350 fotos y Photobook 70 págs.',
      'Paquete Premium: ceremonia, sesiones y fiesta (01:00 am), 250 fotos y Photobook 50 págs.',
      'Paquete Civil: cobertura de ceremonia civil, sesión recién casados/familiar y 50 fotos editadas',
      'Video horizontal de la boda (4 a 6 minutos) y extractos de video sin editar (Full Boda y Premium)',
      'Entrega digital vía Google Drive en alta resolución'
    ],
    whatsapp: '56957933548',
    instagram: 'kou_raw',
    web: 'https://kourawfotografia.my.canva.site/'
  },
  {
    id: 'eN4rr1fzZBgQNKk9VVbFn03ITcB3',
    nombre: 'M&P Eventos',
    rubro: 'animacion',
    desc: 'Empresa dedicada a la entretención para matrimonios, cumpleaños, aniversarios y celebraciones, con experiencias y servicios tecnológicos como Magic Mirror, Álbum de Recuerdos, plataforma 360°, audio guestbook y chispas frías.',
    descLarga: 'M&P Eventos es una empresa de Constitución dedicada a la entretención, especialmente en hacer eternos momentos inolvidables a través de recuerdos que quedarán plasmados gracias a nuestros productos. Ofrece experiencias innovadoras y servicios tecnológicos como Magic Mirror, Álbum de Recuerdos, plataforma 360°, audio guestbook y chispas frías para matrimonios, cumpleaños, aniversarios y otras celebraciones, creando momentos únicos e inolvidables.\n\nM&P Eventos facilita la organización y el entretenimiento de celebraciones, ofreciendo servicios personalizados que permiten disfrutar de cada momento sin preocupaciones. Además, ayuda a transformar las fotografías, mensajes y experiencias de los invitados en recuerdos físicos y digitales que perduran en el tiempo.\n\nSu propósito es convertir cada celebración en una experiencia única, combinando tecnología, creatividad, elegancia y recuerdos inolvidables.',
    imagen: 'assets/proveedores/fotos/myp-eventos-2.jpg',
    fotos: [
      'assets/proveedores/fotos/myp-eventos-2.jpg',
      'assets/proveedores/fotos/myp-eventos-1.jpg',
      'assets/proveedores/fotos/myp-eventos-3.jpg',
      'assets/proveedores/fotos/myp-eventos-4.jpg',
      'assets/proveedores/fotos/myp-eventos-5.jpg'
    ],
    servicios: [
      'Magic Mirror: espejo interactivo para capturar fotografías de los invitados',
      'Álbum de recuerdos: libro personalizado para pegar fotos del Magic Mirror y escribir mensajes y dedicatorias',
      'Plataforma 360°: videos dinámicos y entretenidos desde distintos ángulos',
      'Audio Guestbook: teléfono para grabar mensajes de voz y saludos',
      'Chispas frías: efectos visuales para destacar momentos especiales'
    ],
    whatsapp: '56996955131',
    instagram: 'myp.eventoss',
    facebook: 'https://www.facebook.com/share/1JmPRBu5cZ/?mibextid=wwXIfr'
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
    id: '4YUSDv0YR8MsCOIJwsRoUpDaYMI3',
    nombre: 'Photo Click',
    rubro: 'animacion',
    destacado: true,
    desc: 'Entretenimiento, experiencias y momentos inolvidables para matrimonios, cumpleaños, graduaciones, eventos corporativos y fiestas especiales, con distintas alternativas para que tus invitados disfruten y participen.',
    descLarga: '¡Creamos experiencias para celebrar juntos!\nEn Photo Click llevamos entretenimiento, experiencias y momentos inolvidables a todo tipo de celebraciones.\n\nYa sea un matrimonio, cumpleaños, graduación, evento corporativo o una fiesta especial, contamos con distintas alternativas para que tus invitados disfruten, participen y se lleven un recuerdo increíble.',
    imagen: 'assets/proveedores/fotos/photo-click-1.jpg',
    fotos: [
      'assets/proveedores/fotos/photo-click-1.jpg',
      'assets/proveedores/fotos/photo-click-2.jpg',
      'assets/proveedores/fotos/photo-click-3.jpg',
      'assets/proveedores/fotos/photo-click-4.jpg',
      'assets/proveedores/fotos/photo-click-5.jpg'
    ],
    servicios: [
      'Cabina Fotográfica / Cámara 360 / Black & White',
      'Glitter Bar / VideoBook / AudioBook',
      'Mirror Men / Robots Led',
      'Baile de Novios / Pistolas CO2',
      'Cabezones Show / Ted y Simi / VS Reggaeton / Casa de Papel'
    ],
    whatsapp: '56952350177',
    instagram: 'photoclickchile',
    facebook: 'https://www.facebook.com/photoclickchile/',
    tiktok: 'https://www.tiktok.com/@photoclickchile',
    web: 'https://photoclick.cl/'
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
  },
  {
    id: 'YDF6JAEkK2MQSiRCU78Fe9nbnph1',
    nombre: 'Torrealba joyas',
    rubro: 'moda',
    desc: 'Jean Torrealba, joyero, orfebre y profesor con más de 24 años dedicados a la alta joyería: creación y fabricación de argollas de matrimonio, anillos de compromiso, y clases y talleres de joyería.',
    descLarga: 'Soy Jean Torrealba, joyero, orfebre y profesor. Con más de 24 años dedicados al mundo de la alta joyería, mi vida es el noble oficio de la orfebrería. Mi trabajo abarca la creación, fabricación y enseñanza, donde cada día es una oportunidad para transformar metales puros en obras de arte eternas.',
    imagen: 'assets/proveedores/fotos/torrealba-joyas-5.jpg',
    fotos: [
      'assets/proveedores/fotos/torrealba-joyas-5.jpg',
      'assets/proveedores/fotos/torrealba-joyas-3.jpg',
      'assets/proveedores/fotos/torrealba-joyas-1.jpg',
      'assets/proveedores/fotos/torrealba-joyas-2.jpg',
      'assets/proveedores/fotos/torrealba-joyas-4.jpg'
    ],
    servicios: [
      'Argollas de matrimonio',
      'Anillos de compromiso',
      'Clases y talleres de joyería'
    ],
    whatsapp: '56950082045',
    instagram: 'torrealbajoyas',
    facebook: 'https://facebook.com/torrealbajoyas',
    web: 'https://www.torrealbajoyas.cl'
  },
  {
    id: 'QdVDj1bppKNpqp6OwNXMvFmV3JI3',
    nombre: 'Víctor saxofonista',
    rubro: 'produccion',
    desc: 'Víctor Aguayo, saxofonista profesional: música en vivo con un repertorio versátil para matrimonios, ceremonias, cócteles, recepciones, eventos corporativos y celebraciones especiales.',
    descLarga: 'VÍCTOR AGUAYO — SAXOFONISTA PROFESIONAL\n\nLa música que transforma momentos en recuerdos inolvidables.\n\nDisfruta de una experiencia musical única con Víctor Aguayo, saxofonista profesional, quien lleva la magia y elegancia del saxofón a todo tipo de celebraciones y eventos.\n\nCon un repertorio versátil y una interpretación llena de emoción, cada presentación está pensada para crear ambientes especiales, sorprender a tus invitados y convertir cada ocasión en un momento inolvidable.\n\nTu celebración merece una banda sonora especial. Disfruta de la interpretación en vivo de Víctor Aguayo y entrega a tus invitados una experiencia musical diferente, elegante y llena de emociones.',
    imagen: 'assets/proveedores/fotos/victor-saxofonista-5.jpg',
    fotos: [
      'assets/proveedores/fotos/victor-saxofonista-5.jpg',
      'assets/proveedores/fotos/victor-saxofonista-2.jpg',
      'assets/proveedores/fotos/victor-saxofonista-3.jpg',
      'assets/proveedores/fotos/victor-saxofonista-4.jpg',
      'assets/proveedores/fotos/victor-saxofonista-1.jpg'
    ],
    servicios: [
      'Matrimonios y ceremonias',
      'Cumpleaños y aniversarios',
      'Eventos corporativos y empresariales',
      'Cócteles y recepciones',
      'Celebraciones familiares, graduaciones y eventos especiales'
    ],
    whatsapp: '56958778298',
    instagram: 'saxofonistavictor',
    facebook: 'https://www.facebook.com/share/1V7rjVduBU/?mibextid=wwXIfr'
  }
];
