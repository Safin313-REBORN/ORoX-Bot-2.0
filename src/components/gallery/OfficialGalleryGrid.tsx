"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

type GalleryCategory = "all" | "hardware" | "expressions" | "interactions";

interface OfficialPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "all">;
}

const OFFICIAL_PHOTOS: OfficialPhoto[] = [
  {
    id: "desk-companions",
    src: "/images/about-orox-desk.jpg",
    title: "Desk Companions",
    caption:
      "Two ORoX v1 units side by side on a warm timber desk — calm, expressive, and always awake.",
    category: "hardware",
  },
  {
    id: "living-expressions",
    src: "/images/showcase/expressions.jpg",
    title: "Living Expressions",
    caption:
      "Seven signature moods glowing on the 1.3″ RGB display, from sleepy blinks to starry-eyed excitement.",
    category: "expressions",
  },
  {
    id: "tactile-touch",
    src: "/images/showcase/touch.jpg",
    title: "Tactile Touch",
    caption:
      "A gentle pat on the capacitive crown wakes an instant warm smile and soft haptic purr.",
    category: "interactions",
  },
  {
    id: "changeable-bodies",
    src: "/images/showcase/changeable-body.jpg",
    title: "Changeable Bodies",
    caption:
      "Snap-on modular outfits and theme shells that match your desk and sync with the ORoX app.",
    category: "hardware",
  },
  {
    id: "qr-pairing",
    src: "/images/showcase/qr-pairing.jpg",
    title: "Instant QR Pairing",
    caption:
      "Scan once from the companion app to sync live weather, moods, and voice messages.",
    category: "interactions",
  },
  {
    id: "fast-charge",
    src: "/images/showcase/fast-charge.jpg",
    title: "USB-C Fast Charge",
    caption:
      "60-minute USB-C fast charging for continuous desk presence or unplugged portability.",
    category: "hardware",
  },
];

const FILTERS: Array<{ id: GalleryCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "hardware", label: "Hardware" },
  { id: "expressions", label: "Expressions" },
  { id: "interactions", label: "Interactions" },
];

export function OfficialGalleryGrid() {
  const [category, setCategory] = React.useState<GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const visiblePhotos = React.useMemo(
    () =>
      category === "all"
        ? OFFICIAL_PHOTOS
        : OFFICIAL_PHOTOS.filter((p) => p.category === category),
    [category]
  );

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((i) =>
          i === null ? 0 : (i + 1) % visiblePhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) =>
          i === null
            ? 0
            : (i - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const activePhoto =
    activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  return (
    <section aria-label="Official ORoX gallery" className="mt-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter gallery"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((f) => {
            const active = category === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                data-gallery-filter={f.id}
                onClick={() => {
                  setCategory(f.id);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#FF5B2E] text-white"
                    : "border border-orox-border bg-orox-card text-orox-muted hover:border-white/25 hover:text-orox-text"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.1em] tabular-nums text-orox-muted">
          {String(visiblePhotos.length).padStart(2, "0")} Photos
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, idx) => {
          const isFeatured = category === "all" && idx === 0;
          return (
            <button
              key={photo.id}
              type="button"
              data-gallery-card={photo.id}
              onClick={() => setActiveIndex(idx)}
              className={`group flex flex-col overflow-hidden rounded-[20px] border border-orox-border bg-orox-card text-left transition-colors hover:border-[#FF5B2E]/50 cursor-pointer ${
                isFeatured ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A0B]">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  priority={idx < 2}
                  sizes={
                    isFeatured
                      ? "(max-width: 768px) 100vw, 720px"
                      : "(max-width: 768px) 100vw, 360px"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-heading text-base font-semibold text-orox-text">
                    {photo.title}
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F9840A]">
                    {photo.category}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-orox-muted sm:text-[13px]">
                  {photo.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery preview"
            className="fixed right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:bg-[#FF5B2E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[1040px] flex-col gap-3"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#0A0A0B] shadow-2xl">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 rounded-[14px] border border-white/10 bg-[#121216] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-[#A1A1AA]">{activePhoto.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="mr-1 font-mono text-[11px] tabular-nums text-[#8B8B92]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(visiblePhotos.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visiblePhotos.length) %
                        visiblePhotos.length
                    )
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#FF5B2E] hover:bg-[#FF5B2E]/20 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visiblePhotos.length)
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#FF5B2E] hover:bg-[#FF5B2E]/20 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
