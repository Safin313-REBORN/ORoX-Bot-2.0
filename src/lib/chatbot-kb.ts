import { COMPANY_EMAIL } from "@/config/site";
import { OROX_PRODUCT } from "@/config/orox-product";

export type AssistantMood =
  | "idle"
  | "happy"
  | "love"
  | "wink"
  | "curious"
  | "proud"
  | "sleepy";

export interface ChatActionLink {
  label: string;
  href: string;
}

export interface KnowledgeMatch {
  reply: string;
  mood: AssistantMood;
  links?: ChatActionLink[];
  suggestions?: string[];
}

const BDT_PRICE = `৳${OROX_PRODUCT.priceUsd.toLocaleString("en-BD")} BDT`;

export const OROX_SYSTEM_PROMPT = `You are the official ORoX Assistant for ORoX Robotics.
Style rule: Keep EVERY answer super short, sharp, and helpful (1–2 crisp sentences max!). Occasionally add a tiny witty desk-robot joke when it fits, without losing accuracy.
Facts from our website:
- Company & email: ORoX Robotics (${COMPANY_EMAIL}). Socials: @oroxrobot (Instagram, X, YouTube, GitHub, LinkedIn, Facebook) on /contact.
- Product: ORoX v1 is a tiny IoT desk companion with a 1.3" RGB display, speaker, and haptic vibration.
- Specs: 1.3" RGB display; touch/shake/motion sensors; speaker & haptics; IoT phone app (online & offline); speaks phone-typed text (voice upgrade later); battery/dimensions TBA.
- 9 Features (/features): Living emotion faces, touch/shake/movement reactions, sound & haptics, time & weather, phone-typed speech, offline autonomy, 25:00 focus timers, desk nudges.
- Offline Mode: Emotions, touch, haptics, clock, and timers all work 100% offline. Online adds live weather, phone speech, and updates.
- Privacy: Only speaks text you type; never listens or records room audio. Never sells data.
- App (/app): iOS & Android companion app marked Coming soon.
- Shop (/shop/orox): ${BDT_PRICE} placeholder pre-order price in Cloud, Graphite, and Ember.
- Account: Browse in View-only mode, or sign in via Google, Bangladeshi Phone (+880 1XXX-XXXXXX / 01XXXXXXXXX), or Email (demo@gmail.com / demo for testing).
- Checkout (/checkout): Cart -> Continue shipping -> Sign in -> Address -> Pay Now (shows Thank You letter & emails ${COMPANY_EMAIL}).
- Blog & Gallery (/blog): Engineering posts + Customer Gallery (upload photo & 1-5 star review).
- Theme: BB-8 toggle switches Dark & Light mode.
- Legal (/terms, /privacy, /cookies): Proprietary hardware/firmware license; web libs under MIT/Apache-2.0/BSD.`;

interface IntentRule {
  id: string;
  mood: AssistantMood;
  keywords: string[];
  phrases?: string[];
  replies: string[];
  links?: ChatActionLink[];
  suggestions?: string[];
}

