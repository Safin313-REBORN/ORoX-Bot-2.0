"use client";

import { create } from "zustand";
import {
  DEFAULT_LANGUAGE,
  getLanguageMeta,
  isLanguageCode,
} from "@/lib/i18n/languages";
import type { LanguageCode } from "@/lib/i18n/types";

const STORAGE_KEY = "orox-lang";

export function applyLanguageToDocument(lang: LanguageCode) {
  if (typeof document === "undefined") return;
  const meta = getLanguageMeta(lang);
  const html = document.documentElement;
  html.lang = lang;
  html.dataset.lang = lang;
  html.dir = meta.dir;
}

interface LanguageState {
  lang: LanguageCode;
  hydrated: boolean;
  setLang: (lang: LanguageCode) => void;
  hydrate: () => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  lang: DEFAULT_LANGUAGE,
  hydrated: false,

  setLang: (lang) => {
    const safeLang = isLanguageCode(lang) ? lang : DEFAULT_LANGUAGE;
    applyLanguageToDocument(safeLang);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, safeLang);
      } catch {
        // Ignore storage quota/privacy errors
      }
    }
    set({ lang: safeLang, hydrated: true });
  },

  hydrate: () => {
    let nextLang: LanguageCode = DEFAULT_LANGUAGE;
    if (typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (isLanguageCode(saved)) {
          nextLang = saved;
        }
      } catch {
        nextLang = DEFAULT_LANGUAGE;
      }
    }
    applyLanguageToDocument(nextLang);
    set({ lang: nextLang, hydrated: true });
  },
}));
