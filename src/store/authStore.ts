import { create } from "zustand";
import type { PublicAccount } from "@/lib/accounts";

const ACCOUNT_STORAGE_KEY = "orox-account";
const GUEST_STORAGE_KEY = "orox-guest-mode";

interface AuthStore {
  account: PublicAccount | null;
  guestMode: boolean;
  hydrated: boolean;
  authModalOpen: boolean;
  authPromptReason: string | null;
  hydrate: () => void;
  setAccount: (account: PublicAccount) => void;
  enterGuestMode: () => void;
  signOut: () => void;
  openAuthModal: (reason?: string) => void;
  closeAuthModal: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  account: null,
  guestMode: false,
  hydrated: false,
  authModalOpen: false,
  authPromptReason: null,

  hydrate: () => {
    if (get().hydrated || typeof window === "undefined") return;
    let account: PublicAccount | null = null;
    let guestMode = false;
    try {
      const rawAcc = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (rawAcc) {
        const parsed = JSON.parse(rawAcc) as PublicAccount;
        if (parsed?.id) account = parsed;
      }
      if (!account) {
        guestMode = window.localStorage.getItem(GUEST_STORAGE_KEY) === "1";
      }
    } catch {
      // ignore storage errors
    }
    set({ account, guestMode, hydrated: true });
  },

  setAccount: (account) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
        window.localStorage.removeItem(GUEST_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    set({
      account,
      guestMode: false,
      authModalOpen: false,
      authPromptReason: null,
    });
  },

  enterGuestMode: () => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
        window.localStorage.setItem(GUEST_STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    }
    set({
      account: null,
      guestMode: true,
      authModalOpen: false,
      authPromptReason: null,
    });
  },

  signOut: () => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
        window.localStorage.removeItem(GUEST_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    set({ account: null, guestMode: false });
  },

  openAuthModal: (reason) =>
    set({ authModalOpen: true, authPromptReason: reason ?? null }),

  closeAuthModal: () =>
    set({ authModalOpen: false, authPromptReason: null }),
}));
