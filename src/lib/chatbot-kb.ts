import { COMPANY_EMAIL } from "@/config/site";
import { OROX_PRODUCT } from "@/config/orox-product";

export interface ChatActionLink {
  label: string;
  href: string;
}

export interface KnowledgeMatch {
  reply: string;
  links?: ChatActionLink[];
  suggestions?: string[];
}

export const OROX_SYSTEM_PROMPT = `You are the official ORoX Assistant for ORoX Robotics.
Answer visitor questions concisely, warmly, and accurately using ONLY these facts:
- Company: ORoX Robotics. Company & support email: ${COMPANY_EMAIL}. Social handle: @oroxrobot (X / Instagram / GitHub).
- Product: ORoX v1 is a tiny IoT desk-companion robot with a 1.3-inch RGB display, speaker, and haptic vibration.
- Features & Interactions: Reacts to touch, shaking, and movement with expressive emotion faces (happy, love, sleepy, dizzy, grumpy, idle), plays sounds, vibrates, and displays local clock, focus timers, and weather.
- Offline & Online Modes: Works completely offline (all emotion faces, touch/shake/movement reactions, sounds, haptics, clock, and focus timers stay local). Online mode adds weather updates, phone-typed speech, and software updates.
- Speech & Privacy: In v1, ORoX only speaks words you explicitly type in the companion phone app; it never continuously streams or records room audio. We do not sell personal data; deletion requests go to ${COMPANY_EMAIL}.
- Companion App: Planned for iOS (App Store) and Android (Google Play), currently marked Coming soon.
- Pricing & Colors: ৳${OROX_PRODUCT.priceUsd.toLocaleString("en-BD")} BDT placeholder pre-order price. Available in Cloud, Graphite, and Ember. Ship date TBA.
- Battery, Size & Warranty: Final battery runtime, exact physical dimensions, shipping regions, and warranty terms are being finalized during hardware validation and will be announced to waitlist members first.
- Ordering & Shipping: Add ORoX v1 to cart on /shop/orox, click "Continue shipping", sign in or create an account (Continue with Google, Phone Number, or Direct Email), and enter shipping details.
- Post-v1 Roadmap: v1.x plans a voice upgrade beyond phone-typed speech; future updates explore assistant routines and community emotion packs.
If you don't know a specific detail, say so honestly and invite them to email ${COMPANY_EMAIL} or visit /contact.`;

interface IntentRule {
  id: string;
  keywords: string[];
  phrases?: string[];
  reply: string;
  links?: ChatActionLink[];
  suggestions?: string[];
}