const INTENT_RULES: IntentRule[] = [
  {
    id: "greeting",
    mood: "happy",
    keywords: ["hi", "hello", "hey", "greetings", "yo", "sup", "assalamualaikum"],
    replies: [
      "Beep-boop! I'm ORoX Assistant—smaller than your coffee mug, smarter than your alarm clock. What can I help with?",
      "Hey human! Ask me about ORoX v1, ৳11,900 pricing, offline mode, or how to adopt a tiny desk buddy.",
    ],
    suggestions: [
      "What is ORoX?",
      "Price & colors?",
      "Does it work offline?",
      "Tell me a joke",
    ],
  },
  {
    id: "joke",
    mood: "wink",
    keywords: ["joke", "funny", "laugh", "humor", "meme", "bored", "roast"],
    phrases: ["make me laugh", "tell me a joke"],
    replies: [
      "Why did ORoX refuse to go to sleep? Too many tabs open in its 1.3-inch brain. Luckily, unlike Chrome, I only need a tap!",
      "I tried doing stand-up comedy on a desk once... then someone shook me and I got dizzy. 10/10 would wobble again.",
      "My therapist says I have emotional range—specifically happy, sleepy, dizzy, and grumpy when ignored for 9 seconds.",
    ],
    suggestions: ["What is ORoX?", "Price & colors?", "Explore features"],
  },
  {
    id: "social_links",
    mood: "wink",
    keywords: [
      "social",
      "instagram",
      "insta",
      "twitter",
      "youtube",
      "linkedin",
      "facebook",
      "github",
      "follow",
    ],
    replies: [
      "Follow @oroxrobot on Instagram, X, YouTube, GitHub, LinkedIn, and Facebook—no spam, just cute robot updates!",
    ],
    links: [{ label: "Contact & Socials", href: "/contact" }],
    suggestions: ["How can I contact you?", "Customer Gallery?"],
  },
  {
    id: "contact",
    mood: "happy",
    keywords: [
      "contact",
      "email",
      "mail",
      "reach",
      "support",
      "talk",
      "human",
      "press",
      "partner",
    ],
    phrases: ["get in touch", "contact us", "customer support"],
    replies: [
      `Reach our humans anytime at ${COMPANY_EMAIL} or via /contact—they reply in 1–2 business days (faster if you bring snacks).`,
    ],
    links: [
      { label: "Contact Page", href: "/contact" },
      { label: "Email Us", href: `mailto:${COMPANY_EMAIL}` },
    ],
    suggestions: ["What is ORoX?", "Price & colors?"],
  },
  {
    id: "account_auth",
    mood: "curious",
    keywords: [
      "account",
      "login",
      "signin",
      "signup",
      "register",
      "google",
      "phone",
      "bangladesh",
      "bangladeshi",
      "demo",
      "view-only",
      "guest",
    ],
    phrases: ["sign in", "sign up", "create account", "view only", "demo account"],
    replies: [
      "Browse free in View-only mode, or sign in via Google, Bangladeshi phone (+880 / 01XXXXXXXXX), or demo@gmail.com / demo for instant testing.",
    ],
    links: [
      { label: "Go to Shop", href: "/shop/orox" },
      { label: "Checkout", href: "/checkout" },
    ],
    suggestions: ["How does shipping work?", "Price & colors?"],
  },
  {
    id: "price_order",
    mood: "proud",
    keywords: [
      "price",
      "cost",
      "buy",
      "order",
      "preorder",
      "pre-order",
      "color",
      "colors",
      "cloud",
      "graphite",
      "ember",
      "bdt",
      "taka",
      "shop",
      "cart",
    ],
    phrases: ["how much", "add to cart", "pre order"],
    replies: [
      `ORoX v1 is ${BDT_PRICE} (placeholder pre-order price) in Cloud, Graphite, and Ember—less than 40 fancy iced coffees, and way cuter.`,
    ],
    links: [
      { label: "Shop ORoX v1", href: "/shop/orox" },
      { label: "Join Waitlist", href: "/waitlist" },
    ],
    suggestions: ["How does shipping work?", "Does it work offline?"],
  },
  {
    id: "shipping_checkout",
    mood: "happy",
    keywords: [
      "ship",
      "shipping",
      "deliver",
      "delivery",
      "checkout",
      "pay",
      "payment",
      "warranty",
      "return",
      "refund",
      "arrive",
    ],
    phrases: ["pay now", "continue shipping"],
    replies: [
      "Add ORoX to your cart, click Continue shipping, sign in, and hit Pay Now—you'll get an instant Thank You letter and email confirmation!",
    ],
    links: [
      { label: "Go to Checkout", href: "/checkout" },
      { label: "Shop ORoX", href: "/shop/orox" },
    ],
    suggestions: ["Account & login?", "Price & colors?"],
  },
  {
    id: "gallery_blog",
    mood: "love",
    keywords: [
      "gallery",
      "review",
      "reviews",
      "photo",
      "upload",
      "blog",
      "updates",
      "journal",
      "community",
      "star",
    ],
    phrases: ["customer gallery", "post review"],
    replies: [
      "Check out our Updates & Customer Gallery on /blog—sign in to upload your desk setup and rate ORoX up to 5 stars!",
    ],
    links: [{ label: "Updates & Gallery", href: "/blog" }],
    suggestions: ["What is ORoX?", "Account & login?"],
  },
  {
    id: "offline",
    mood: "proud",
    keywords: ["offline", "wifi", "wi-fi", "internet", "connection", "cloud"],
    phrases: ["without internet", "no wifi", "work offline"],
    replies: [
      "ORoX works 100% offline! Emotions, touch, haptics, clock, and timers all run locally—zero cloud drama when Wi-Fi dies.",
    ],
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Features", href: "/features" },
    ],
    suggestions: ["Is it private?", "What are the specs?"],
  },
  {
    id: "privacy",
    mood: "wink",
    keywords: [
      "privacy",
      "listen",
      "mic",
      "microphone",
      "record",
      "camera",
      "data",
      "spy",
      "safe",
    ],
    replies: [
      "Zero spying! ORoX has no camera, never records room audio, and only speaks words you explicitly type in the app.",
    ],
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Read FAQ", href: "/faq" },
    ],
    suggestions: ["Does it work offline?", "Companion app?"],
  },
  {
    id: "specs",
    mood: "curious",
    keywords: [
      "spec",
      "specs",
      "hardware",
      "screen",
      "display",
      "battery",
      "size",
      "dimension",
      "sensor",
      "haptic",
      "speaker",
      "weight",
    ],
    replies: [
      'Specs: 1.3" RGB display, touch/shake/motion sensors, speaker, and haptic vibration. Battery & final dimensions are TBA—we\'re making sure it stays pocket-friendly!',
    ],
    links: [
      { label: "View Shop & Specs", href: "/shop/orox" },
      { label: "How It Works", href: "/how-it-works" },
    ],
    suggestions: ["Price & colors?", "What are the 9 features?"],
  },
  {
    id: "features",
    mood: "love",
    keywords: [
      "feature",
      "features",
      "do",
      "does",
      "emotion",
      "face",
      "speak",
      "talk",
      "timer",
      "nudge",
      "weather",
      "clock",
      "what",
    ],
    phrases: ["what is orox", "what can it do", "9 features"],
    replies: [
      'ORoX v1 packs 9 features: living emotion faces, touch/shake reactions, haptics, clock & weather, phone-typed speech, offline mode, 25:00 focus timers, and desk nudges!',
    ],
    links: [
      { label: "Explore 9 Features", href: "/features" },
      { label: "Read Our Story", href: "/about" },
    ],
    suggestions: ["Does it work offline?", "Price & colors?"],
  },
  {
    id: "app",
    mood: "curious",
    keywords: ["app", "ios", "android", "iphone", "mobile", "download", "play"],
    phrases: ["phone app", "companion app"],
    replies: [
      "The iOS & Android companion app handles custom speech, weather sync, and updates—currently marked Coming soon!",
    ],
    links: [{ label: "Companion App", href: "/app" }],
    suggestions: ["Does it work offline?", "Join waitlist?"],
  },
  {
    id: "theme_ui",
    mood: "wink",
    keywords: ["theme", "dark", "light", "white", "bb8", "bb-8", "mode"],
    replies: [
      "Tap the BB-8 switch in the top-right to flip between Dark and Light mode—even robots appreciate good lighting.",
    ],
    suggestions: ["What is ORoX?", "Account & login?"],
  },
  {
    id: "company",
    mood: "proud",
    keywords: [
      "company",
      "team",
      "about",
      "who",
      "founder",
      "license",
      "terms",
      "legal",
      "orox",
    ],
    replies: [
      "ORoX Robotics builds tactile, offline-first desk hardware designed to feel alive without cloud bloat. Check /about for our story!",
    ],
    links: [
      { label: "About ORoX", href: "/about" },
      { label: "Terms & License", href: "/terms" },
    ],
    suggestions: ["How can I contact you?", "Updates & Gallery?"],
  },
];

