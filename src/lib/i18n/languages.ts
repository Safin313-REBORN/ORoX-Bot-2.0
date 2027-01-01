import type { LanguageCode, LanguageMeta } from "./types";

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export const LANGUAGES: LanguageMeta[] = [
  {
    code: "en",
    nativeName: "English",
    englishName: "English",
    dir: "ltr",
    fontStack: "var(--font-inter), system-ui, sans-serif",
    speechLang: "en-US",
  },
  {
    code: "bn",
    nativeName: "বাংলা",
    englishName: "Bangla",
    dir: "ltr",
    fontStack: "var(--font-bn), var(--font-inter), system-ui, sans-serif",
    speechLang: "bn-BD",
  },
  {
    code: "es",
    nativeName: "Español",
    englishName: "Spanish",
    dir: "ltr",
    fontStack: "var(--font-inter), system-ui, sans-serif",
    speechLang: "es-ES",
  },
  {
    code: "fr",
    nativeName: "Français",
    englishName: "French",
    dir: "ltr",
    fontStack: "var(--font-inter), system-ui, sans-serif",
    speechLang: "fr-FR",
  },
  {
    code: "de",
    nativeName: "Deutsch",
    englishName: "German",
    dir: "ltr",
    fontStack: "var(--font-inter), system-ui, sans-serif",
    speechLang: "de-DE",
  },
  {
    code: "ar",
    nativeName: "العربية",
    englishName: "Arabic",
    dir: "rtl",
    fontStack: "var(--font-ar), var(--font-inter), system-ui, sans-serif",
    speechLang: "ar-AE",
  },
  {
    code: "ja",
    nativeName: "日本語",
    englishName: "Japanese",
    dir: "ltr",
    fontStack: "var(--font-ja), var(--font-inter), system-ui, sans-serif",
    speechLang: "ja-JP",
  },
  {
    code: "zh",
    nativeName: "中文",
    englishName: "Chinese (Simplified)",
    dir: "ltr",
    fontStack: "var(--font-zh), var(--font-inter), system-ui, sans-serif",
    speechLang: "zh-CN",
  },
];

const LANGUAGE_MAP = new Map<LanguageCode, LanguageMeta>(
  LANGUAGES.map((meta) => [meta.code, meta])
);

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && LANGUAGE_MAP.has(value as LanguageCode);
}

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return LANGUAGE_MAP.get(code) ?? LANGUAGES[0];
}
