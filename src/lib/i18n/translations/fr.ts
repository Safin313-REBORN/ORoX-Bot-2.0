import type { TranslationDictionary } from "../types";

export const fr: TranslationDictionary = {
  nav: {
    experience: "Expérience",
    features: "Fonctions",
    shop: "Boutique",
    about: "À propos",
    updates: "Actualités",
    account: "Compte",
    viewOnly: "Lecture seule",
    cart: "Panier",
    joinWaitlist: "Rejoindre la liste",
    featureDemos: "Démos",
    howItWorks: "Comment ça marche",
    faq: "FAQ",
    accountSignIn: "Compte / Connexion",
    accountViewOnly: "Compte (Lecture seule)",
    languageLabel: "Choisir la langue",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    openCart: "Ouvrir le panier",
  },
  hero: {
    badge: "Compagnon de bureau · Version 1",
    titlePrefix: "Votre bureau,",
    titleAccent: "vivant.",
    subtitle:
      "ORoX réagit au toucher, aux secousses et au mouvement avec des expressions vivantes. Il affiche l’heure et la météo, parle pour vous et reste à vos côtés, en ligne ou hors ligne.",
    ctaPrimary: "Accès anticipé",
    ctaSecondary: "Le voir réagir",
  },
  marquee: {
    row1: ["Toucher", "Secouer", "Parler", "Vibrer", "Briller"],
    row2: ["Jouer", "Rappeler", "En ligne", "Hors ligne"],
  },
  showcase: {
    intro:
      "ORoX est un nouveau compagnon de bureau doté d’expressions vivantes et d’une personnalité tactile. Il réagit à votre toucher, change de corps en un clic, se connecte en quelques secondes et rend votre bureau chaleureux et vivant.",
    items: [
      {
        tag: "01 · Expressions vivantes",
        title: "Un monde intérieur riche",
        desc: "Son écran RGB 1,3″ éclatant reflète son humeur : clignements apaisants, sourires radieux et regards étincelants tout au long de la journée.",
        alt: "Alignement de sept robots ORoX affichant des expressions orange lumineuses",
      },
      {
        tag: "02 · Toucher capacitif",
        title: "Réagit au toucher",
        desc: "Une douce caresse sur sa tête éveille une réaction chaleureuse. Chaque pression déclenche des émotions naturelles, un ronronnement haptique et de joyeux gazouillis.",
        alt: "Main caressant doucement la tête d’ORoX avec un visage souriant",
      },
      {
        tag: "03 · Design modulaire",
        title: "Corps interchangeables",
        desc: "Tournez la base et clipsez un nouveau style — du gris anthracite aux coques à thème — directement accordé depuis l’application ORoX.",
        alt: "Mains fixant la tête d’ORoX sur un corps interchangeable avec les tenues Hawaï, Cowboy, Dracula et l’app ORoX",
      },
      {
        tag: "04 · Configuration instantanée",
        title: "Scannez et associez en un instant",
        desc: "Pointez votre téléphone vers le QR code affiché sur ORoX pour le connecter en Wi-Fi et Bluetooth 5 (BLE), seul ou en duo.",
        alt: "Smartphone scannant le QR code sur l’écran d’ORoX à côté d’un second robot",
      },
      {
        tag: "05 · Énergie et USB-C",
        title: "Charge rapide 60 min et contrôle",
        desc: "Branchez le port USB-C arrière pour une charge rapide en 60 minutes, suivez la batterie dans l’app ou actionnez l’interrupteur ON/OFF à tout moment.",
        alt: "Vue arrière d’ORoX en charge USB-C avec interrupteur ON/OFF et carte 98% charge rapide 60 min",
      },
    ],
  },
  manual: {
    badge: "Manuel d’utilisation · V1.0",
    heading: "Manuel ORoX Bot",
    subtitle:
      "Parcourez les 10 pages illustrées ici ou téléchargez le guide PDF complet pour le consulter hors ligne.",
    downloadPdf: "Télécharger le manuel (PDF)",
    openPdf: "Ouvrir le PDF",
    metaInfo: "PDF · 10 pages · V1.0",
    prev: "Précédent",
    next: "Suivant",
    pageLabel: "Page",
    chapters: [
      {
        title: "Couverture · V1.0",
        summary: "Guide de démarrage rapide et manuel officiel ORoX Bot V1.0.",
      },
      {
        title: "Dans la boîte",
        summary: "Inclut 1× ORoX Bot, 1× manuel imprimé et 1× câble USB-C.",
      },
      {
        title: "1.2 Corps et boutons",
        summary:
          "Schéma avant/arrière : tactile, doubles haut-parleurs, écran RGB, Wi-Fi/BLE 5, corps interchangeable, capteur de mouvement, micro, USB-C, batterie, moteur vibrant et bouton ON/OFF.",
      },
      {
        title: "Corps et thèmes",
        summary:
          "Passez du corps classique aux coques Cowboy, Dracula, Baby et Hawaï.",
      },
      {
        title: "Modes",
        summary:
          "Identifiez l’état normal, le chat en ligne et l’appairage QR Couple ID.",
      },
      {
        title: "2.1 Types d’interaction",
        summary:
          "Interagissez par tapotement, pression, secousse et caresses répétées.",
      },
      {
        title: "2.2 Changement d’émotion",
        summary:
          "Alternez les humeurs avec pression courte (1×), double tap (2×) et caresses ; veille automatique.",
      },
      {
        title: "3.1 Voix hors ligne",
        summary:
          "Dites « Hi ORoX » pour le réveiller et lancer des commandes hors ligne pendant 10 secondes.",
      },
      {
        title: "Commandes vocales",
        summary:
          "16 commandes hors ligne intégrées : sommeil, volume, son, réactions et réseau.",
      },
      {
        title: "4. Sécurité et charge",
        summary:
          "Charge rapide USB-C en 60 min (5V 600mA), alertes batterie (<20 %, <10 %) et mises à jour online/USB.",
      },
    ],
  },
  dayStory: {
    eyebrow: "Une journée sur votre bureau",
    chapters: [
      {
        time: "07:30",
        title: "Bonjour",
        desc: "La douce lumière du matin éclaire le bureau. ORoX se réveille, vérifie la météo et vous salue avant le début de la journée.",
      },
      {
        time: "09:00",
        title: "Concentration",
        desc: "Le mode focus s’active. Lumière fraîche, regard concentré et doux rappels Pomodoro toutes les 25 minutes.",
      },
      {
        time: "12:30",
        title: "Une pause entre deux réunions",
        desc: "Touchez sa tête pour un petit bonheur instantané : un bond joyeux, un doux ronronnement haptique et un cœur flottant.",
      },
      {
        time: "15:00",
        title: "Dis-le pour moi",
        desc: "Écrivez un message dans l’application et ORoX le prononce à voix haute sur votre bureau — sans micro dans la v1.",
      },
      {
        time: "18:30",
        title: "Secouez la journée",
        desc: "Prenez ORoX et secouez-le doucement : son capteur de mouvement déclenche des yeux qui tournent et un rigolo balancement.",
      },
      {
        time: "22:30",
        title: "Lumières tamisées",
        desc: "La pièce s’assombrit. Sa coque anthracite passe en mode nuit tandis que ses yeux orange s’endorment paisiblement.",
      },
    ],
  },
  bento: {
    eyebrow: "Neuf fonctions en une",
    headingLine1: "Petit corps.",
    headingLine2: "Grande personnalité.",
    subtitle: "Survolez et touchez les cartes. Tout ici est vivant.",
    moods: {
      idle: "calme",
      happy: "heureux",
      love: "amour",
      dizzy: "étourdi",
      sleepy: "endormi",
      angry: "fâché",
      wink: "clin d’œil",
      purr: "ronron",
    },
    tiles: {
      emotions: {
        title: "Émotions vivantes",
        desc: "Toucher, secousses et mouvement déclenchent des dizaines de visages.",
      },
      display: {
        title: "Écran RGB 1,3″",
        desc: "Couleurs vives, format compact.",
      },
      sound: {
        title: "Son",
        desc: "Gazouillis, tonalités et une voix.",
      },
      speak: {
        title: "Parle pour vous",
        desc: "Tapez sur votre téléphone. ORoX le dit.",
        typedQuote: "« Bonjour l’équipe, on commence dans cinq minutes. »",
      },
      vibration: {
        title: "Vibration",
        desc: "Un ronronnement, un coup de pouce, un rappel.",
      },
      timeWeather: {
        title: "Heure et météo",
        desc: "Toujours lisible en un clin d’œil.",
      },
      phoneApp: {
        title: "Application mobile",
        desc: "Contrôlez-le depuis votre poche.",
        appRows: {
          mood: "Humeur",
          happy: "Heureux",
          speak: "Parler",
          focus: "Focus",
          sync: "Synchro",
        },
      },
      modes: {
        title: "En ligne et hors ligne",
        desc: "Jamais inutile quand le Wi-Fi coupe.",
        online: "En ligne",
        offline: "Hors ligne",
        onlineItems: ["Météo en direct", "Parole mobile", "Mises à jour"],
        offlineItems: [
          "Toutes les émotions",
          "Horloge et minuteurs",
          "Toucher et vibration",
        ],
      },
      buddy: {
        title: "Compagnon de bureau",
        desc: "Rappels, minuteurs et présence quotidienne.",
        todos: {
          stretch: "Se lever et s’étirer",
          water: "Boire un verre d’eau",
          focus: "Session focus · 25:00",
        },
      },
    },
  },
  speak: {
    eyebrow: "Voix depuis votre téléphone",
    headingLine1: "Écrivez-le.",
    headingLine2: "ORoX le dit.",
    desc: "Envoyez des mots depuis l’app et ORoX les prononce à voix haute. L’entrée vocale arrive dans la prochaine version.",
    defaultMessage: "La réunion commence dans cinq minutes.",
    ariaLabel: "Message",
    button: "Parler",
  },
  anatomy: {
    eyebrow: "Corps et boutons · Intérieur",
    heading: "Anatomie d’ORoX",
    frontView: "Vue de face",
    backView: "Vue arrière",
    frontBadge: "Face",
    backBadge: "Dos",
    xray: "Rayons X",
    solid: "Solide",
    disclaimer:
      "Illustration. L’agencement interne et les composants exacts restent conceptuels jusqu’à la version finale.",
    xraySliderLabel: "Transparence rayons X",
    parts: {
      touch: {
        label: "Capteur tactile",
        status: "Dessus · Actif",
        desc: "Le capteur capacitif supérieur détecte les pressions courtes et longues pour ronronner.",
      },
      speaker: {
        label: "Haut-parleur",
        status: "Double · Oreilles",
        desc: "Deux haut-parleurs intégrés dans les oreilles orange pour des sons clairs et la voix.",
      },
      display: {
        label: "Écran",
        status: "1,3″ RGB",
        desc: "Écran brillant bordé d’ambre pour des expressions vivantes, l’heure et la météo.",
      },
      wireless: {
        label: "Wi-Fi, Bluetooth 5 (BLE)",
        status: "En ligne + Hors ligne",
        desc: "Se synchronise en Wi-Fi et BLE 5 avec l’app tout en gardant les émotions hors ligne.",
      },
      body: {
        label: "Corps interchangeable",
        status: "Modulaire",
        desc: "Coque inférieure détachable pour changer d’édition ou personnaliser votre ORoX.",
      },
      motion: {
        label: "Capteur de mouvement",
        status: "IMU · Actif",
        desc: "Détecte secousses, inclinaisons et gestes rapides pour des animations amusantes.",
      },
      mic: {
        label: "Microphone",
        status: "Fente arrière",
        desc: "Ouverture arrière prévue pour les futures mises à niveau vocales.",
      },
      usbc: {
        label: "USB-C",
        status: "Charge + Données",
        desc: "Port USB-C arrière pour la recharge rapide, l’alimentation continue et les mises à jour.",
      },
      battery: {
        label: "Batterie + Carte de charge",
        status: "600mAh · 2 h+",
        desc: "Cellule rechargeable 600mAh avec carte de charge intégrée pour plus de 2 h d’autonomie.",
      },
      motor: {
        label: "Moteur vibrant",
        status: "Haptique",
        desc: "Actionneur haptique pour de doux ronronnements et des rappels discrets.",
      },
      power: {
        label: "Bouton ON/OFF",
        status: "Interrupteur physique",
        desc: "Interrupteur coulissant arrière pour allumer ou éteindre ORoX instantanément.",
      },
    },
  },
  specs: {
    eyebrow: "Caractéristiques",
    heading: "L’essentiel.",
    rows: [
      ["Écran", "1,3″ RGB"],
      ["Interaction", "Toucher, secousse et mouvement"],
      ["Retour", "Haut-parleur et vibration haptique"],
      ["Connectivité", "IoT avec app mobile · modes en ligne et hors ligne"],
      ["Voix", "Lit le texte du téléphone · mise à niveau prévue"],
      ["Batterie · autonomie", "600mAh · 2 heures et +"],
    ],
  },
  waitlist: {
    eyebrow: "Accès anticipé",
    heading: "Découvrez-le en premier.",
    desc: "Actualités de lancement et tarifs préférentiels directement dans votre boîte mail.",
    placeholder: "votre@email.com",
    button: "Rejoindre la liste",
    emailAriaLabel: "E-mail",
    joiningLabel: "Inscription",
    invalidEmail: "Veuillez saisir une adresse e-mail valide.",
    successFallback: "Merci. ORoX vous dit bonjour.",
    networkError: "Erreur réseau. Veuillez réessayer.",
  },
  footer: {
    taglinePrefix: "Votre bureau,",
    taglineAccent: "vivant.",
    desc: "Un compagnon tactile avec écran RGB 1,3″, émotions vivantes, retour haptique et confidentialité hors ligne.",
    inquiries: "Support, presse et matériel · @oroxrobot",
    productHeading: "Produit",
    companyHeading: "Entreprise",
    legalHeading: "Mentions & Licence",
    links: {
      shopOrox: "Acheter ORoX v1",
      features: "Fonctions",
      howItWorks: "Comment ça marche",
      companionApp: "Application",
      joinWaitlist: "Rejoindre la liste",
      trackOrder: "Suivre ma commande",
      aboutOrox: "À propos d’ORoX",
      updatesBlog: "Actualités & Blog",
      faq: "FAQ",
      contactUs: "Nous contacter",
      privacy: "Confidentialité",
      terms: "Conditions d’utilisation",
      license: "Licence matériel & logiciel",
      cookies: "Cookies",
      refund: "Remboursement",
      shipping: "Livraison",
      warranty: "Garantie",
    },
    copyright: "© 2026 ORoX Robotics. Tous droits réservés.",
    architectureNote:
      "Licence matériel & firmware ORoX v1 · Architecture hors ligne d’abord",
  },
  cookie: {
    text: "Nous utilisons le stockage essentiel pour le thème et des statistiques optionnelles avec votre accord.",
    noticeLink: "Politique des cookies",
    essentialOnly: "Essentiels uniquement",
    accept: "Accepter",
  },
  chatbot: {
    askLabel: "Demander à ORoX",
    closeChat: "Fermer le chat",
    welcome:
      "Bip-boup ! Je suis l’assistant ORoX. Posez-moi une question sur ORoX v1, le prix, le mode hors ligne ou une blague !",
    placeholder: "Posez une question sur ORoX...",
    suggestions: [
      "Qu’est-ce qu’ORoX ?",
      "Fonctionne-t-il hors ligne ?",
      "Prix et couleurs ?",
      "Comment vous contacter ?",
    ],
  },
  shop: {
    eyebrow: "ORoX · Version 1",
    tagline: "Un petit compagnon de bureau qui ressent vraiment.",
    priceLabel: "prix indicatif · date d’expédition à confirmer",
    highlights: [
      "De nombreuses expressions réagissant au toucher, aux secousses et au mouvement",
      "Écran RGB 1,3″ avec son et vibration haptique",
      "Affiche l’heure et la météo, lit vos messages depuis l’app",
      "Fonctionne en ligne et hors ligne au quotidien",
    ],
    colour: "Couleur",
    edition: "Édition",
    quantity: "Quantité",
    buyNow: "Acheter maintenant",
    trust: [
      ["Paiement sécurisé", "Options de paiement à confirmer"],
      ["Garantie", "90 jours"],
      ["Retours", "Aucun retour"],
    ],
    accordions: {
      whatItDoes: "Ce qu’il fait",
      whatItDoesItems: [
        "Émotions vivantes par le toucher, les secousses et le mouvement",
        "Écran RGB 1,3″",
        "Son et vibration",
        "Lit vos mots depuis le téléphone (voix bientôt disponible)",
        "Heure et météo",
        "Application mobile",
        "Modes en ligne et hors ligne",
        "Compagnon et assistant de bureau",
      ],
      specs: "Caractéristiques",
      specsRows: [
        ["Écran", "1,3″ RGB"],
        ["Interaction", "Toucher, secousse, mouvement"],
        ["Retour", "Haut-parleur, vibration haptique"],
        ["Connectivité", "IoT, app mobile, en ligne et hors ligne"],
        ["Batterie · autonomie", "600mAh · 2 h+"],
      ],
      inTheBox: "Dans la boîte",
      inTheBoxItems: [
        "Unité ORoX (Tête, Corps ou Combo)",
        "Porte-clés",
        "Manuel d’utilisation",
        "Câble de charge",
        "Autocollant surprise",
      ],
      shipping: "Livraison et retours",
      shippingItems: [
        { label: "Dans Dhaka :", value: "2–3 jours ouvrables" },
        { label: "Hors Dhaka :", value: "7 jours" },
        { label: "International :", value: "En préparation (bientôt)" },
        {
          label: "Retours et garantie :",
          value: "Aucun retour · garantie 90 jours",
        },
      ],
    },
  },
};
