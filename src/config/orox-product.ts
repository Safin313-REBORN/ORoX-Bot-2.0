export interface OroxColorOption {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  priceUsd: number;
  showHead: boolean;
  showBody: boolean;
  palette: [string, string, string, string]; // c1, c2, c3, ear
}

const CHARCOAL_PALETTE: [string, string, string, string] = [
  "#3f4043",
  "#2b2c2e",
  "#1b1c1e",
  "linear-gradient(135deg, #ffa733 0%, #ff7300 45%, #d65100 100%)",
];

export const OROX_PRODUCT = {
  id: "orox-v1",
  name: "ORoX",
  eyebrow: "Desk companion · Version 1",
  tagline:
    "A tiny desk buddy that actually feels. Touch it, shake it, talk through it.",
  priceUsd: 11900,
  priceBdt: 11900,
  priceLabel: "Pre-order price (BDT)",
  shipDateLabel: "Pre-order · Ship date TBA",
  maxQtyPerColor: 9,
  signatureColor: {
    id: "charcoal",
    name: "Matte Charcoal",
    palette: CHARCOAL_PALETTE,
  },
  colors: [
    {
      id: "combo",
      name: "Combo (Head + Body)",
      shortLabel: "Combo",
      description: "Head + Body together",
      priceUsd: 11900,
      showHead: true,
      showBody: true,
      palette: CHARCOAL_PALETTE,
    },
    {
      id: "head",
      name: "Head Only",
      shortLabel: "Head",
      description: "Interactive 1.3″ display head",
      priceUsd: 7900,
      showHead: true,
      showBody: false,
      palette: CHARCOAL_PALETTE,
    },
    {
      id: "body",
      name: "Body Only",
      shortLabel: "Body",
      description: "Modular ORoX chassis & base",
      priceUsd: 4900,
      showHead: false,
      showBody: true,
      palette: CHARCOAL_PALETTE,
    },
  ] as OroxColorOption[],
} as const;

export function formatUsd(amount: number): string {
  return `৳${new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}
