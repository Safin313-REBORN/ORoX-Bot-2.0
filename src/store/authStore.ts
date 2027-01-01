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
    let authModalOpen = false;
    let authPromptReason: string | null = null;

    try {
      const rawAcc = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (rawAcc) {
        const parsed = JSON.parse(rawAcc) as PublicAccount;
        if (parsed?.id) account = parsed;
      }
      if (!account) {
        guestMode = window.localStorage.getItem(GUEST_STORAGE_KEY) === "1";
      }

      const params = new URLSearchParams(window.location.search);
      const googleErr = params.get("google_auth");
      if (googleErr) {
        authModalOpen = true;
        authPromptReason =
          googleErr === "unconfigured"
            ? "Google OAuth is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET from Google Cloud Console."
            : "Google sign-in could not be completed. Please try again.";
        params.delete("google_auth");
        const cleanQuery = params.toString();
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}`
        );
      }
    } catch {
      // ignore storage errors
    }

    set({
      account,
      guestMode,
      hydrated: true,
      ...(authModalOpen ? { authModalOpen, authPromptReason } : {}),
    });

    // Reconcile client state with authoritative httpOnly session cookie
    fetch("/api/auth/session")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { account?: PublicAccount | null } | null) => {
        if (!data) return;
        if (data.account?.id) {
          try {
            window.localStorage.setItem(
              ACCOUNT_STORAGE_KEY,
              JSON.stringify(data.account)
            );
            window.localStorage.removeItem(GUEST_STORAGE_KEY);
          } catch {
            // ignore
          }
          set({ account: data.account, guestMode: false });
        } else if (get().account) {
          try {
            window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
          } catch {
            // ignore
          }
          set({ account: null });
        }
      })
      .catch(() => {
        // ignore network errors during background hydration
      });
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
    fetch("/api/auth/session", { method: "DELETE" }).catch(() => {});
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
    fetch("/api/auth/session", { method: "DELETE" }).catch(() => {});
    set({ account: null, guestMode: false });
  },

  openAuthModal: (reason) =>
    set({ authModalOpen: true, authPromptReason: reason ?? null }),

  closeAuthModal: () =>
    set({ authModalOpen: false, authPromptReason: null }),
}));
