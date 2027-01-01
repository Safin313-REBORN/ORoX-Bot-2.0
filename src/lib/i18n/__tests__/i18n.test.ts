import { describe, expect, it } from "vitest";
import { LANGUAGES, getLanguageMeta, isLanguageCode } from "../languages";
import { TRANSLATIONS } from "../index";
import { useLanguageStore } from "@/store/languageStore";

function collectLeafKeys(obj: unknown, prefix = ""): string[] {
  if (obj === null || typeof obj !== "object") return [prefix];
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) =>
      collectLeafKeys(item, `${prefix}[${idx}]`)
    );
  }
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
    collectLeafKeys(v, prefix ? `${prefix}.${k}` : k)
  );
}

function getAtPath(obj: unknown, path: string): unknown {
  const tokens = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let cur: unknown = obj;
  for (const token of tokens) {
    if (cur === null || cur === undefined) return undefined;
    cur = (cur as Record<string, unknown>)[token];
  }
  return cur;
}

describe("i18n configuration and translations", () => {
  it("exposes 8 curated international languages including Bangla", () => {
    const codes = LANGUAGES.map((l) => l.code);
    expect(codes).toEqual(["en", "bn", "es", "fr", "de", "ar", "ja", "zh"]);
    expect(isLanguageCode("bn")).toBe(true);
    expect(isLanguageCode("xx")).toBe(false);
  });

  it("configures official script fonts and RTL direction correctly", () => {
    expect(getLanguageMeta("bn").fontStack).toContain("--font-bn");
    expect(getLanguageMeta("ar").fontStack).toContain("--font-ar");
    expect(getLanguageMeta("ar").dir).toBe("rtl");
    expect(getLanguageMeta("ja").fontStack).toContain("--font-ja");
    expect(getLanguageMeta("zh").fontStack).toContain("--font-zh");
    expect(getLanguageMeta("en").dir).toBe("ltr");
    expect(getLanguageMeta("bn").dir).toBe("ltr");
  });

  it("has complete non-empty translation keys matching English", () => {
    const enKeys = collectLeafKeys(TRANSLATIONS.en);
    for (const lang of LANGUAGES) {
      const dict = TRANSLATIONS[lang.code];
      expect(dict, `Missing dictionary for ${lang.code}`).toBeDefined();
      const langKeys = collectLeafKeys(dict);
      expect(langKeys).toEqual(enKeys);
      for (const key of enKeys) {
        const val = getAtPath(dict, key);
        expect(typeof val, `${lang.code}.${key} should be string`).toBe(
          "string"
        );
        expect(
          (val as string).trim().length,
          `${lang.code}.${key} should not be empty`
        ).toBeGreaterThan(0);
      }
    }
  });

  it("updates language store cleanly", () => {
    useLanguageStore.getState().setLang("bn");
    expect(useLanguageStore.getState().lang).toBe("bn");
    useLanguageStore.getState().setLang("ar");
    expect(useLanguageStore.getState().lang).toBe("ar");
    useLanguageStore.getState().setLang("en");
    expect(useLanguageStore.getState().lang).toBe("en");
  });
});
