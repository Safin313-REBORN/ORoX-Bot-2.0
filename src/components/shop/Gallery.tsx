"use client";

import * as React from "react";
import { Robot3D, type Mood } from "@/components/robot/Robot3DClient";
import type { RobotMood } from "@/components/robot/Robot";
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
  const [yaw, setYaw] = React.useState(0);
  const [screenMood, setScreenMood] = React.useState<Mood>("happy");
  const swipeStartX = React.useRef(0);

  // Slide 02: cycle faces every 1.4s
  React.useEffect(() => {
    if (activeSlide !== 1) return;
    const moods: Mood[] = ["happy", "love", "dizzy", "sleepy", "wink"];
    let i = 0;
    setScreenMood("happy");
    const t = setInterval(() => {
      i = (i + 1) % moods.length;
      setScreenMood(moods[i]);
    }, 1400);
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
        className="relative min-h-[380px] sm:min-h-0 sm:aspect-[1/0.92] rounded-[24px] sm:rounded-[36px] border border-[rgba(255,255,255,0.09)] overflow-hidden grid place-items-center select-none touch-pan-y"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 38%, rgba(255,255,255,0.07), transparent 70%), #121214",
        }}
      >
        {/* Pre-order badge */}
        <span className="mono absolute left-3.5 top-3.5 sm:left-[22px] sm:top-[20px] z-[4] px-2.5 sm:px-[12px] py-[5px] sm:py-[6px] text-[10px] sm:text-[12px] rounded-full border border-[rgba(255,255,255,0.09)] bg-[#0a0a0b99] backdrop-blur-[8px] flex items-center">
          <i
            aria-hidden="true"
            className="inline-block w-[7px] h-[7px] rounded-full bg-[#FF5B2E] mr-[8px]"
            style={{ animation: "ledBlink 2s infinite" }}
          />
          {OROX_PRODUCT.shipDateLabel}
        </span>

        {/* Slide 01: Front interactive 3D Robot + Turntable */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center pt-10 pb-10 sm:py-0 transition-all duration-500 ${
            activeSlide === 0
              ? "opacity-100 pointer-events-auto scale-100"
              : "opacity-0 pointer-events-none scale-[0.96]"
          }`}
        >
          <div className="shop-robot-wrap w-full max-w-[230px] sm:max-w-[330px]">
            <Robot3D
              mood={heroMood as Mood}
              yaw={yaw}
              showHead={activeColor.showHead}
              showTorso={activeColor.showBody}
              interactive
              onMood={(m) => onHeroMoodChange(m as RobotMood)}
              className="w-full"
            />
          </div>

          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="shop-moods mt-2 sm:mt-0 sm:absolute sm:bottom-[44px] sm:left-1/2 sm:-translate-x-1/2 z-[4] flex flex-wrap items-center justify-center gap-2 max-w-[94%]"
          >
            <div className="flex flex-wrap justify-center gap-[4px] p-[5px] rounded-[16px] border border-[rgba(255,255,255,0.09)] bg-[#0a0a0bb3] backdrop-blur-[10px]">
              {MOOD_CONTROLS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onHeroMoodChange(m.id);
                    chirp(400 + Math.random() * 400, 0.12, "sine", soundEnabled);
                  }}
                  className={`px-[10px] py-[5px] rounded-[11px] text-[12px] transition-colors cursor-pointer ${
                    heroMood === m.id
                      ? "bg-[#F3F3F0] text-[#0A0A0B]"
                      : "text-[#8B8B92] hover:text-[#F3F3F0]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 rounded-[14px] border border-[rgba(255,255,255,0.09)] bg-[#0a0a0bb3] px-3 py-1.5 text-[11px] font-mono text-[#8B8B92] backdrop-blur-[10px]">
              <span>360°</span>
              <input
                type="range"
                min={0}
                max={6.283}
                step={0.02}
                value={yaw}
                aria-label="Rotate 3D robot"
                onChange={(e) => setYaw(Number(e.target.value))}
                className="w-20 accent-[#F9840A] cursor-pointer"
              />
            </label>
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
          <Robot3D
            mood={screenMood}
            showHead={activeColor.showHead}
            showTorso={activeColor.showBody}
            interactive={false}
            className="w-full max-w-[320px]"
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
          <Robot3D
            mood="focus"
            showHead={activeColor.showHead}
            showTorso={activeColor.showBody}
            interactive={false}
            className="w-full max-w-[320px]"
          />
        </div>

        {/* Slide 04: App mockup + Product */}
        <div
          className={`absolute inset-0 flex items-center justify-center gap-2.5 sm:gap-6 px-3 sm:px-5 transition-all duration-500 ${
            activeSlide === 3
              ? "opacity-100 pointer-events-auto scale-100"
              : "opacity-0 pointer-events-none scale-[0.96]"
          }`}
        >
          <Robot3D
            mood="happy"
            showHead={activeColor.showHead}
            showTorso={activeColor.showBody}
            interactive={false}
            className="w-full max-w-[130px] sm:max-w-[210px] shrink-0"
          />
          <div className="w-[155px] sm:w-[190px] shrink-0 border-[5px] border-[#2a2a2e] rounded-[28px] py-3 px-2.5 sm:py-[16px] sm:px-[12px] bg-[#0c0c0e] grid gap-[6px] sm:gap-[8px] text-[11px] sm:text-[12px]">
            <div className="bg-[#1b1b1e] rounded-[10px] py-[9px] px-[11px] flex justify-between items-center">
              <span>Mood</span>
              <b>Happy</b>
            </div>
            <div className="bg-[#1b1b1e] rounded-[10px] py-[9px] px-[11px] flex justify-between items-center">
              <span>Say something</span>
              <u className="w-[28px] h-[15px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[11px] after:h-[11px] after:rounded-full after:bg-white" />
            </div>
            <div className="bg-[#1b1b1e] rounded-[10px] py-[9px] px-[11px] flex justify-between items-center">
              <span>Focus timer</span>
              <b>25:00</b>
            </div>
            <div className="bg-[#1b1b1e] rounded-[10px] py-[9px] px-[11px] flex justify-between items-center">
              <span>Weather sync</span>
              <u className="w-[28px] h-[15px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[11px] after:h-[11px] after:rounded-full after:bg-white" />
            </div>
          </div>
        </div>

        <span className="mono absolute bottom-[18px] left-0 right-0 text-center z-[4] pointer-events-none">
          {SLIDE_CAPTIONS[activeSlide]}
        </span>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-[10px] mt-[10px] sm:mt-[12px]">
        {SLIDE_THUMBS.map((t, i) => (
          <button
            key={t.num}
            type="button"
            onClick={() => {
              onSlideChange(i);
              chirp(500 + i * 90, 0.12, "sine", soundEnabled);
            }}
            className={`aspect-auto py-2.5 px-1 sm:aspect-[1.25] sm:p-[6px] rounded-[14px] sm:rounded-[18px] border bg-[#121214] grid place-items-center text-[11px] sm:text-[13px] text-center transition-all hover:-translate-y-[3px] hover:bg-[#18181b] cursor-pointer ${
              activeSlide === i
                ? "border-[#F3F3F0] text-[#F3F3F0]"
                : "border-[rgba(255,255,255,0.09)] text-[#8B8B92]"
            }`}
          >
            <div>
              <span className="block text-[16px] sm:text-[20px] font-medium tracking-[-0.03em] text-[#F3F3F0]">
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
