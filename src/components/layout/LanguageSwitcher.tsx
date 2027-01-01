"use client";

import * as React from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LANGUAGES, type LanguageCode, useT } from "@/lib/i18n";

function FlagIcon({ code }: { code: LanguageCode }) {
  const cls =
    "h-[14px] w-[20px] shrink-0 rounded-[3px] border border-white/15 shadow-sm overflow-hidden";

  switch (code) {
    case "en":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect width="24" height="16" fill="#B22234" />
          <path
            d="M0 2.5h24M0 5.5h24M0 8.5h24M0 11.5h24M0 14.5h24"
            stroke="#fff"
            strokeWidth="1.25"
          />
          <rect width="10" height="8.5" fill="#3C3B6E" />
          <g fill="#fff">
            <circle cx="2" cy="2" r="0.6" />
            <circle cx="4.5" cy="2" r="0.6" />
            <circle cx="7" cy="2" r="0.6" />
            <circle cx="3.2" cy="4.2" r="0.6" />
            <circle cx="5.8" cy="4.2" r="0.6" />
            <circle cx="8.3" cy="4.2" r="0.6" />
            <circle cx="2" cy="6.4" r="0.6" />
            <circle cx="4.5" cy="6.4" r="0.6" />
            <circle cx="7" cy="6.4" r="0.6" />
          </g>
        </svg>
      );
    case "bn":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect width="24" height="16" fill="#006A4E" />
          <circle cx="10.8" cy="8" r="4.6" fill="#F42A41" />
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect x="5" y="6.2" width="2.2" height="3.4" rx="0.6" fill="#AA151B" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect width="24" height="5.34" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
        </svg>
      );
    case "ar":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect x="6" width="18" height="5.34" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.66" width="18" height="5.34" fill="#000000" />
          <rect width="6" height="16" fill="#FF0000" />
        </svg>
      );
    case "ja":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.3" fill="#BC002D" />
        </svg>
      );
    case "zh":
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true" className={cls}>
          <rect width="24" height="16" fill="#DE2910" />
          <polygon
            points="5,2.5 5.8,4.9 8.3,4.9 6.3,6.3 7.1,8.7 5,7.2 2.9,8.7 3.7,6.3 1.7,4.9 4.2,4.9"
            fill="#FFDE00"
          />
          <circle cx="9.8" cy="2.6" r="0.7" fill="#FFDE00" />
          <circle cx="11.2" cy="4.4" r="0.7" fill="#FFDE00" />
          <circle cx="11.1" cy="6.7" r="0.7" fill="#FFDE00" />
          <circle cx="9.6" cy="8.2" r="0.7" fill="#FFDE00" />
        </svg>
      );
  }
}

export interface LanguageSwitcherProps {
  compact?: boolean;
  inlineMobile?: boolean;
  floating?: boolean;
  onSelectComplete?: () => void;
}

export function LanguageSwitcher({
  compact = false,
  inlineMobile = false,
  floating = false,
  onSelectComplete,
}: LanguageSwitcherProps) {
  const { lang, setLang, meta, t } = useT();
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: LanguageCode) => {
    setLang(code);
    setOpen(false);
    onSelectComplete?.();
  };

  if (inlineMobile) {
    return (
      <div className="pt-2 border-t border-white/10">
        <p className="mb-2 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#8B8B92]">
          <Globe className="h-3.5 w-3.5 text-[#FF5B2E]" />
          <span>{t.nav.languageLabel}</span>
        </p>
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="grid grid-cols-2 gap-1.5"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                data-lang-option={item.code}
                onClick={() => handleSelect(item.code)}
                className={`lang-option flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-[13px] transition-colors cursor-pointer ${
                  active
                    ? "lang-option-active border-[#FF5B2E]/50 bg-[#FF5B2E]/15 text-[#FF5B2E] font-medium"
                    : "border-white/10 bg-white/[0.03] text-[#F3F3F0] hover:bg-white/[0.08]"
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <FlagIcon code={item.code} />
                  <span
                    className="truncate"
                    style={{ fontFamily: item.fontStack }}
                  >
                    {item.nativeName}
                  </span>
                </span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        data-testid="language-switcher-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageLabel}
        className={`lang-trigger inline-flex items-center gap-1.5 rounded-full border text-[12.5px] xl:text-[13px] leading-none text-[#F3F3F0] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[rgba(255,255,255,0.08)] hover:border-[#FF5B2E]/45 cursor-pointer whitespace-nowrap ${
          floating
            ? "lang-trigger-floating bg-white/[0.06] backdrop-blur-2xl backdrop-saturate-150 border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_40px_rgba(0,0,0,0.45)] px-3.5 py-2"
            : `h-[34px] border-[rgba(255,255,255,0.12)] ${compact ? "w-[34px] justify-center px-0 sm:w-auto sm:px-3" : "px-3"}`
        } ${open ? "border-[#FF5B2E]/50 bg-[rgba(255,255,255,0.08)]" : ""}`}
      >
        <Globe className="h-3.5 w-3.5 text-[#F9840A] shrink-0" />
        <span
          className={compact ? "hidden sm:inline" : "inline"}
          style={{ fontFamily: meta.fontStack }}
        >
          {meta.nativeName}
        </span>
        <ChevronDown
          className={`${compact ? "hidden sm:inline-block" : ""} h-3.5 w-3.5 text-[#8B8B92] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          dir="ltr"
          className="lang-menu absolute right-[-40px] sm:right-0 top-[calc(100%+12px)] z-[70] w-[215px] rounded-[18px] border border-white/15 bg-[#141418]/95 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
        >
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                data-lang-option={item.code}
                onClick={() => handleSelect(item.code)}
                className={`lang-option flex w-full items-center justify-between gap-2.5 rounded-[12px] px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  active
                    ? "lang-option-active bg-[#FF5B2E]/15 text-[#FF5B2E] font-medium"
                    : "text-[#F3F3F0] hover:bg-white/[0.08]"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <FlagIcon code={item.code} />
                  <span
                    className="truncate"
                    style={{ fontFamily: item.fontStack }}
                  >
                    {item.nativeName}
                  </span>
                </span>
                {active && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#FF5B2E]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