const INTENT_RULES: IntentRule[] = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "greetings", "yo", "sup"],
    reply:
      "Hi! I'm the ORoX Assistant. I can answer questions about ORoX v1, offline mode, pricing, shipping, privacy, or how to reach our team.",
    suggestions: [
      "What is ORoX?",
      "Does it work offline?",
      "Price & colors?",
      "How can I contact you?",
    ],
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "mail",
      "gmail",
      "reach",
      "support",
      "help",
      "press",
      "partner",
      "partnership",
      "inquiry",
      "message",
    ],
    phrases: ["talk to human", "company mail", "customer service"],
    reply: `You can reach the ORoX Robotics team directly at ${COMPANY_EMAIL}, or send a message using our Contact page. We typically reply within 1–2 business days.`,
    links: [
      { label: `Email ${COMPANY_EMAIL}`, href: `mailto:${COMPANY_EMAIL}` },
      { label: "Open Contact Form", href: "/contact" },
    ],
    suggestions: ["What is ORoX?", "How do I pre-order?"],
  },
  {
    id: "price_colors",
    keywords: [
      "price",
      "cost",
      "much",
      "usd",
      "dollar",
      "color",
      "colors",
      "cloud",
      "graphite",
      "ember",
      "buy",
      "order",
      "preorder",
      "pre-order",
      "shop",
    ],
    phrases: ["how much", "what colors"],
    reply: `ORoX v1 has a placeholder pre-order price of ৳${OROX_PRODUCT.priceUsd.toLocaleString("en-BD")} BDT and comes in three colorways: Cloud, Graphite, and Ember. You can configure and reserve yours in the shop!`,
    links: [{ label: "Shop ORoX v1", href: "/shop/orox" }],
    suggestions: ["How does shipping work?", "What's in v1?"],
  },
  {
    id: "shipping_account",
    keywords: [
      "ship",
      "shipping",
      "delivery",
      "checkout",
      "account",
      "google",
      "phone",
      "sign",
      "login",
      "cart",
    ],
    phrases: ["when will it ship", "how to order"],
    reply:
      "To reserve ORoX v1, add it to your cart on the Shop page and click 'Continue shipping'. You'll be prompted to sign in or create an account via Google, Phone Number, or Direct Email before entering your shipping address. Final batch ship dates will be announced to waitlist members first.",
    links: [
      { label: "Go to Shop", href: "/shop/orox" },
      { label: "Join Waitlist", href: "/waitlist" },
    ],
  },
  {
    id: "offline",
    keywords: ["offline", "wifi", "wi-fi", "internet", "local", "online"],
    phrases: ["without internet", "without wifi"],
    reply:
      "Yes! ORoX works both online and offline. Without Wi-Fi, it keeps showing all emotion faces, reacting to touch, shaking, and movement, playing sounds, vibrating, and running your local clock and focus timers. Online mode adds weather updates, phone-typed speech, and software updates.",
    links: [{ label: "How It Works", href: "/how-it-works" }],
    suggestions: ["How does ORoX handle privacy?", "What about the phone app?"],
  },
  {
    id: "privacy",
    keywords: [
      "privacy",
      "record",
      "recording",
      "microphone",
      "mic",
      "listen",
      "data",
      "safe",
      "security",
      "delete",
    ],
    reply: `In v1, ORoX only speaks words you explicitly type into the phone app—it never continuously streams or records room audio. Offline mode keeps daily desk interactions completely local. We never sell personal data, and you can request data deletion anytime at ${COMPANY_EMAIL}.`,
    links: [{ label: "Privacy Policy", href: "/privacy" }],
  },
  {
    id: "features_emotions",
    keywords: [
      "what",
      "feature",
      "features",
      "do",
      "emotion",
      "emotions",
      "screen",
      "display",
      "touch",
      "shake",
      "haptic",
      "vibrate",
      "weather",
      "clock",
      "timer",
      "focus",
      "speak",
      "voice",
    ],
    phrases: ["what is orox", "what can it do", "how does it work"],
    reply:
      "ORoX is a tiny IoT desk-companion robot with a 1.3-inch RGB display, speaker, and haptic vibration. It reacts to touch, shaking, and movement with expressive emotion faces, displays time, weather, and focus timers, and speaks messages you type in the companion app (with a voice upgrade planned after v1).",
    links: [
      { label: "Explore Features", href: "/features" },
      { label: "Read Our Story", href: "/about" },
    ],
  },
  {
    id: "app",
    keywords: ["app", "ios", "android", "iphone", "play", "store", "mobile"],
    reply:
      "The ORoX companion app is planned for both iOS (App Store) and Android (Google Play) and is currently marked Coming soon. It lets you send text for ORoX to speak, configure online features, and manage updates.",
    links: [{ label: "Companion App", href: "/app" }],
  },
  {
    id: "battery_warranty",
    keywords: [
      "battery",
      "charge",
      "size",
      "dimension",
      "dimensions",
      "weight",
      "warranty",
      "return",
      "refund",
      "spec",
      "specs",
    ],
    reply:
      "Final battery runtime, exact physical dimensions, and regional warranty/return terms are being finalized during hardware validation and will be published before pre-orders ship—waitlist members will receive those specs first.",
    links: [
      { label: "Read FAQ", href: "/faq" },
      { label: "Join Waitlist", href: "/waitlist" },
    ],
  },
  {
    id: "company_about",
    keywords: [
      "company",
      "who",
      "team",
      "founder",
      "story",
      "roadmap",
      "license",
      "orox",
      "about",
    ],
    reply: `ORoX Robotics builds tactile, offline-first desk hardware designed to feel alive without cloud bloat. You can read our founder note and product roadmap on the About page, or email ${COMPANY_EMAIL} for company inquiries.`,
    links: [
      { label: "About ORoX", href: "/about" },
      { label: "Terms & License", href: "/terms#license" },
    ],
  },
];

export function answerOroxQuestion(rawQuery: string): KnowledgeMatch {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return {
      reply:
        "Ask me anything about ORoX Robotics, our v1 desk companion, offline mode, pricing, shipping, or how to contact us!",
      suggestions: ["What is ORoX?", "Does it work offline?", "Price & colors?"],
    };
  }

  const tokens = q.replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean);
  let bestRule: IntentRule | null = null;
  let bestScore = 0;

  for (const rule of INTENT_RULES) {
    let score = 0;
    if (rule.phrases) {
      for (const phrase of rule.phrases) {
        if (q.includes(phrase)) score += 4;
      }
    }
    for (const kw of rule.keywords) {
      if (tokens.includes(kw)) {
        score += 2;
      } else if (kw.length > 4 && q.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore > 0) {
    return {
      reply: bestRule.reply,
      links: bestRule.links,
      suggestions: bestRule.suggestions,
    };
  }

  return {
    reply: `I'm not 100% sure about that specific detail, but our team at ${COMPANY_EMAIL} would be happy to help! You can also browse our FAQ or send us a message on the Contact page.`,
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "View FAQ", href: "/faq" },
    ],
    suggestions: [
      "What is ORoX?",
      "Does it work offline?",
      "Price & colors?",
      "How can I contact you?",
    ],
  };
}
