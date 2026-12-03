"use client";

import * as React from "react";
import { Robot, type RobotMood, type RobotView } from "@/components/robot/Robot";
import { OROX_PRODUCT } from "@/config/orox-product";
import { chirp } from "@/lib/sound";

const SLIDE_THUMBS = [
  { num: "01", label: "Front" },
  { num: "02", label: "Screen" },
  { num: "03", label: "Time & weather" },
  { num: "04", label: "App" },
];

const SLIDE_CAPTIONS = [
  "Tap · hold · move your cursor",
  "Dozens of faces on a 1.3″ RGB display",
  "Time and weather at a glance",
  "Control everything from the ORoX app",
];

const MOOD_CONTROLS: Array<{ id: RobotMood; label: string }> = [
  { id: "idle", label: "Idle" },
  { id: "happy", label: "Happy" },
  { id: "love", label: "Purr" },
  { id: "sleepy", label: "Sleepy" },
  { id: "dizzy", label: "Dizzy" },
];

export interface GalleryProps {
  activeSlide: number;
  onSlideChange: (slide: number) => void;
  colorIndex: number;
  heroMood: RobotMood;
  onHeroMoodChange: (mood: RobotMood) => void;
  soundEnabled: boolean;
}

export function Gallery({
  activeSlide,
  onSlideChange,
  colorIndex,
  heroMood,
  onHeroMoodChange,
  soundEnabled,
}: GalleryProps) {
  const [screenMood, setScreenMood] = React.useState<RobotMood>("happy");
  const [clockView, setClockView] = React.useState<RobotView>("clock");
  const swipeStartX = React.useRef(0);

  // Slide 02: cycle faces every 1.4s
  React.useEffect(() => {
    if (activeSlide !== 1) return;
    const moods: RobotMood[] = ["happy", "love", "dizzy", "sleepy", "wink"];
    let i = 0;
    setScreenMood("happy");
    const t = setInterval(() => {
      i = (i + 1) % moods.length;
      setScreenMood(moods[i]);
    }, 1400);
    return () => clearInterval(t);
  }, [activeSlide]);

  // Slide 03: alternate clock/weather every 2.2s
  React.useEffect(() => {
    if (activeSlide !== 2) return;
    let n = 0;
    setClockView("clock");
    const t = setInterval(() => {
      n += 1;
      setClockView(n % 2 === 0 ? "clock" : "weather");
    }, 2200);
    return () => clearInterval(t);
  }, [activeSlide]);

  const activeColor = OROX_PRODUCT.colors[colorIndex] ?? OROX_PRODUCT.colors[0];

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const dx = e.clientX - swipeStartX.current;
    if (
      activeSlide !== 0 &&
      Math.abs(dx) < 8 &&
      !target.closest(".shop-moods")
    ) {
      onSlideChange((activeSlide + 1) % 4);
    } else if (Math.abs(dx) > 70 && !target.closest(".shop-robot-wrap")) {
      onSlideChange((activeSlide + (dx < 0 ? 1 : 3)) % 4);
    }
  };

  return (
    <div className="lg:sticky lg:top-[96px]">
      <div
        id="shop-stage"
        data-cur={activeSlide === 0 ? "Poke" : "Next"}
        onPointerDown={handleStagePointerDown}
        onPointerUp={handleStagePointerUp}
        className="relative aspect-[1/0.92] rounded-[36px] border border-[rgba(255,255,255,0.09)] overflow-hidden grid place-items-center select-none touch-pan-y"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 38%, rgba(255,255,255,0.07), transparent 70%), #121214",
        }}
      >
        {/* Pre-order badge */}
        <span className="mono absolute left-[22px] top-[20px] z-[4] px-[12px] py-[6px] rounded-full border border-[rgba(255,255,255,0.09)] bg-[#0a0a0b99] backdrop-blur-[8px] flex items-center">
          <i
            aria-hidden="true"
            className="inline-block w-[7px] h-[7px] rounded-full bg-[#FF5B2E] mr-[8px]"
            style={{ animation: "ledBlink 2s infinite" }}
          />
          {OROX_PRODUCT.shipDateLabel}
        </span>

        {/* Slide 01: Front interactive Robot */}
        <div
          className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
            activeSlide === 0
              ? "opacity-100 pointer-events-auto scale-100"
              : "opacity-0 pointer-events-none scale-[0.96]"
          }`}
        >
          <div className="shop-robot-wrap">
            <Robot
              mood={heroMood}
              size="md"
              interactive
              soundEnabled={soundEnabled}
              colorPalette={activeColor.palette}
              onMoodChange={onHeroMoodChange}
              className="!w-[min(290px,62vw)]"
            />
          </div>

          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="shop-moods absolute bottom-[44px] left-1/2 -translate-x-1/2 z-[4] flex gap-[4px] p-[5px] rounded-[16px] border border-[rgba(255,255,255,0.09)] bg-[#0a0a0bb3] backdrop-blur-[10px]"
          >
            {MOOD_CONTROLS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onHeroMoodChange(m.id);
                  chirp(400 + Math.random() * 400, 0.12, "sine", soundEnabled);
                }}
                className={`px-[11px] py-[6px] rounded-[11px] text-[12px] transition-colors cursor-pointer ${
                  heroMood === m.id
                    ? "bg-[#F3F3F0] text-[#0A0A0B]"
                    : "text-[#8B8B92] hover:text-[#F3F3F0]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Slide 02: Screen close-up */}
        <div
          className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
            activeSlide === 1
              ? "opacity-100 pointer-events-auto scale-100"
              : "opacity-0 pointer-events-none scale-[0.96]"
          }`}
        >
          <Robot
            mood={screenMood}
            showBody={false}
            size="md"
            className="!w-[min(320px,68%)]"
          />
        </div>

        {/* Slide 03: Time & weather */}
        <div
          className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
            activeSlide === 2
              ? "opacity-100 pointer-events-auto scale-100"
              : "opacity-0 pointer-events-none scale-[0.96]"
          }`}
        >
          <Robot
            view={clockView}
            showBody={false}
            size="md"
            className="!w-[min(320px,68%)]"
          />
        </div>

        {/* Slide 04: App mockup */}
        <div
          className={`absolute inset-0 grid place-items-center transition-all duration-500 ${
            activeSlide === 3
              ? "opacity-100 pointer-events-auto scale-100"
              : "opacity-0 pointer-events-none scale-[0.96]"
          }`}
        >
          <div className="w-[210px] border-[6px] border-[#2a2a2e] rounded-[34px] py-[22px] px-[14px] bg-[#0c0c0e] grid gap-[9px] text-[13px]">
            <div className="bg-[#1b1b1e] rounded-[12px] py-[11px] px-[13px] flex justify-between items-center">
              <span>Mood</span>
              <b>Happy</b>
            </div>
            <div className="bg-[#1b1b1e] rounded-[12px] py-[11px] px-[13px] flex justify-between items-center">
              <span>Say something</span>
              <u className="w-[32px] h-[17px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[13px] after:h-[13px] after:rounded-full after:bg-white" />
            </div>
            <div className="bg-[#1b1b1e] rounded-[12px] py-[11px] px-[13px] flex justify-between items-center">
              <span>Focus timer</span>
              <b>25:00</b>
            </div>
            <div className="bg-[#1b1b1e] rounded-[12px] py-[11px] px-[13px] flex justify-between items-center">
              <span>Weather sync</span>
              <u className="w-[32px] h-[17px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[13px] after:h-[13px] after:rounded-full after:bg-white" />
            </div>
          </div>
        </div>

        <span className="mono absolute bottom-[18px] left-0 right-0 text-center z-[4] pointer-events-none">
          {SLIDE_CAPTIONS[activeSlide]}
        </span>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-[10px] mt-[12px]">
        {SLIDE_THUMBS.map((t, i) => (
          <button
            key={t.num}
            type="button"
            onClick={() => {
              onSlideChange(i);
              chirp(500 + i * 90, 0.12, "sine", soundEnabled);
            }}
            className={`aspect-[1.25] rounded-[18px] border bg-[#121214] grid place-items-center text-[13px] text-center p-[6px] transition-all hover:-translate-y-[3px] hover:bg-[#18181b] cursor-pointer ${
              activeSlide === i
                ? "border-[#F3F3F0] text-[#F3F3F0]"
                : "border-[rgba(255,255,255,0.09)] text-[#8B8B92]"
            }`}
          >
            <div>
              <span className="block text-[20px] font-medium tracking-[-0.03em] text-[#F3F3F0]">
                {t.num}
              </span>
              {t.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
