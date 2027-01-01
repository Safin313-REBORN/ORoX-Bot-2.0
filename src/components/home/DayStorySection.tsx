"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Robot3D, type Mood, type RobotLightRig } from "@/components/robot/Robot3DClient";
import { useT } from "@/lib/i18n";

interface StoryChapterConfig {
  mood: Mood;
  yaw: number;
  lightRig: RobotLightRig;
  bgTint: string;
}

const CHAPTER_CONFIGS: StoryChapterConfig[] = [
  {
    mood: "happy",
    yaw: -0.18,
    lightRig: {
      hemi: 0.65,
      key: 2.3,
      keyColor: "#ffe4c4",
      rim: 1.8,
      rimColor: "#ff9b42",
      face: 0.75,
      env: 0.6,
      nightDim: 0,
    },
    bgTint: "rgba(255, 168, 84, 0.08)",
  },
  {
    mood: "focus",
    yaw: 0,
    lightRig: {
      hemi: 0.55,
      key: 2.4,
      keyColor: "#eef6ff",
      rim: 1.9,
      rimColor: "#ff8a1f",
      face: 0.7,
      env: 0.6,
      nightDim: 0,
    },
    bgTint: "rgba(120, 175, 255, 0.07)",
  },
  {
    mood: "love",
    yaw: 0.22,
    lightRig: {
      hemi: 0.55,
      key: 2.2,
      keyColor: "#fff3e6",
      rim: 2.3,
      rimColor: "#ff8a1f",
      face: 0.9,
      env: 0.55,
      nightDim: 0,
    },
    bgTint: "rgba(255, 111, 125, 0.07)",
  },
  {
    mood: "talk",
    yaw: -0.14,
    lightRig: {
      hemi: 0.5,
      key: 2.1,
      keyColor: "#fff1df",
      rim: 2.2,
      rimColor: "#ff8a1f",
      face: 0.85,
      env: 0.55,
      nightDim: 0,
    },
    bgTint: "rgba(249, 132, 10, 0.08)",
  },
  {
    mood: "dizzy",
    yaw: 0.35,
    lightRig: {
      hemi: 0.42,
      key: 1.9,
      keyColor: "#ffd8b8",
      rim: 2.5,
      rimColor: "#ff7714",
      face: 0.9,
      env: 0.5,
      nightDim: 0.2,
    },
    bgTint: "rgba(157, 180, 255, 0.07)",
  },
  {
    mood: "sleepy",
    yaw: 0,
    lightRig: {
      hemi: 0.2,
      key: 0.75,
      keyColor: "#b8c7ff",
      rim: 1.6,
      rimColor: "#f9840a",
      face: 1.15,
      env: 0.25,
      nightDim: 0.75,
    },
    bgTint: "rgba(15, 22, 42, 0.22)",
  },
];

export function DayStorySection() {
  const { t } = useT();
  const sectionRef = React.useRef<HTMLElement>(null);
  const swipeStartX = React.useRef<number | null>(null);
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const chapters = React.useMemo(
    () =>
      CHAPTER_CONFIGS.map((cfg, idx) => ({
        ...cfg,
        ...t.dayStory.chapters[idx],
      })),
    [t]
  );

  React.useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth < 1024) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const idx = Math.min(
        chapters.length - 1,
        Math.floor(progress * chapters.length)
      );
      setActive(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [chapters.length]);

  // Mobile auto-cycle across all 6 chapters unless user selects/swipes manually
  React.useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (window.innerWidth >= 1024) return;
      setActive((i) => (i + 1) % chapters.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused, chapters.length]);

  const selectChapter = (idx: number) => {
    setPaused(true);
    setActive((idx + chapters.length) % chapters.length);
  };

  const chapter = chapters[active] ?? chapters[0];

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative scroll-mt-24 pt-20 pb-14 sm:pt-20 sm:pb-16 lg:py-0 lg:h-[290vh] overflow-x-clip"
    >
      <div
        className="lg:sticky lg:top-0 lg:h-screen flex items-center lg:pt-16 transition-colors duration-700"
        style={{ backgroundColor: chapter.bgTint }}
      >
        <div className="mx-auto max-w-[1160px] w-full px-4 sm:px-[24px] grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-[56px] items-center">
          <div className="relative ps-[18px] sm:ps-[24px] lg:ps-[30px] order-2 lg:order-1">
            <div className="absolute start-0 top-0 bottom-0 w-[1px] bg-[rgba(255,255,255,0.09)]" />
            <div
              className="absolute start-0 top-0 w-[1px] bg-[#F9840A] transition-all duration-500"
              style={{
                height: `${((active + 1) / chapters.length) * 100}%`,
              }}
            />

            <p className="mono mb-3 text-[#F9840A]">{t.dayStory.eyebrow}</p>

            {/* Mobile / tablet chapter pills + Prev/Next controls */}
            <div className="mb-4 flex flex-col gap-2.5 lg:hidden">
              <div className="flex flex-wrap gap-1.5">
                {chapters.map((c, i) => (
                  <button
                    key={`${i}-${c.time}`}
                    type="button"
                    onClick={() => selectChapter(i)}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                      active === i
                        ? "bg-[#F9840A] text-[#0A0A0B] font-semibold"
                        : "border border-[rgba(255,255,255,0.12)] text-[#8B8B92]"
                    }`}
                  >
                    {c.time}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous chapter"
                  onClick={() => selectChapter(active - 1)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(255,255,255,0.14)] text-[#F3F3F0] hover:border-[#F9840A]/60 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono text-[10px] tabular-nums text-[#8B8B92]">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(chapters.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label="Next chapter"
                  onClick={() => selectChapter(active + 1)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(255,255,255,0.14)] text-[#F3F3F0] hover:border-[#F9840A]/60 cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {chapters.map((c, i) => (
              <div
                key={`${i}-${c.time}`}
                onClick={() => selectChapter(i)}
                className={`py-[8px] lg:py-[11px] transition-all duration-500 cursor-pointer ${
                  active === i
                    ? "opacity-100 translate-x-0"
                    : "hidden lg:block opacity-30 hover:opacity-60 -translate-x-2"
                }`}
              >
                <span className="mono text-[#F9840A]">{c.time}</span>
                <h3 className="text-[24px] sm:text-[28px] lg:text-[clamp(26px,3.4vw,42px)] font-medium tracking-[-0.04em] leading-tight my-[4px]">
                  {c.title}
                </h3>
                {active === i && (
                  <p className="text-sm text-[#8B8B92] max-w-[400px]">
                    {c.desc}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div
            onPointerDown={(e) => {
              swipeStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (swipeStartX.current === null) return;
              const dx = e.clientX - swipeStartX.current;
              swipeStartX.current = null;
              if (Math.abs(dx) > 45 && window.innerWidth < 1024) {
                selectChapter(active + (dx < 0 ? 1 : -1));
              }
            }}
            className="relative grid justify-items-center order-1 lg:order-2 touch-pan-y"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[240px] sm:h-[320px] sm:w-[360px] rounded-full bg-[#F9840A]/10 blur-[90px]"
            />
            <div className="relative w-full max-w-[250px] sm:max-w-[360px] lg:max-w-[540px]">
              <Robot3D
                mood={chapter.mood}
                yaw={chapter.yaw}
                lightRig={chapter.lightRig}
                interactive
                className="w-full"
              />
            </div>
            <div className="mt-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#121214]/80 px-4 py-1.5 font-mono text-[11px] text-[#8B8B92]">
              {chapter.time} · {chapter.title}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
