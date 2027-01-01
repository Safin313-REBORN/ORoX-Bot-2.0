"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
    <section id="manual" className="mt-16 scroll-mt-28">
      {/* Header + Download actions */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="mint" className="mb-3">
            {t.manual.badge}
          </Badge>
          <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
            {t.manual.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-orox-muted sm:text-base">
            {t.manual.subtitle}
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[#F9840A]">
            {t.manual.metaInfo}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={MANUAL_PDF_URL}
            download="ORoX-Bot-User-Manual-V1.0.pdf"
            data-testid="manual-download-btn"
            className="inline-flex h-[42px] items-center gap-2 rounded-full bg-[#FF5B2E] px-5 text-sm font-medium text-white shadow-[0_8px_24px_rgba(255,91,46,0.28)] transition-colors hover:bg-[#ff7448]"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>{t.manual.downloadPdf}</span>
          </a>
          <a
            href={MANUAL_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="manual-open-pdf"
            className="inline-flex h-[42px] items-center gap-2 rounded-full border border-orox-border bg-orox-card px-4 text-sm font-medium text-orox-text transition-colors hover:border-[#F9840A]/50 hover:text-[#F9840A]"
          >
            <ExternalLink className="h-4 w-4 shrink-0" />
            <span>{t.manual.openPdf}</span>
          </a>
        </div>
      </div>

      {/* Mobile horizontal scrollable chapter pills */}
      <div className="mt-7 flex gap-2 overflow-x-auto pb-2 lg:hidden">
        {t.manual.chapters.map((ch, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={`mob-${idx}`}
              type="button"
              onClick={() => setActive(idx)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "border-[#F9840A] bg-[#F9840A]/15 text-[#F9840A]"
                  : "border-orox-border bg-orox-card text-orox-muted hover:text-orox-text"
              }`}
            >
              {String(idx + 1).padStart(2, "0")} · {ch.title}
            </button>
          );
        })}
      </div>

      {/* Interactive Reader Grid */}
      <div className="mt-4 lg:mt-8 grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
        {/* Desktop Chapter Sidebar */}
        <div
          data-testid="manual-chapters"
          className="hidden lg:grid gap-2"
        >
          {t.manual.chapters.map((ch, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={`desk-${idx}`}
                type="button"
                data-manual-page={idx}
                aria-pressed={isActive}
                onClick={() => setActive(idx)}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-start transition-all cursor-pointer ${
                  isActive
                    ? "border-[#F9840A] bg-[#F9840A]/12 text-orox-text shadow-[0_0_20px_rgba(249,132,10,0.14)]"
                    : "border-orox-border bg-orox-card text-orox-muted hover:border-white/25 hover:text-orox-text"
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-semibold shrink-0 ${
                    isActive ? "text-[#F9840A]" : "text-orox-muted"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium leading-snug">
                  {ch.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Page Viewer Card */}
        <div className="rounded-[24px] border border-orox-border bg-orox-card p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F9840A]">
                {t.manual.pageLabel} {active + 1} / {total}
              </p>
              <h3 className="mt-0.5 text-lg font-semibold text-orox-text">
                {chapter.title}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="manual-prev"
                onClick={goPrev}
                disabled={active === 0}
                aria-label={t.manual.prev}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-orox-border px-3 text-xs font-medium text-orox-text transition-colors hover:border-[#F9840A]/50 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{t.manual.prev}</span>
              </button>
              <button
                type="button"
                data-testid="manual-next"
                onClick={goNext}
                disabled={active === total - 1}
                aria-label={t.manual.next}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-orox-border px-3 text-xs font-medium text-orox-text transition-colors hover:border-[#F9840A]/50 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <span className="hidden sm:inline">{t.manual.next}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* White page stage for crisp printed-manual readability */}
          <div className="flex min-h-[340px] sm:min-h-[460px] items-center justify-center overflow-hidden rounded-2xl bg-white p-2 sm:p-4">
            <img
              src={imgSrc}
              alt={chapter.title}
              data-testid="manual-active-image"
              onClick={() => setZoomed(true)}
              className="max-h-[600px] w-auto rounded-xl object-contain cursor-zoom-in transition-transform duration-300 hover:scale-[1.01]"
            />
          </div>

          {/* Chapter summary & quick download */}
          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-orox-border bg-black/15 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p
              data-testid="manual-active-summary"
              className="text-xs sm:text-sm leading-relaxed text-orox-muted"
            >
              {chapter.summary}
            </p>
            <a
              href={MANUAL_PDF_URL}
              download="ORoX-Bot-User-Manual-V1.0.pdf"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#F9840A] hover:underline"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
          </div>

          {/* 10-page thumbnail strip */}
          <div className="mt-4 grid grid-cols-5 sm:grid-cols-10 gap-2">
            {MANUAL_PAGES.map((thumb, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={thumb}
                  type="button"
                  aria-label={`${t.manual.pageLabel} ${idx + 1}: ${t.manual.chapters[idx].title}`}
                  onClick={() => setActive(idx)}
                  className={`overflow-hidden rounded-lg border-2 bg-white p-0.5 transition-all cursor-pointer ${
                    isActive
                      ? "border-[#FF5B2E] scale-[1.04]"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={thumb}
                    alt=""
                    className="aspect-[3/4] w-full rounded object-cover"
                  />
                </button>
              );
            })}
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Close zoom"
            className="fixed top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-[#FF5B2E] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={imgSrc}
            alt={chapter.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] max-w-[94vw] rounded-2xl bg-white p-2 object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
