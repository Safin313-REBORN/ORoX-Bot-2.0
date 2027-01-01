import type { AnchorName } from "@/lib/robot/OroxRobot";

export type LanguageCode = "en" | "bn" | "es" | "fr" | "de" | "ar" | "ja" | "zh";

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
  fontStack: string;
  speechLang: string;
}

export interface DayStoryChapterTranslation {
  time: string;
  title: string;
  desc: string;
}

export interface AnatomyPartTranslation {
  label: string;
  status: string;
  desc: string;
}

export interface ShowcaseItemTranslation {
  tag: string;
  title: string;
  desc: string;
  alt: string;
}

export interface ManualChapterTranslation {
  title: string;
  summary: string;
}

export interface TranslationDictionary {
  nav: {
    experience: string;
    features: string;
    shop: string;
    about: string;
    updates: string;
    account: string;
    viewOnly: string;
    cart: string;
    joinWaitlist: string;
    featureDemos: string;
    howItWorks: string;
    faq: string;
    accountSignIn: string;
    accountViewOnly: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
    openCart: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  marquee: {
    row1: [string, string, string, string, string];
    row2: [string, string, string, string];
  };
  showcase: {
    intro: string;
    items: [
      ShowcaseItemTranslation,
      ShowcaseItemTranslation,
      ShowcaseItemTranslation,
      ShowcaseItemTranslation,
      ShowcaseItemTranslation,
    ];
  };
  manual: {
    badge: string;
    heading: string;
    subtitle: string;
    downloadPdf: string;
    openPdf: string;
    metaInfo: string;
    prev: string;
    next: string;
    pageLabel: string;
    chapters: [
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
      ManualChapterTranslation,
    ];
  };
  dayStory: {
    eyebrow: string;
    chapters: [
      DayStoryChapterTranslation,
      DayStoryChapterTranslation,
      DayStoryChapterTranslation,
      DayStoryChapterTranslation,
      DayStoryChapterTranslation,
      DayStoryChapterTranslation,
    ];
  };
  bento: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    moods: {
      idle: string;
      happy: string;
      love: string;
      dizzy: string;
      sleepy: string;
      angry: string;
      wink: string;
      purr: string;
    };
    tiles: {
      emotions: { title: string; desc: string };
      display: { title: string; desc: string };
      sound: { title: string; desc: string };
      speak: { title: string; desc: string; typedQuote: string };
      vibration: { title: string; desc: string };
      timeWeather: { title: string; desc: string };
      phoneApp: {
        title: string;
        desc: string;
        appRows: {
          mood: string;
          happy: string;
          speak: string;
          focus: string;
          sync: string;
        };
      };
      modes: {
        title: string;
        desc: string;
        online: string;
        offline: string;
        onlineItems: [string, string, string];
        offlineItems: [string, string, string];
      };
      buddy: {
        title: string;
        desc: string;
        todos: {
          stretch: string;
          water: string;
          focus: string;
        };
      };
    };
  };
  speak: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    desc: string;
    defaultMessage: string;
    ariaLabel: string;
    button: string;
  };
  anatomy: {
    eyebrow: string;
    heading: string;
    frontView: string;
    backView: string;
    frontBadge: string;
    backBadge: string;
    xray: string;
    solid: string;
    disclaimer: string;
    xraySliderLabel: string;
    parts: Record<AnchorName, AnatomyPartTranslation>;
  };
  specs: {
    eyebrow: string;
    heading: string;
    rows: [
      [string, string],
      [string, string],
      [string, string],
      [string, string],
      [string, string],
      [string, string],
    ];
  };
  waitlist: {
    eyebrow: string;
    heading: string;
    desc: string;
    placeholder: string;
    button: string;
    emailAriaLabel: string;
    joiningLabel: string;
    invalidEmail: string;
    successFallback: string;
    networkError: string;
  };
  footer: {
    taglinePrefix: string;
    taglineAccent: string;
    desc: string;
    inquiries: string;
    productHeading: string;
    companyHeading: string;
    legalHeading: string;
    links: {
      shopOrox: string;
      features: string;
      howItWorks: string;
      companionApp: string;
      joinWaitlist: string;
      trackOrder: string;
      aboutOrox: string;
      updatesBlog: string;
      faq: string;
      contactUs: string;
      privacy: string;
      terms: string;
      license: string;
      cookies: string;
      refund: string;
      shipping: string;
      warranty: string;
    };
    copyright: string;
    architectureNote: string;
  };
  cookie: {
    text: string;
    noticeLink: string;
    essentialOnly: string;
    accept: string;
  };
  chatbot: {
    askLabel: string;
    closeChat: string;
    welcome: string;
    placeholder: string;
    suggestions: [string, string, string, string];
  };
  shop: {
    eyebrow: string;
    tagline: string;
    priceLabel: string;
    highlights: [string, string, string, string];
    colour: string;
    edition: string;
    quantity: string;
    buyNow: string;
    trust: [[string, string], [string, string], [string, string]];
    accordions: {
      whatItDoes: string;
      whatItDoesItems: [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ];
      specs: string;
      specsRows: [
        [string, string],
        [string, string],
        [string, string],
        [string, string],
        [string, string],
      ];
      inTheBox: string;
      inTheBoxItems: [string, string, string, string, string];
      shipping: string;
      shippingItems: [
        { label: string; value: string },
        { label: string; value: string },
        { label: string; value: string },
        { label: string; value: string },
      ];
    };
  };
}
