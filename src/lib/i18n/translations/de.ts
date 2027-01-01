import type { TranslationDictionary } from "../types";

export const de: TranslationDictionary = {
  nav: {
    experience: "Erlebnis",
    features: "Funktionen",
    shop: "Shop",
    about: "Über uns",
    updates: "Updates",
    account: "Konto",
    viewOnly: "Nur Ansicht",
    cart: "Warenkorb",
    joinWaitlist: "Warteliste",
    featureDemos: "Funktions-Demos",
    howItWorks: "So funktioniert’s",
    faq: "FAQ",
    accountSignIn: "Konto / Anmelden",
    accountViewOnly: "Konto (Nur Ansicht)",
    languageLabel: "Sprache wählen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    openCart: "Warenkorb öffnen",
  },
  hero: {
    badge: "Schreibtisch-Gefährte · Version 1",
    titlePrefix: "Dein Tisch,",
    titleAccent: "lebendig.",
    subtitle:
      "ORoX reagiert auf Berührung, Schütteln und Bewegung mit lebendigen Gesichtern. Er zeigt Zeit und Wetter, spricht für dich und begleitet dich – online oder offline.",
    ctaPrimary: "Frühen Zugang sichern",
    ctaSecondary: "In Aktion sehen",
  },
  marquee: {
    row1: ["Berühren", "Schütteln", "Sprechen", "Vibrieren", "Leuchten"],
    row2: ["Spielen", "Erinnern", "Online", "Offline"],
  },
  showcase: {
    intro:
      "ORoX ist ein neuer Schreibtisch-Gefährte mit lebendiger Mimik und spürbarer Persönlichkeit. Er reagiert auf Berührung, wechselt Körper per Klick, verbindet sich in Sekunden und hält deinen Arbeitsplatz warm und lebendig.",
    items: [
      {
        tag: "01 · Ausdrucksstarke Gesichter",
        title: "Reiche Innenwelt",
        desc: "Das brillante 1,3″ RGB-Display öffnet ein Fenster in seine Welt – von ruhigem Blinzeln und fröhlichem Lächeln bis zu funkelnden Sternenaugen.",
        alt: "Sieben ORoX-Roboter in einer Reihe mit leuchtend orangenen Gesichtsausdrücken",
      },
      {
        tag: "02 · Kapazitiver Touch",
        title: "Reagiert auf Berührung",
        desc: "Ein sanftes Streicheln über den Kopf weckt eine herzliche Reaktion. Jedes Tippen und Halten löst natürliche Emotionen, sanftes Schnurren und verspielte Töne aus.",
        alt: "Hand streichelt sanft den Kopf des lächelnden ORoX-Roboters",
      },
      {
        tag: "03 · Modulares Design",
        title: "Körper einfach wechseln",
        desc: "Drehe die Basis ab und klicke einen neuen Look auf – vom klassischen Anthrazit bis zu thematischen Sammler-Bodies – passend zur ORoX-App.",
        alt: "Hände setzen den ORoX-Kopf auf einen Wechselkörper neben Hawaii-, Cowboy- und Dracula-Outfits und der ORoX-App",
      },
      {
        tag: "04 · Sofort einsatzbereit",
        title: "Scannen & in Sekunden koppeln",
        desc: "Halte dein Smartphone auf den QR-Code im Display von ORoX, um ihn mühelos per Wi-Fi und Bluetooth 5 (BLE) zu verbinden – einzeln oder im Duo.",
        alt: "Smartphone scannt den QR-Code auf dem ORoX-Display neben einem zweiten ORoX",
      },
      {
        tag: "05 · Energie & USB-C",
        title: "60-Min-Schnellladen & Kontrolle",
        desc: "Lade ORoX über den rückseitigen USB-C-Port in 60 Minuten auf, prüfe den Akkustand live in der App oder schalte ihn per Schiebeschalter sofort aus.",
        alt: "Rückansicht von ORoX beim Laden über USB-C mit ON/OFF-Schalter und 98%-App-Anzeige",
      },
    ],
  },
  manual: {
    badge: "Benutzerhandbuch · V1.0",
    heading: "ORoX Bot Handbuch",
    subtitle:
      "Blättere hier durch alle 10 illustrierten Seiten oder lade das vollständige PDF zum Offline-Lesen herunter.",
    downloadPdf: "Handbuch laden (PDF)",
    openPdf: "PDF öffnen",
    metaInfo: "PDF · 10 Seiten · V1.0",
    prev: "Zurück",
    next: "Weiter",
    pageLabel: "Seite",
    chapters: [
      {
        title: "Titelbild · V1.0",
        summary:
          "Offizielle ORoX Bot V1.0 Schnellstart- und Bedienungsanleitung.",
      },
      {
        title: "Lieferumfang",
        summary: "Enthält 1× ORoX Bot, 1× gedrucktes Handbuch und 1× USB-C-Kabel.",
      },
      {
        title: "1.2 Gehäuse & Tasten",
        summary:
          "Vorder- & Rückseite: Touchsensor, Dual-Lautsprecher, RGB-Display, Wi-Fi/BLE 5, Wechselkörper, Bewegungssensor, Mikrofon, USB-C, Akku, Vibrationsmotor und ON/OFF-Schalter.",
      },
      {
        title: "Standard- & Themenkörper",
        summary:
          "Wechsle zwischen klassischem Körper und den Themen Cowboy, Dracula, Baby und Hawaii.",
      },
      {
        title: "Modi",
        summary:
          "Erkenne Normalmodus, Online-Chat-Modus und Couple-ID-QR-Kopplung direkt auf dem Display.",
      },
      {
        title: "2.1 Interaktionsarten",
        summary: "Reagiert auf Tippen, Drücken, Schütteln und mehrfaches Streicheln.",
      },
      {
        title: "2.2 Emotionswechsel",
        summary:
          "Stimmung wechseln per Kurzpress (1×), Doppeltippen (2×) und Streicheln; schläft im Leerlauf ein.",
      },
      {
        title: "3.1 Offline-Sprache",
        summary:
          "Sag im eingeschalteten Zustand „Hi ORoX“ für Offline-Sprachbefehle innerhalb von 10 Sekunden.",
      },
      {
        title: "Sprachbefehl-Bibliothek",
        summary:
          "16 integrierte Offline-Befehle für Schlaf, Lautstärke, Ton, Reaktionen und Netzwerkeinrichtung.",
      },
      {
        title: "4. Sicherheit & Laden",
        summary:
          "60-Min-USB-C-Schnellladung (5V 600mA), Akkuwarnungen (<20 %, <10 %) sowie Online-/USB-Updates.",
      },
    ],
  },
  dayStory: {
    eyebrow: "Ein Tag auf deinem Schreibtisch",
    chapters: [
      {
        time: "07:30",
        title: "Guten Morgen",
        desc: "Warmes Morgenlicht trifft deinen Tisch. ORoX wacht auf, prüft das Wetter und begrüßt dich vor dem Start in den Tag.",
      },
      {
        time: "09:00",
        title: "Volle Konzentration",
        desc: "Der Fokus-Modus startet. Klares Tageslicht, konzentrierter Blick und sanfte Pomodoro-Impulse alle 25 Minuten.",
      },
      {
        time: "12:30",
        title: "Kurze Pause zwischendurch",
        desc: "Tippe leicht auf seinen Kopf für gute Laune: ein kleiner Hüpfer, sanftes haptisches Schnurren und ein schwebendes Herz.",
      },
      {
        time: "15:00",
        title: "Sag es für mich",
        desc: "Tippe eine Nachricht in die App und ORoX spricht sie laut auf deinem Tisch – ganz ohne Mikrofon in v1.",
      },
      {
        time: "18:30",
        title: "Den Tag abschütteln",
        desc: "Nimm ORoX hoch und schüttle ihn spielerisch – sein Bewegungssensor sorgt für Schwindel-Ringe und lustiges Wackeln.",
      },
      {
        time: "22:30",
        title: "Licht gedimmt",
        desc: "Der Raum wird ruhiger. Das dunkle Gehäuse wechselt in den Nachtmodus und die orangenen Augen schlafen friedlich ein.",
      },
    ],
  },
  bento: {
    eyebrow: "Neun Funktionen in einem",
    headingLine1: "Kleiner Körper.",
    headingLine2: "Große Persönlichkeit.",
    subtitle: "Fahr darüber und tippe die Kacheln an. Alles hier ist live.",
    moods: {
      idle: "ruhig",
      happy: "froh",
      love: "liebe",
      dizzy: "schwindelig",
      sleepy: "müde",
      angry: "wütend",
      wink: "zwinkern",
      purr: "schnurren",
    },
    tiles: {
      emotions: {
        title: "Lebendige Emotionen",
        desc: "Berührung, Schütteln und Bewegung wecken Dutzende Gesichter.",
      },
      display: {
        title: "1,3″ RGB-Display",
        desc: "Kräftige Farben, winziger Platzbedarf.",
      },
      sound: {
        title: "Sound",
        desc: "Pieptöne, Klänge und eine Stimme.",
      },
      speak: {
        title: "Spricht für dich",
        desc: "Auf dem Handy tippen. ORoX sagt es.",
        typedQuote: "„Hallo Team, wir starten in fünf Minuten.“",
      },
      vibration: {
        title: "Vibration",
        desc: "Ein Schnurren, ein Stups, eine Erinnerung.",
      },
      timeWeather: {
        title: "Zeit und Wetter",
        desc: "Immer im Blick.",
      },
      phoneApp: {
        title: "Handy-App",
        desc: "Steuere ihn direkt aus der Hosentasche.",
        appRows: {
          mood: "Laune",
          happy: "Froh",
          speak: "Sprechen",
          focus: "Fokus",
          sync: "Sync",
        },
      },
      modes: {
        title: "Online und offline",
        desc: "Nie nutzlos, wenn das WLAN ausfällt.",
        online: "Online",
        offline: "Offline",
        onlineItems: ["Live-Wetter", "Sprache per App", "Updates"],
        offlineItems: [
          "Alle Emotionen",
          "Uhr und Timer",
          "Berührung und Vibration",
        ],
      },
      buddy: {
        title: "Schreibtisch-Buddy",
        desc: "Hinweise, Timer und tägliche Gesellschaft.",
        todos: {
          stretch: "Aufstehen und strecken",
          water: "Etwas Wasser trinken",
          focus: "Fokus-Session · 25:00",
        },
      },
    },
  },
  speak: {
    eyebrow: "Sprache vom Smartphone",
    headingLine1: "Tippe es.",
    headingLine2: "ORoX sagt es.",
    desc: "Sende Text aus der App und ORoX spricht ihn laut aus. Spracheingabe folgt in der nächsten Version.",
    defaultMessage: "Das Meeting beginnt in fünf Minuten.",
    ariaLabel: "Nachricht",
    button: "Sprechen",
  },
  anatomy: {
    eyebrow: "Gehäuse & Tasten · Innenleben",
    heading: "ORoX-Anatomie",
    frontView: "Vorderseite",
    backView: "Rückseite",
    frontBadge: "Vorne",
    backBadge: "Hinten",
    xray: "Röntgen",
    solid: "Solid",
    disclaimer:
      "Illustration. Der interne Aufbau und die exakten Bauteile sind bis zur finalen Hardware ein Konzept.",
    xraySliderLabel: "Röntgen-Transparenz",
    parts: {
      touch: {
        label: "Berührungssensor",
        status: "Oben · Aktiv",
        desc: "Der kapazitive Sensor oben erkennt sanftes Tippen und Halten für Schnurren und Herz-Reaktionen.",
      },
      speaker: {
        label: "Lautsprecher",
        status: "Dual · Ohr-Pods",
        desc: "Zwei Lautsprecher in den orangenen Ohr-Pods für klare Klänge und Sprachausgabe.",
      },
      display: {
        label: "Display",
        status: "1,3″ RGB",
        desc: "Brillantes Display im glühenden Rahmen für Emotionen, Uhrzeit und Wetter.",
      },
      wireless: {
        label: "Wi-Fi, Bluetooth 5 (BLE)",
        status: "Online + Offline",
        desc: "Synchronisiert per Wi-Fi und BLE 5 mit der App und bleibt offline einsatzbereit.",
      },
      body: {
        label: "Wechselbarer Körper",
        status: "Modular",
        desc: "Abnehmbarer Unterkörper zum einfachen Wechseln und Personalisieren deines ORoX.",
      },
      motion: {
        label: "Bewegungssensor",
        status: "IMU · Aktiv",
        desc: "Erkennt Schütteln, Kippen und schnelle Bewegungen für verspielte Animationen.",
      },
      mic: {
        label: "Mikrofon",
        status: "Rückseitiger Slot",
        desc: "Hintere Mikrofonöffnung für zukünftige Spracheingabe-Upgrades.",
      },
      usbc: {
        label: "USB-C",
        status: "Laden + Daten",
        desc: "Hinterer USB-C-Anschluss für schnelles Laden, Dauerbetrieb und Firmware-Updates.",
      },
      battery: {
        label: "Akku + Ladeplatine",
        status: "600mAh · 2+ Std.",
        desc: "600mAh-Akku mit integrierter Ladeplatine für über 2 Stunden kabellosen Betrieb.",
      },
      motor: {
        label: "Vibrationsmotor",
        status: "Haptik",
        desc: "Haptischer Aktor für sanftes Schnurren, Tipp-Feedback und Fokus-Impulse.",
      },
      power: {
        label: "Power ON/OFF",
        status: "Schiebeschalter",
        desc: "Physischer Schiebeschalter auf der Rückseite zum schnellen Ein- und Ausschalten.",
      },
    },
  },
  specs: {
    eyebrow: "Spezifikationen",
    heading: "Das Wesentliche.",
    rows: [
      ["Display", "1,3″ RGB"],
      ["Interaktion", "Berührung, Schütteln und Bewegung"],
      ["Feedback", "Lautsprecher und haptische Vibration"],
      ["Konnektivität", "IoT mit Handy-App · Online- und Offline-Modus"],
      ["Sprache", "Liest App-Text vor · Upgrade geplant"],
      ["Akku · Laufzeit", "600mAh · 2+ Stunden"],
    ],
  },
  waitlist: {
    eyebrow: "Früher Zugang",
    heading: "Als Erster dabei.",
    desc: "Start-News und Frühbucherpreise direkt in dein Postfach.",
    placeholder: "deine@email.de",
    button: "Warteliste",
    emailAriaLabel: "E-Mail",
    joiningLabel: "Anmeldung",
    invalidEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
    successFallback: "Danke! ORoX sagt Hallo.",
    networkError: "Netzwerkfehler. Bitte versuche es erneut.",
  },
  footer: {
    taglinePrefix: "Dein Tisch,",
    taglineAccent: "lebendig.",
    desc: "Taktiler Begleiter mit 1,3″ RGB-Display, lebendigen Emotionen, Haptik und Offline-First-Datenschutz.",
    inquiries: "Support, Presse & Hardware-Anfragen · @oroxrobot",
    productHeading: "Produkt",
    companyHeading: "Unternehmen",
    legalHeading: "Rechtliches & Lizenz",
    links: {
      shopOrox: "ORoX v1 kaufen",
      features: "Funktionen",
      howItWorks: "So funktioniert’s",
      companionApp: "Begleit-App",
      joinWaitlist: "Warteliste",
      trackOrder: "Bestellung verfolgen",
      aboutOrox: "Über ORoX",
      updatesBlog: "Updates & Blog",
      faq: "FAQ",
      contactUs: "Kontakt",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      license: "Hardware- & Softwarelizenz",
      cookies: "Cookie-Richtlinie",
      refund: "Rückerstattung",
      shipping: "Versand",
      warranty: "Garantie",
    },
    copyright: "© 2026 ORoX Robotics. Alle Rechte vorbehalten.",
    architectureNote:
      "ORoX v1 Hardware- & Firmware-Lizenz · Offline-First-Architektur",
  },
  cookie: {
    text: "Wir nutzen notwendigen Speicher für das Theme und optionale Analysen nur mit deiner Zustimmung.",
    noticeLink: "Cookie-Hinweis",
    essentialOnly: "Nur notwendige",
    accept: "Akzeptieren",
  },
  chatbot: {
    askLabel: "ORoX fragen",
    closeChat: "Chat schließen",
    welcome:
      "Piep-bup! Ich bin der ORoX-Assistent. Frag mich kurz & knapp nach ORoX v1, Preis, Offline-Modus oder einem Witz!",
    placeholder: "Frag etwas über ORoX...",
    suggestions: [
      "Was ist ORoX?",
      "Geht es auch offline?",
      "Preis & Farben?",
      "Wie erreiche ich euch?",
    ],
  },
  shop: {
    eyebrow: "ORoX · Version 1",
    tagline: "Ein kleiner Schreibtisch-Freund, der wirklich fühlt.",
    priceLabel: "Platzhalterpreis · Versandtermin offen",
    highlights: [
      "Viele Emotionen, die auf Berührung, Schütteln und Bewegung reagieren",
      "1,3″ RGB-Display mit Sound und haptischer Vibration",
      "Zeigt Zeit und Wetter, spricht deine Texte aus der App",
      "Funktioniert online und offline auf deinem Schreibtisch",
    ],
    colour: "Farbe",
    edition: "Edition",
    quantity: "Menge",
    buyNow: "Jetzt kaufen",
    trust: [
      ["Sicher bezahlen", "Zahlungsarten folgen"],
      ["Garantie", "90 Tage"],
      ["Rückgabe", "Keine Rückgabe"],
    ],
    accordions: {
      whatItDoes: "Was er kann",
      whatItDoesItems: [
        "Lebendige Emotionen durch Berührung, Schütteln und Bewegung",
        "1,3″ RGB-Display",
        "Sound und Vibration",
        "Spricht deine Texte aus dem Handy (Spracheingabe folgt)",
        "Zeit und Wetter",
        "Handy-App",
        "Online- und Offline-Modus",
        "Schreibtisch-Buddy und Alltagshelfer",
      ],
      specs: "Spezifikationen",
      specsRows: [
        ["Display", "1,3″ RGB"],
        ["Interaktion", "Berührung, Schütteln, Bewegung"],
        ["Feedback", "Lautsprecher, haptische Vibration"],
        ["Konnektivität", "IoT, Handy-App, online und offline"],
        ["Akku · Laufzeit", "600mAh · 2+ Stunden"],
      ],
      inTheBox: "Lieferumfang",
      inTheBoxItems: [
        "ORoX-Einheit (Kopf, Körper oder Combo)",
        "Schlüsselring",
        "Bedienungsanleitung",
        "Ladekabel",
        "Überraschungs-Sticker",
      ],
      shipping: "Versand und Rückgabe",
      shippingItems: [
        { label: "Innerhalb Dhakas:", value: "2–3 Werktage" },
        { label: "Außerhalb Dhakas:", value: "7 Tage" },
        { label: "International:", value: "In Vorbereitung (bald)" },
        {
          label: "Rückgabe & Garantie:",
          value: "Keine Rückgabe · 90 Tage Garantie",
        },
      ],
    },
  },
};
