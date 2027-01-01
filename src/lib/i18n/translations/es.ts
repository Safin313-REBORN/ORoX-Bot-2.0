import type { TranslationDictionary } from "../types";

export const es: TranslationDictionary = {
  nav: {
    experience: "Experiencia",
    features: "Funciones",
    shop: "Tienda",
    about: "Nosotros",
    updates: "Novedades",
    account: "Cuenta",
    viewOnly: "Solo vista",
    cart: "Carrito",
    joinWaitlist: "Unirse a la lista",
    featureDemos: "Demos de funciones",
    howItWorks: "Cómo funciona",
    faq: "Preguntas",
    accountSignIn: "Cuenta / Iniciar sesión",
    accountViewOnly: "Cuenta (Solo vista)",
    languageLabel: "Seleccionar idioma",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    openCart: "Abrir carrito",
  },
  hero: {
    badge: "Compañero de escritorio · Versión 1",
    titlePrefix: "Tu escritorio,",
    titleAccent: "vivo.",
    subtitle:
      "ORoX reacciona al tacto, los sacudidas y el movimiento con expresiones llenas de vida. Muestra la hora y el clima, habla por ti y te acompaña con o sin conexión.",
    ctaPrimary: "Acceso anticipado",
    ctaSecondary: "Ver cómo reacciona",
  },
  marquee: {
    row1: ["Tacto", "Agita", "Habla", "Vibra", "Brilla"],
    row2: ["Juega", "Recuerda", "Online", "Offline"],
  },
  showcase: {
    intro:
      "ORoX es un nuevo compañero de escritorio con expresiones vivas y personalidad táctil. Reacciona a tu tacto, cambia de cuerpo en un clic, se empareja en segundos y llena de vida tu espacio.",
    items: [
      {
        tag: "01 · Expresiones vivas",
        title: "Un mundo interior abundante",
        desc: "Su brillante pantalla RGB de 1.3″ muestra cómo se siente: desde parpadeos tranquilos y sonrisas alegres hasta ojos brillantes de emoción durante todo el día.",
        alt: "Fila de siete robots ORoX mostrando expresiones faciales naranjas",
      },
      {
        tag: "02 · Tacto capacitivo",
        title: "Responde al tacto",
        desc: "Una suave caricia en su cabeza despierta una cálida reacción. Cada toque activa emociones naturales, ronroneos hápticos y sonidos juguetones.",
        alt: "Mano acariciando suavemente la cabeza de ORoX con una sonrisa feliz",
      },
      {
        tag: "03 · Diseño modular",
        title: "Cambia de cuerpo al instante",
        desc: "Gira la base y coloca un nuevo estilo —desde el clásico carbón hasta carcasas temáticas— y combínalo desde la app de ORoX.",
        alt: "Manos acoplando la cabeza de ORoX en un cuerpo intercambiable junto a trajes Hawaii, Vaquero y Drácula y la app ORoX",
      },
      {
        tag: "04 · Configuración al instante",
        title: "Escanea y empareja en segundos",
        desc: "Apunta tu teléfono al código QR en la pantalla de ORoX para conectarlo por Wi-Fi y Bluetooth 5 (BLE) sin complicaciones, solo o en pareja.",
        alt: "Smartphone escaneando el código QR en la pantalla de ORoX junto a otro compañero ORoX",
      },
      {
        tag: "05 · Energía y USB-C",
        title: "Carga rápida en 60 min y control",
        desc: "Conecta el puerto USB-C trasero para carga rápida en 60 minutos, revisa la batería en vivo en la app o usa el interruptor físico ON/OFF cuando quieras.",
        alt: "Vista trasera de ORoX cargando por USB-C con interruptor ON/OFF y tarjeta de carga rápida al 98%",
      },
    ],
  },
  manual: {
    badge: "Manual de usuario · V1.0",
    heading: "Manual de ORoX Bot",
    subtitle:
      "Explora las 10 páginas ilustradas aquí mismo o descarga la guía completa en PDF para consultarla sin conexión.",
    downloadPdf: "Descargar manual (PDF)",
    openPdf: "Abrir PDF",
    metaInfo: "PDF · 10 páginas · V1.0",
    prev: "Anterior",
    next: "Siguiente",
    pageLabel: "Página",
    chapters: [
      {
        title: "Portada · V1.0",
        summary: "Guía oficial rápida y manual completo de ORoX Bot V1.0.",
      },
      {
        title: "En la caja",
        summary: "Incluye 1× ORoX Bot, 1× manual impreso y 1× cable USB-C.",
      },
      {
        title: "1.2 Cuerpo y botones",
        summary:
          "Mapa frontal y trasero: sensor táctil, altavoces duales, pantalla RGB, Wi-Fi/BLE 5, cuerpo intercambiable, sensor de movimiento, micrófono, USB-C, batería, motor háptico e interruptor ON/OFF.",
      },
      {
        title: "Cuerpos y temas",
        summary:
          "Cambia entre el cuerpo clásico y estilos temáticos: Cowboy, Drácula, Baby y Hawái.",
      },
      {
        title: "Modos",
        summary:
          "Reconoce el estado regular, modo chat online y emparejamiento QR Couple ID.",
      },
      {
        title: "2.1 Tipos de interacción",
        summary:
          "Interactúa con toques, pulsaciones, sacudidas y caricias repetidas.",
      },
      {
        title: "2.2 Cambio de emoción",
        summary:
          "Cambia de ánimo con pulsación corta (1×), toque (2×) y caricias; se duerme solo al estar inactivo.",
      },
      {
        title: "3.1 Voz sin conexión",
        summary:
          "Di “Hi ORoX” encendido para activarlo y usar comandos offline durante 10 segundos.",
      },
      {
        title: "Biblioteca de comandos",
        summary:
          "16 comandos de voz offline para dormir, volumen, sonido, reacciones y red.",
      },
      {
        title: "4. Seguridad y carga",
        summary:
          "Carga rápida USB-C de 60 min (5V 600mA), avisos de batería (<20%, <10%) y actualizaciones online/USB.",
      },
    ],
  },
  dayStory: {
    eyebrow: "Un día en tu escritorio",
    chapters: [
      {
        time: "07:30",
        title: "Buenos días",
        desc: "La luz cálida del amanecer ilumina tu escritorio. ORoX despierta, revisa el clima y te saluda antes de empezar el día.",
      },
      {
        time: "09:00",
        title: "Modo concentración",
        desc: "El enfoque se activa. Luz fresca, mirada concentrada y suaves avisos Pomodoro cada 25 minutos.",
      },
      {
        time: "12:30",
        title: "Un toque entre reuniones",
        desc: "Toca su cabeza para una pausa alegre: un saltito feliz, un suave ronroneo háptico y un corazón flotante.",
      },
      {
        time: "15:00",
        title: "Dilo por mí",
        desc: "Escribe una nota en la app y ORoX la dirá en voz alta desde tu escritorio; sin micrófono en la v1.",
      },
      {
        time: "18:30",
        title: "Sacude el día",
        desc: "Levanta a ORoX y agítalo un poco: su sensor de movimiento activa mareos divertidos y un bamboleo gracioso.",
      },
      {
        time: "22:30",
        title: "Luces bajas",
        desc: "La habitación se atenúa. Su carcasa entra en modo nocturno mientras sus ojos naranjas se quedan dormidos.",
      },
    ],
  },
  bento: {
    eyebrow: "Nueve cosas en una",
    headingLine1: "Cuerpo pequeño.",
    headingLine2: "Gran personalidad.",
    subtitle: "Pasa el cursor y toca las tarjetas. Todo aquí está vivo.",
    moods: {
      idle: "reposo",
      happy: "feliz",
      love: "amor",
      dizzy: "mareado",
      sleepy: "dormido",
      angry: "enojado",
      wink: "guiño",
      purr: "ronroneo",
    },
    tiles: {
      emotions: {
        title: "Emociones vivas",
        desc: "El tacto, el movimiento y los sacudidas activan decenas de caras.",
      },
      display: {
        title: "Pantalla RGB de 1.3″",
        desc: "Color vibrante, tamaño compacto.",
      },
      sound: {
        title: "Sonido",
        desc: "Pitidos, tonos y una voz.",
      },
      speak: {
        title: "Habla por ti",
        desc: "Escribe en tu teléfono. ORoX lo dice.",
        typedQuote: "“Hola equipo, empezamos en cinco minutos.”",
      },
      vibration: {
        title: "Vibración",
        desc: "Un ronroneo, un toque, un aviso.",
      },
      timeWeather: {
        title: "Hora y clima",
        desc: "Siempre a la vista.",
      },
      phoneApp: {
        title: "App móvil",
        desc: "Contrólalo desde tu bolsillo.",
        appRows: {
          mood: "Ánimo",
          happy: "Feliz",
          speak: "Hablar",
          focus: "Enfoque",
          sync: "Sinc.",
        },
      },
      modes: {
        title: "Online y offline",
        desc: "Nunca se apaga cuando cae el Wi-Fi.",
        online: "Online",
        offline: "Offline",
        onlineItems: ["Clima en vivo", "Voz desde el móvil", "Actualizaciones"],
        offlineItems: [
          "Todas las emociones",
          "Reloj y temporizadores",
          "Tacto y vibración",
        ],
      },
      buddy: {
        title: "Compañero diario",
        desc: "Avisos, temporizadores y compañía diaria.",
        todos: {
          stretch: "Levántate y estírate",
          water: "Bebe un poco de agua",
          focus: "Sesión de enfoque · 25:00",
        },
      },
    },
  },
  speak: {
    eyebrow: "Voz desde tu móvil",
    headingLine1: "Escríbelo.",
    headingLine2: "ORoX lo dice.",
    desc: "Envía palabras desde la app y ORoX las dice en voz alta. La entrada de voz llega en la próxima versión.",
    defaultMessage: "La reunión empieza en cinco minutos.",
    ariaLabel: "Mensaje",
    button: "Hablar",
  },
  anatomy: {
    eyebrow: "Cuerpo y botones · Interior",
    heading: "Anatomía de ORoX",
    frontView: "Vista frontal",
    backView: "Vista trasera",
    frontBadge: "Frente",
    backBadge: "Atrás",
    xray: "Rayos X",
    solid: "Sólido",
    disclaimer:
      "Ilustración. La distribución interna y las piezas exactas son un concepto hasta el hardware final.",
    xraySliderLabel: "Transparencia de rayos X",
    parts: {
      touch: {
        label: "Sensor táctil",
        status: "Superior · Activo",
        desc: "El sensor capacitivo superior detecta toques suaves y prolongados para ronroneos y corazones.",
      },
      speaker: {
        label: "Altavoz",
        status: "Dual · Orejas",
        desc: "Altavoces izquierdo y derecho integrados en ambas orejas naranjas para sonidos claros y voz.",
      },
      display: {
        label: "Pantalla",
        status: "1.3″ RGB",
        desc: "Pantalla brillante con borde ámbar para expresiones vivas, reloj y clima.",
      },
      wireless: {
        label: "Wi-Fi, Bluetooth 5 (BLE)",
        status: "Online + Offline",
        desc: "Se sincroniza con la app por Wi-Fi y BLE 5 manteniendo las emociones listas sin conexión.",
      },
      body: {
        label: "Cuerpo intercambiable",
        status: "Modular",
        desc: "Carcasa inferior desmontable para cambiar ediciones o personalizar tu ORoX fácilmente.",
      },
      motion: {
        label: "Sensor de movimiento",
        status: "IMU · Activo",
        desc: "Detecta sacudidas, inclinaciones y giros rápidos para animaciones juguetonas.",
      },
      mic: {
        label: "Micrófono",
        status: "Ranura trasera",
        desc: "Abertura trasera para futuras mejoras de entrada de voz.",
      },
      usbc: {
        label: "USB-C",
        status: "Carga + Datos",
        desc: "Puerto USB-C trasero para carga rápida, energía continua y actualizaciones de firmware.",
      },
      battery: {
        label: "Batería + Placa de carga",
        status: "600mAh · 2+ h",
        desc: "Celda recargable de 600mAh con placa de carga integrada para más de 2 horas sin cable.",
      },
      motor: {
        label: "Motor de vibración",
        status: "Háptico",
        desc: "Actuador háptico para ronroneos sutiles, respuestas al tacto y avisos de enfoque.",
      },
      power: {
        label: "Encendido ON/OFF",
        status: "Interruptor físico",
        desc: "Interruptor deslizante trasero para encender o apagar ORoX al instante.",
      },
    },
  },
  specs: {
    eyebrow: "Especificaciones",
    heading: "Lo esencial.",
    rows: [
      ["Pantalla", "1.3″ RGB"],
      ["Interacción", "Tacto, sacudida y movimiento"],
      ["Respuesta", "Altavoz y vibración háptica"],
      ["Conectividad", "IoT con app móvil · modos online y offline"],
      ["Voz", "Lee texto del móvil · mejora planificada"],
      ["Batería · respaldo", "600mAh · 2+ horas"],
    ],
  },
  waitlist: {
    eyebrow: "Acceso anticipado",
    heading: "Conócelo primero.",
    desc: "Novedades del lanzamiento y precios iniciales, directo a tu correo.",
    placeholder: "tu@correo.com",
    button: "Unirse a la lista",
    emailAriaLabel: "Correo electrónico",
    joiningLabel: "Uniéndote",
    invalidEmail: "Introduce un correo válido.",
    successFallback: "Gracias. ORoX te saluda.",
    networkError: "Error de red. Inténtalo de nuevo.",
  },
  footer: {
    taglinePrefix: "Tu escritorio,",
    taglineAccent: "vivo.",
    desc: "Hardware táctil con pantalla RGB de 1.3″, emociones vivas, respuesta háptica y privacidad sin conexión.",
    inquiries: "Soporte, prensa y consultas de hardware · @oroxrobot",
    productHeading: "Producto",
    companyHeading: "Compañía",
    legalHeading: "Legal y licencia",
    links: {
      shopOrox: "Comprar ORoX v1",
      features: "Funciones",
      howItWorks: "Cómo funciona",
      companionApp: "App móvil",
      joinWaitlist: "Unirse a la lista",
      trackOrder: "Seguir pedido",
      aboutOrox: "Sobre ORoX",
      updatesBlog: "Novedades y blog",
      faq: "Preguntas frecuentes",
      contactUs: "Contacto",
      privacy: "Política de privacidad",
      terms: "Términos de servicio",
      license: "Licencia de hardware y software",
      cookies: "Política de cookies",
      refund: "Política de reembolso",
      shipping: "Política de envío",
      warranty: "Política de garantía",
    },
    copyright: "© 2026 ORoX Robotics. Todos los derechos reservados.",
    architectureNote:
      "Licencia de hardware y firmware ORoX v1 · Arquitectura offline-first",
  },
  cookie: {
    text: "Usamos almacenamiento esencial para el tema y analítica opcional si lo permites.",
    noticeLink: "Aviso de cookies",
    essentialOnly: "Solo esenciales",
    accept: "Aceptar",
  },
  chatbot: {
    askLabel: "Preguntar a ORoX",
    closeChat: "Cerrar chat",
    welcome:
      "¡Bip-bup! Soy el asistente de ORoX. Pregúntame sobre ORoX v1, precios, modo offline ¡o un chiste!",
    placeholder: "Pregunta sobre ORoX...",
    suggestions: [
      "¿Qué es ORoX?",
      "¿Funciona offline?",
      "¿Precio y colores?",
      "¿Cómo os contacto?",
    ],
  },
  shop: {
    eyebrow: "ORoX · Versión 1",
    tagline: "Un pequeño amigo de escritorio que de verdad siente.",
    priceLabel: "precio provisional · envío por confirmar",
    highlights: [
      "Muchas expresiones que reaccionan al tacto, sacudidas y movimiento",
      "Pantalla RGB de 1.3″ con sonido y vibración háptica",
      "Muestra hora y clima, dice tus palabras desde la app",
      "Funciona online y offline como tu compañero diario",
    ],
    colour: "Color",
    edition: "Edición",
    quantity: "Cantidad",
    buyNow: "Comprar ahora",
    trust: [
      ["Pago seguro", "Métodos de pago por confirmar"],
      ["Garantía", "90 días"],
      ["Devoluciones", "Sin devoluciones"],
    ],
    accordions: {
      whatItDoes: "Qué hace",
      whatItDoesItems: [
        "Emociones vivas con tacto, sacudida y movimiento",
        "Pantalla RGB de 1.3″",
        "Sonido y vibración",
        "Dice tus palabras desde el teléfono (voz próximamente)",
        "Hora y clima",
        "App móvil",
        "Modos online y offline",
        "Compañero y asistente de escritorio",
      ],
      specs: "Especificaciones",
      specsRows: [
        ["Pantalla", "1.3″ RGB"],
        ["Interacción", "Tacto, sacudida, movimiento"],
        ["Respuesta", "Altavoz, vibración háptica"],
        ["Conectividad", "IoT, app móvil, online y offline"],
        ["Batería · respaldo", "600mAh · 2+ horas"],
      ],
      inTheBox: "En la caja",
      inTheBoxItems: [
        "Unidad ORoX (Cabeza, Cuerpo o Combo)",
        "Llavero",
        "Manual de usuario",
        "Cable de carga",
        "Pegatina sorpresa",
      ],
      shipping: "Envíos y devoluciones",
      shippingItems: [
        { label: "Dentro de Dhaka:", value: "2–3 días hábiles" },
        { label: "Fuera de Dhaka:", value: "7 días" },
        { label: "Internacional:", value: "Próximamente" },
        {
          label: "Devoluciones y garantía:",
          value: "Sin devoluciones · 90 días de garantía",
        },
      ],
    },
  },
};
