import { create } from "zustand";
import { OROX_PRODUCT } from "@/config/orox-product";

export interface CartItem {
  colorIndex: number;
  qty: number;
}

const STORAGE_KEY = "orox-cart";

export function mergeCartItem(
  items: CartItem[],
  colorIndex: number,
  qty: number,
  maxQty = OROX_PRODUCT.maxQtyPerColor
): CartItem[] {
  const safeQty = Math.max(1, Math.min(maxQty, qty));
  const idx = items.findIndex((x) => x.colorIndex === colorIndex);
  if (idx === -1) {
    return [...items, { colorIndex, qty: safeQty }];
  }
  return items.map((item, i) =>
    i === idx ? { ...item, qty: Math.min(maxQty, item.qty + safeQty) } : item
  );
}

export function setCartItemQty(
  items: CartItem[],
  colorIndex: number,
  nextQty: number,
  maxQty = OROX_PRODUCT.maxQtyPerColor
): CartItem[] {
  if (nextQty < 1) {
    return items.filter((x) => x.colorIndex !== colorIndex);
  }
  const clamped = Math.min(maxQty, nextQty);
  return items.map((item) =>
    item.colorIndex === colorIndex ? { ...item, qty: clamped } : item
  );
}

export function removeCartItem(
  items: CartItem[],
  colorIndex: number
): CartItem[] {
  return items.filter((x) => x.colorIndex !== colorIndex);
}

export function getCartTotals(
  items: CartItem[],
  unitPrice?: number
): { totalQty: number; subtotal: number } {
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => {
    const price =
      unitPrice ??
      OROX_PRODUCT.colors[item.colorIndex]?.priceUsd ??
      OROX_PRODUCT.priceUsd;
    return sum + item.qty * price;
  }, 0);
  return { totalQty, subtotal };
}

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is CartItem =>
        typeof x?.colorIndex === "number" &&
        typeof x?.qty === "number" &&
        x.qty >= 1 &&
        x.colorIndex >= 0 &&
        x.colorIndex < OROX_PRODUCT.colors.length
    );
  } catch {
    return [];
  }
}

function writeStoredCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  hydrated: boolean;
  popCount: number;
  hydrate: () => void;
  addItem: (colorIndex: number, qty: number) => void;
  updateQty: (colorIndex: number, delta: number) => void;
  removeItem: (colorIndex: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  triggerPop: () => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  hydrated: false,
  popCount: 0,
  hydrate: () => {
    if (get().hydrated) return;
    set({ items: readStoredCart(), hydrated: true });
  },
  addItem: (colorIndex, qty) => {
    const next = mergeCartItem(get().items, colorIndex, qty);
    writeStoredCart(next);
    set({ items: next });
  },
  updateQty: (colorIndex, delta) => {
    const current = get().items.find((i) => i.colorIndex === colorIndex);
    if (!current) return;
    const next = setCartItemQty(get().items, colorIndex, current.qty + delta);
    writeStoredCart(next);
    set({ items: next });
  },
  removeItem: (colorIndex) => {
    const next = removeCartItem(get().items, colorIndex);
    writeStoredCart(next);
    set({ items: next });
  },
  clearCart: () => {
    writeStoredCart([]);
    set({ items: [] });
  },
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  triggerPop: () => set((s) => ({ popCount: s.popCount + 1 })),
}));
