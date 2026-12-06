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

const BDT_PRICE = `৳${OROX_PRODUCT.priceUsd.toLocaleString("en-BD")} BDT`;

export const OROX_SYSTEM_PROMPT = `You are the official ORoX Assistant for ORoX Robotics.
Answer visitor questions concisely, warmly, and accurately using ONLY these facts from our website:
- Company: ORoX Robotics. Company & support email: ${COMPANY_EMAIL}.
- Social Media: @oroxrobot on Instagram, X (Twitter), YouTube, GitHub (github.com/oroxrobot), LinkedIn, and Facebook—all linked on /contact.
- Product: ORoX v1 is a tiny IoT desk-companion robot with a 1.3-inch RGB display, built-in speaker, and haptic vibration.
- Specifications: 1.3" RGB display; Touch, shake & movement interaction; Speaker & haptic vibration feedback; IoT with companion phone app (online & offline modes); Speaks phone-typed input (voice upgrade planned in v1.x); Battery runtime & exact physical dimensions are TBA pending hardware validation.
- 9 Core Features (/features): Living emotion faces (idle, happy, love, sleepy, dizzy, grumpy), touch/shake/movement reactions, sound & haptics, time & weather display, phone-typed speech, online & offline autonomy, 25:00 focus timers, and daily desk nudges ("Stand up and stretch", "Drink some water").
- Offline & Online Modes: Works completely offline (all emotion faces, touch/shake/movement reactions, sounds, haptics, clock, and focus timers stay local—never a brick when Wi-Fi drops). Online mode adds live weather, phone-typed speech, and software updates.
- Speech & Privacy: In v1, ORoX only speaks words you explicitly type in the companion phone app; it never continuously streams or records room audio. We do not sell personal data; deletion requests go to ${COMPANY_EMAIL}.
- Companion App (/app): Planned for iOS (App Store) and Android (Google Play), currently marked Coming soon.
- Pricing & Colors (/shop/orox): ${BDT_PRICE} placeholder pre-order price. Available in 3 colorways: Cloud, Graphite, and Ember. Ship date TBA.
- Account & View-Only Mode: Visitors can browse in No-Account (View-only) mode, or create an account via Continue with Google (Google OAuth), Bangladeshi Phone Number (+880 1XXX-XXXXXX / 01XXXXXXXXX), or Direct Email Sign In (demo@gmail.com / demo is available for quick testing). Buying, posting Customer Gallery reviews, and sending contact messages require signing in.
- Ordering & Shipping (/checkout): Add ORoX v1 to cart, click "Continue shipping", sign in or create an account, enter shipping address, and click "Pay Now". After ordering, a delivery animation and Thank You letter appear and order details are emailed to ${COMPANY_EMAIL}.
- Updates, Blog & Customer Gallery (/blog): Includes engineering & launch posts ("Designing Offline-First Emotions for an IoT Companion", "Meet ORoX: A Tiny Desk Buddy That Actually Feels") plus the Customer Gallery where signed-in users can upload a photo with ORoX, rate 1–5 stars, and share their experience.
- Legal & License (/terms, /privacy, /cookies): Proprietary hardware & firmware license by ORoX Robotics; third-party web libraries under MIT/Apache-2.0/BSD.
If a user asks something outside these facts (like custom bulk orders, wholesale, or unreleased details), be honest and invite them to email ${COMPANY_EMAIL} or use /contact.`;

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
    keywords: ["hi", "hello", "hey", "greetings", "yo", "sup", "assalamualaikum"],
    reply:
      "Hi! I'm the ORoX Assistant. I know everything about ORoX v1, specs, offline mode, ৳11,900 BDT pricing, Bangladeshi phone/account sign-in, Customer Gallery, and how to contact our team.",
    suggestions: [
      "What is ORoX?",
      "Price & colors?",
      "How does account & shipping work?",
      "How can I contact you?",
    ],
  },
  {
    id: "social_links",
    keywords: [
      "social",
      "instagram",
      "insta",
      "facebook",
      "fb",
      "linkedin",
      "youtube",
      "twitter",
      "x",
      "github",
      "repo",
      "follow",
    ],
    reply:
      "You can follow and connect with ORoX Robotics (@oroxrobot) on Instagram, X (Twitter), YouTube, GitHub, LinkedIn, and Facebook—or message us directly at " +
      COMPANY_EMAIL +
      ". All social buttons are on our Contact page!",
    links: [
      { label: "Contact & Socials", href: "/contact" },
      { label: "GitHub @oroxrobot", href: "https://github.com/oroxrobot" },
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
    phrases: ["talk to human", "company mail", "customer service", "how to contact"],
    reply: `You can email ORoX Robotics directly at ${COMPANY_EMAIL}, or send a message through our Contact page (requires signing in). We typically reply within 1–2 business days.`,
    links: [
      { label: `Email ${COMPANY_EMAIL}`, href: `mailto:${COMPANY_EMAIL}` },
      { label: "Open Contact Page", href: "/contact" },
    ],
    suggestions: ["What is ORoX?", "Price & colors?"],
  },
  {
    id: "account_auth",
    keywords: [
      "account",
      "login",
      "signin",
      "sign",
      "signup",
      "register",
      "google",
      "oauth",
      "phone",
      "number",
      "bangladeshi",
      "880",
      "demo",
      "guest",
      "view",
      "password",
    ],
    phrases: ["view only", "no account", "create account", "how to login"],
    reply:
      "You can browse the site in No-Account (View-only) mode, or create an account via Continue with Google, a Bangladeshi phone number (+880 1XXX-XXXXXX / 01XXXXXXXXX), or Direct Email Sign In (demo@gmail.com / demo is available for quick testing). Buying, posting Customer Gallery reviews, and sending contact messages require an account.",
    links: [
      { label: "Go to Checkout / Sign In", href: "/checkout" },
      { label: "Shop ORoX v1", href: "/shop/orox" },
    ],
  },
  {
    id: "price_colors",
    keywords: [
      "price",
      "cost",
      "much",
      "bdt",
      "taka",
      "currency",
      "tk",
      "color",
      "colors",
      "colorway",
      "cloud",
      "graphite",
      "ember",
      "buy",
      "order",
      "preorder",
      "pre-order",
      "shop",
    ],
    phrases: ["how much", "what colors", "which color"],
    reply: `ORoX v1 is priced at ${BDT_PRICE} (placeholder pre-order price) and comes in three colorways: Cloud, Graphite, and Ember. Configure yours and add it to your cart on the Shop page!`,
    links: [{ label: "Shop ORoX v1", href: "/shop/orox" }],
    suggestions: ["How does shipping work?", "What are the specs?"],
  },
  {
    id: "shipping_checkout",
    keywords: [
      "ship",
      "shipping",
      "delivery",
      "checkout",
      "cart",
      "pay",
      "payment",
      "thank",
      "letter",
      "truck",
    ],
    phrases: ["when will it ship", "how to order", "how to buy"],
    reply: `To order ORoX v1, add it to your cart on /shop/orox and click "Continue shipping". Sign in (Google, Bangladeshi phone, or email), enter your shipping address, and click "Pay Now". You'll see our delivery confirmation & Thank You letter, and order details are sent to ${COMPANY_EMAIL}.`,
    links: [
      { label: "Go to Shop", href: "/shop/orox" },
      { label: "Join Waitlist", href: "/waitlist" },
    ],
  },
  {
    id: "gallery_blog",
    keywords: [
      "gallery",
      "review",
      "reviews",
      "photo",
      "picture",
      "pic",
      "experience",
      "blog",
      "update",
      "updates",
      "journal",
      "article",
      "post",
    ],
    phrases: ["customer gallery", "share experience", "post review"],
    reply:
      "On our Updates & Journal page (/blog), you can read our engineering & launch stories and explore the Customer Gallery! Signed-in users can upload a photo with their ORoX robot, rate it 1–5 stars, and share their desk experience.",
    links: [{ label: "Updates & Customer Gallery", href: "/blog" }],
  },
  {
    id: "offline",
    keywords: ["offline", "wifi", "wi-fi", "internet", "local", "online", "brick"],
    phrases: ["without internet", "without wifi"],
    reply:
      "Yes! ORoX is built offline-first so it never turns into a brick when Wi-Fi drops. Without internet, all emotion faces, touch/shake/movement reactions, sounds, haptic vibration, clock, and 25:00 focus timers continue running locally. Online mode adds weather, phone-typed speech, and software updates.",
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
      "cookie",
      "cookies",
    ],
    reply: `In v1, ORoX only speaks words you explicitly type in the companion phone app—it never continuously streams or records room audio. Offline mode keeps daily desk interactions completely local. We never sell personal data, and you can request deletion anytime at ${COMPANY_EMAIL}.`,
    links: [{ label: "Privacy Policy", href: "/privacy" }],
  },
  {
    id: "specs",
    keywords: [
      "spec",
      "specs",
      "specification",
      "specifications",
      "display",
      "screen",
      "inch",
      "rgb",
      "hardware",
      "sensor",
      "sensors",
      "battery",
      "charge",
      "size",
      "dimension",
      "dimensions",
      "warranty",
      "return",
    ],
    phrases: ["what are the specs", "battery life"],
    reply:
      'ORoX v1 specs: 1.3" RGB display; touch, shake & movement interaction; built-in speaker and haptic vibration; IoT with companion phone app (online & offline modes); and phone-typed speech (voice upgrade planned in v1.x). Final battery runtime, exact physical dimensions, and regional warranty terms are being finalized during hardware validation.',
    links: [
      { label: "View FAQ", href: "/faq" },
      { label: "Shop ORoX v1", href: "/shop/orox" },
    ],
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
      "touch",
      "shake",
      "haptic",
      "vibrate",
      "weather",
      "clock",
      "timer",
      "focus",
      "nudge",
      "nudges",
      "speak",
      "voice",
      "buddy",
    ],
    phrases: ["what is orox", "what can it do", "how does it work"],
    reply:
      "ORoX is a tiny IoT desk-companion robot with a 1.3-inch RGB display, speaker, and haptic vibration. It reacts to touch, shaking, and movement with living emotion faces (happy, love, sleepy, dizzy, grumpy, idle), shows time & weather, runs 25:00 focus timers and desk nudges, and speaks words typed from the phone app.",
    links: [
      { label: "Explore 9 Features", href: "/features" },
      { label: "Read Our Story", href: "/about" },
    ],
  },
  {
    id: "app",
    keywords: ["app", "ios", "android", "iphone", "play", "store", "mobile"],
    reply:
      "The ORoX companion app is planned for both iOS (App Store) and Android (Google Play) and is currently marked Coming soon. It lets you send words for ORoX to speak, manage online features, and install firmware updates.",
    links: [{ label: "Companion App", href: "/app" }],
  },
  {
    id: "theme_ui",
    keywords: ["theme", "dark", "light", "white", "mode", "bb8", "star"],
    reply:
      "You can switch between Dark and Light themes anytime using the animated BB-8 droid toggle in the top-right corner of the site!",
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
      "terms",
      "orox",
      "about",
    ],
    reply: `ORoX Robotics builds tactile, offline-first desk hardware designed to feel alive without cloud bloat. v1 launches with core emotions, sensors, haptics, and timers, with v1.x planning interactive voice upgrades. Read more on our About page or email ${COMPANY_EMAIL}.`,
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
        "Ask me anything about ORoX Robotics, our v1 desk companion, offline mode, ৳11,900 BDT pricing, Bangladeshi phone/account sign-in, Customer Gallery, or how to contact us!",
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
    reply: `I don't have that exact detail in my training yet, but our team at ${COMPANY_EMAIL} will gladly answer! You can also browse our FAQ or reach out on the Contact page.`,
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "View FAQ", href: "/faq" },
    ],
    suggestions: [
      "What is ORoX?",
      "Price & colors?",
      "How does account & shipping work?",
      "How can I contact you?",
    ],
  };
}
