export interface OroxColorOption {
  id: string;
  name: string;
  palette: [string, string, string, string]; // c1, c2, c3, ear
}

export const OROX_PRODUCT = {
  id: "orox-v1",
  name: "ORoX",
  eyebrow: "Desk companion · Version 1",
  tagline:
    "A tiny desk buddy that actually feels. Touch it, shake it, talk through it.",
  priceUsd: 99,
  priceLabel: "Placeholder price",
  shipDateLabel: "Pre-order · Ship date TBA",
  maxQtyPerColor: 9,
  colors: [
    {
      id: "cloud",
      name: "Cloud",
      palette: ["#ffffff", "#EDEDEA", "#C4C4BF", "#2a2a2e"],
    },
    {
      id: "graphite",
      name: "Graphite",
      palette: ["#6a6a72", "#3a3a40", "#1d1d21", "#cfcfd4"],
    },
    {
      id: "ember",
      name: "Ember",
      palette: ["#ff9a74", "#FF5B2E", "#C9401C", "#2a2a2e"],
    },
  ] as OroxColorOption[],
} as const;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
