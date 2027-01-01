"use client";

import { useLanguageStore } from "@/store/languageStore";
import { getLanguageMeta, LANGUAGES } from "./languages";
import type { LanguageCode, TranslationDictionary } from "./types";
import { en } from "./translations/en";
import { bn } from "./translations/bn";
import { es } from "./translations/es";
import { fr } from "./translations/fr";
import { de } from "./translations/de";
import { ar } from "./translations/ar";
import { ja } from "./translations/ja";
import { zh } from "./translations/zh";

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en,
  bn,
  es,
  fr,
  de,
  ar,
  ja,
  zh,
};

export { LANGUAGES, getLanguageMeta };
export type { LanguageCode, LanguageMeta, TranslationDictionary } from "./types";

export function useT() {
  const lang = useLanguageStore((s) => s.lang);
  const setLang = useLanguageStore((s) => s.setLang);
  const meta = getLanguageMeta(lang);
  const t = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
  return { lang, setLang, meta, t };
}
