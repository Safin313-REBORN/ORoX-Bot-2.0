"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from "lucide-react";
import { useT } from "@/lib/i18n";

const MANUAL_PDF_URL = "/downloads/ORoX-Bot-User-Manual-V1.0.pdf";

const MANUAL_PAGES = [
  "/images/manual/01-cover.jpg",
  "/images/manual/02-in-the-box.jpg",
  "/images/manual/03-body-buttons.jpg",
  "/images/manual/04-theme-bodies.jpg",
  "/images/manual/05-modes.jpg",
  "/images/manual/06-interactions.jpg",
  "/images/manual/07-emotion-switch.jpg",
  "/images/manual/08-offline-voice.jpg",
  "/images/manual/09-voice-commands.jpg",
  "/images/manual/10-safety-charging.jpg",
] as const;

export function AboutManualSection() {
  const { t } = useT();
  const [active, setActive] = React.useState(0);
  const [zoomed, setZoomed] = React.useState(false);

  const total = MANUAL_PAGES.length;
  const chapter = t.manual.chapters[active] ?? t.manual.chapters[0];
  const imgSrc = MANUAL_PAGES[active] ?? MANUAL_PAGES[0];
  const progressPct = ((active + 1) / total) * 100;

  React.useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
      if (e.key === "ArrowRight") setActive((i) => Math.min(total - 1, i + 1));
      if (e.key === "ArrowLeft") setActive((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed, total]);

  const goPrev = () => setActive((i) => (i > 0 ? i - 1 : i));
  const goNext = () => setActive((i) => (i < total - 1 ? i + 1 : i));

  return (
    <section
      id="manual"
      className="mt-14 sm:mt-20 border-t border-[rgba(255,255,255,0.1)] pt-10 sm:pt-14 scroll-mt-24"
    >
      {/* Official documentation header + single unified PDF download strip */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B8B92]">
            {t.manual.badge}
          </p>
          <h2 className="mt-2.5 font-heading text-[26px] font-semibold tracking-[-0.03em] text-[#F3F3F0] sm:text-[38px]">
            {t.manual.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#8B8B92] sm:text-[15px]">
            {t.manual.subtitle}
          </p>
        </div>

        <div className="manual-download-box flex flex-col gap-3 rounded-[12px] border border-[rgba(255,255,255,0.1)] bg-[#0E0E11] px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="h-5 w-5 shrink-0 text-[#8B8B92]" strokeWidth={1.6} />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-[#F3F3F0]">
                ORoX-Bot-User-Manual-V1.0.pdf
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#8B8B92]">
                {t.manual.metaInfo} · 1.2 MB
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={MANUAL_PDF_URL}
              download="ORoX-Bot-User-Manual-V1.0.pdf"
              data-testid="manual-download-btn"
              className="inline-flex h-[34px] items-center gap-1.5 rounded-[8px] bg-[#F3F3F0] px-3.5 text-[12.5px] font-medium text-[#0A0A0B] transition-colors hover:bg-[#FF5B2E] hover:text-white whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>{t.manual.downloadPdf}</span>
            </a>
            <a
              href={MANUAL_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="manual-open-pdf"
              aria-label={t.manual.openPdf}
              title={t.manual.openPdf}
              className="inline-flex h-[34px] items-center gap-1 rounded-[8px] border border-[rgba(255,255,255,0.12)] px-2.5 text-[12.5px] font-medium text-[#8B8B92] transition-colors hover:border-[rgba(255,255,255,0.28)] hover:text-[#F3F3F0] whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{t.manual.openPdf}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Single unified two-pane documentation frame */}
      <div className="manual-frame mt-8 overflow-hidden rounded-[14px] border border-[rgba(255,255,255,0.1)] bg-[#0E0E11]">
        {/* Mobile horizontal hairline tab bar */}
        <div className="no-scrollbar flex overflow-x-auto border-b border-[rgba(255,255,255,0.08)] lg:hidden">
          {t.manual.chapters.map((ch, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={`mob-${idx}`}
                type="button"
                onClick={() => setActive(idx)}
                className={`shrink-0 border-b-2 px-4 py-3 text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "border-[#FF5B2E] text-[#F3F3F0] bg-white/[0.03]"
                    : "border-transparent text-[#8B8B92] hover:text-[#F3F3F0]"
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] tabular-nums opacity-70">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {ch.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[272px_1fr]">
          {/* Desktop Table of Contents Rail */}
          <aside
            data-testid="manual-chapters"
            aria-label="Manual table of contents"
            className="hidden lg:flex lg:flex-col border-e border-[rgba(255,255,255,0.08)]"
          >
            <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6E76]">
              <span>Contents</span>
              <span className="tabular-nums">{total} pages</span>
            </div>
            <div className="divide-y divide-[rgba(255,255,255,0.05)]">
              {t.manual.chapters.map((ch, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={`desk-${idx}`}
                    type="button"
                    data-manual-page={idx}
                    aria-pressed={isActive}
                    onClick={() => setActive(idx)}
                    className={`manual-toc-item flex w-full items-baseline gap-3 border-s-2 px-5 py-3.5 text-start transition-colors cursor-pointer ${
                      isActive
                        ? "manual-toc-active border-s-[#FF5B2E] bg-white/[0.04] text-[#F3F3F0]"
                        : "border-s-transparent text-[#8B8B92] hover:bg-white/[0.02] hover:text-[#F3F3F0]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                        isActive ? "text-[#FF5B2E]" : "text-[#6E6E76]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13px] font-medium leading-snug">
                      {ch.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Document Viewer Pane */}
          <div className="flex min-w-0 flex-col">
            {/* Minimal Viewer Toolbar */}
            <div className="relative flex items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.08)] px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-baseline gap-3">
                <span className="font-mono text-[11px] tabular-nums text-[#8B8B92] shrink-0">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <h3 className="truncate text-[14px] font-semibold tracking-[-0.01em] text-[#F3F3F0]">
                  {chapter.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  data-testid="manual-prev"
                  onClick={goPrev}
                  disabled={active === 0}
                  aria-label={t.manual.prev}
                  title={t.manual.prev}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[rgba(255,255,255,0.1)] text-[#F3F3F0] transition-colors hover:border-[rgba(255,255,255,0.28)] hover:bg-white/[0.05] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  data-testid="manual-next"
                  onClick={goNext}
                  disabled={active === total - 1}
                  aria-label={t.manual.next}
                  title={t.manual.next}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[rgba(255,255,255,0.1)] text-[#F3F3F0] transition-colors hover:border-[rgba(255,255,255,0.28)] hover:bg-white/[0.05] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  aria-label="Zoom page"
                  title="Zoom page"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[rgba(255,255,255,0.1)] text-[#8B8B92] transition-colors hover:border-[rgba(255,255,255,0.28)] hover:bg-white/[0.05] hover:text-[#F3F3F0] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Subtle 2px hairline progress track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
              >
                <div
                  className="h-full bg-[#FF5B2E] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Studio Mat Stage displaying the clean printed sheet */}
            <div className="manual-stage flex min-h-[260px] sm:min-h-[520px] flex-1 items-center justify-center bg-[#16161A] px-3 py-4 sm:px-8 sm:py-8">
              <img
                src={imgSrc}
                alt={chapter.title}
                data-testid="manual-active-image"
                onClick={() => setZoomed(true)}
                className="max-h-[440px] sm:max-h-[580px] max-w-full w-auto rounded-[6px] bg-white object-contain shadow-[0_14px_40px_rgba(0,0,0,0.48)] ring-1 ring-black/10 cursor-zoom-in"
              />
            </div>

            {/* Restrained Caption Footer */}
            <div className="flex flex-col gap-2 border-t border-[rgba(255,255,255,0.08)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p
                data-testid="manual-active-summary"
                className="text-[13px] leading-relaxed text-[#8B8B92]"
              >
                {chapter.summary}
              </p>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] tabular-nums text-[#6E6E76]">
                {t.manual.pageLabel} {active + 1} / {total}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen zoom lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={chapter.title}
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Close zoom"
            className="fixed top-5 right-5 flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/20 bg-black/70 text-white transition-colors hover:bg-[#FF5B2E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <img
            src={imgSrc}
            alt={chapter.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] max-w-[94vw] rounded-[6px] bg-white object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