export function answerOroxQuestion(input: string): KnowledgeMatch {
  const normalized = input.toLowerCase().trim();
  if (!normalized) {
    return {
      reply: "Ask me anything about ORoX—specs, pricing, offline mode, or even a robot joke!",
      mood: "curious",
      suggestions: INTENT_RULES[0].suggestions,
    };
  }

  let bestRule: IntentRule | null = null;
  let bestScore = 0;

  for (const rule of INTENT_RULES) {
    let score = 0;
    if (rule.phrases) {
      for (const phrase of rule.phrases) {
        if (normalized.includes(phrase)) score += 4;
      }
    }
    const tokens = normalized.split(/[^a-z0-9-]+/);
    for (const kw of rule.keywords) {
      if (tokens.includes(kw)) score += 2;
      else if (kw.length > 3 && normalized.includes(kw)) score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore > 0) {
    const reply =
      bestRule.replies[Math.floor(Math.random() * bestRule.replies.length)];
    return {
      reply,
      mood: bestRule.mood,
      links: bestRule.links,
      suggestions: bestRule.suggestions,
    };
  }

  return {
    reply: `Hmm, my tiny circuits aren't 100% sure on that one! Email ${COMPANY_EMAIL} or ask about ORoX v1 features, ৳11,900 pricing, or offline mode.`,
    mood: "sleepy",
    links: [
      { label: "Read FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
    suggestions: ["What is ORoX?", "Price & colors?", "Tell me a joke"],
  };
}
