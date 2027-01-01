"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { buzz, chirp, type RobotMood } from "@/lib/sound";
import type { RobotView } from "@/store/robotStore";

export type { RobotMood, RobotView };

export interface RobotProps {
  mood?: RobotMood;
  view?: RobotView;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  showHead?: boolean;
  showBody?: boolean;
  showTorso?: boolean;
  soundEnabled?: boolean;
  dataCursor?: string;
  colorPalette?: [string, string, string, string];
  onMoodChange?: (mood: RobotMood) => void;
  className?: string;
  id?: string;
  bodyRef?: React.RefObject<HTMLDivElement>;
}

const SIZE_MAP = {
  sm: "w-[230px] max-w-full",
  md: "w-[min(300px,70vw)]",
  lg: "w-[min(380px,80vw)]",
};

export function Robot({
  mood = "idle",
  view = "face",
  size = "lg",
  interactive = false,
  showHead = true,
  showBody = true,
  showTorso = false,
  soundEnabled = true,
  dataCursor,
  colorPalette,
  onMoodChange,
  className,
  id,
  bodyRef,
}: RobotProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const internalBodyRef = React.useRef<HTMLDivElement>(null);
  const activeBodyRef = bodyRef ?? internalBodyRef;

  const [now, setNow] = React.useState<Date | null>(null);
  const [animClass, setAnimClass] = React.useState<string>("");
  const [isGrabbing, setIsGrabbing] = React.useState(false);
  const [isPurring, setIsPurring] = React.useState(false);

  // Update clock every second when clock view is shown (client-only to avoid hydration mismatch)
  React.useEffect(() => {
    setNow(new Date());
    if (view !== "clock") return;
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, [view]);

  // Spawn ripple or floating heart FX
  const spawnFx = React.useCallback(
    (cls: "orox-rip" | "orox-ht", text?: string) => {
      const root = rootRef.current;
      if (!root) return;
      const el = document.createElement("i");
      el.className = cls;
      if (text) el.textContent = text;
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 160}px`);
      el.style.fontStyle = "normal";
      root.appendChild(el);
      setTimeout(() => el.remove(), 1400);
    },
    []
  );

  // Pointer gestures (tap, hold 650ms, drag, 5-flip shake)
  const gestureRef = React.useRef<{
    down: boolean;
    held: boolean;
    moved: number;
    sx: number;
    sy: number;
    lastX: number;
    holdTimer?: ReturnType<typeof setTimeout>;
    heartTimer?: ReturnType<typeof setInterval>;
    flipTimer?: ReturnType<typeof setTimeout>;
    dir: number;
    flips: number;
    tempMoodTimer?: ReturnType<typeof setTimeout>;
  }>({
    down: false,
    held: false,
    moved: 0,
    sx: 0,
    sy: 0,
    lastX: 0,
    dir: 0,
    flips: 0,
  });

  const setTempMood = React.useCallback(
    (next: RobotMood, ms?: number) => {
      const g = gestureRef.current;
      if (g.tempMoodTimer) clearTimeout(g.tempMoodTimer);
      onMoodChange?.(next);
      if (ms) {
        g.tempMoodTimer = setTimeout(() => {
          onMoodChange?.("idle");
        }, ms);
      }
    },
    [onMoodChange]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const g = gestureRef.current;
    g.down = true;
    g.held = false;
    g.moved = 0;
    g.sx = e.clientX;
    g.sy = e.clientY;
    g.lastX = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsGrabbing(true);

    g.holdTimer = setTimeout(() => {
      g.held = true;
      setTempMood("love");
      setIsPurring(true);
      const rl = document.getElementById("rl");
      if (rl) rl.textContent = "Purr";
      chirp(300, 0.35, "triangle", soundEnabled);
      buzz([30, 30, 30, 30, 30, 30]);
      spawnFx("orox-ht", "♥");
      g.heartTimer = setInterval(() => spawnFx("orox-ht", "♥"), 380);
    }, 650);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const g = gestureRef.current;
    if (!g.down) return;
    const dx = e.clientX - g.sx;
    const dy = e.clientY - g.sy;
    g.moved = Math.max(g.moved, Math.hypot(dx, dy));

    if (g.moved > 10) {
      if (g.holdTimer) clearTimeout(g.holdTimer);
      if (!g.held) {
        const rl = document.getElementById("rl");
        if (rl) rl.textContent = "Shake";
      }
    }

    if (activeBodyRef.current) {
      activeBodyRef.current.style.transform = `translate(${dx * 0.3}px, ${
        dy * 0.3
      }px) rotate(${dx * 0.04}deg)`;
    }

    const deltaX = e.clientX - g.lastX;
    g.lastX = e.clientX;
    const s = Math.sign(deltaX);
    if (Math.abs(deltaX) > 5 && s !== g.dir) {
      g.dir = s;
      g.flips += 1;
      if (g.flipTimer) clearTimeout(g.flipTimer);
      g.flipTimer = setTimeout(() => {
        g.flips = 0;
      }, 700);
      if (g.flips >= 5) {
        g.flips = 0;
        setTempMood("dizzy", 2400);
        chirp(200, 0.4, "sawtooth", soundEnabled);
        buzz(250);
      }
    }
  };

  const handlePointerUp = () => {
    if (!interactive) return;
    const g = gestureRef.current;
    if (!g.down) return;
    g.down = false;
    if (g.holdTimer) clearTimeout(g.holdTimer);
    if (g.heartTimer) clearInterval(g.heartTimer);
    if (activeBodyRef.current) activeBodyRef.current.style.transform = "";
    setIsGrabbing(false);
    setIsPurring(false);

    const rl = document.getElementById("rl");
    if (rl && dataCursor) rl.textContent = dataCursor;

    if (mood === "dizzy") return;
    if (g.held) {
      setTempMood("happy", 1200);
    } else if (g.moved < 10) {
      setTempMood("happy", 1100);
      setAnimClass("");
      requestAnimationFrame(() => setAnimClass("bump"));
      setTimeout(() => setAnimClass(""), 460);
      spawnFx("orox-rip");
      chirp(700, 0.12, "sine", soundEnabled);
      buzz(20);
    }
  };

  const screenNode = (
    <div
      className={cn("orox-screen", !showBody && "orox-screen-standalone")}
      data-mood={mood}
      data-view={view}
    >
      {view === "face" && (
        <div className="absolute inset-0">
          <div className="orox-eyes h-full">
            <i className="orox-eye" />
            <i className="orox-eye" />
          </div>
          <div className="orox-mouth" />
          <b className="orox-zz">z z</b>
        </div>
      )}

      {view === "clock" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#F6EFD9]">
          <div className="text-[clamp(22px,26cqw,52px)] font-medium tracking-[-0.05em] leading-none">
            {now
              ? now.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })
              : "08:30"}
          </div>
          <div className="text-[clamp(10px,7.5cqw,16px)] opacity-55 mt-[3px]">
            {now
              ? now.toLocaleDateString([], {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })
              : "Desk Mode"}
          </div>
        </div>
      )}

      {view === "weather" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#F6EFD9]">
          <svg
            viewBox="0 0 60 60"
            className="w-[28%] mb-[2px]"
            aria-hidden="true"
          >
            <circle cx="30" cy="30" r="11" fill="#FFD23F" />
            <g stroke="#FFD23F" strokeWidth="4" strokeLinecap="round">
              <path d="M30 6v7M30 47v7M6 30h7M47 30h7M13 13l5 5M42 42l5 5M47 13l-5 5M18 42l-5 5" />
            </g>
          </svg>
          <div className="text-[clamp(22px,26cqw,52px)] font-medium tracking-[-0.05em] leading-none">
            28°
          </div>
          <div className="text-[clamp(10px,7.5cqw,16px)] opacity-55 mt-[3px]">Sunny</div>
        </div>
      )}
    </div>
  );

  if (!showBody) {
    return (
      <div className={cn(SIZE_MAP[size], className)} id={id}>
        {screenNode}
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      id={id}
      data-cur={dataCursor}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={cn(
        "relative z-10 select-none touch-none",
        interactive && "cursor-grab",
        isGrabbing && "grab cursor-grabbing",
        isPurring && "purr",
        animClass,
        SIZE_MAP[size],
        className
      )}
    >
      {/* Floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[18%] right-[18%] -bottom-[18px] h-[24px] blur-[8px]"
        style={{ background: "radial-gradient(#000, transparent 70%)" }}
      />
      <div className="tilt">
        <div
          ref={activeBodyRef}
          className="orox-figure"
          style={
            colorPalette
              ? ({
                  "--c1": colorPalette[0],
                  "--c2": colorPalette[1],
                  "--c3": colorPalette[2],
                  "--ear": colorPalette[3],
                } as React.CSSProperties)
              : undefined
          }
        >
          {showHead && (
            <div className="orox-body">
              {screenNode}
            </div>
          )}
          {showTorso && (
            <div
              className={cn("orox-torso", !showHead && "!w-[58%] !mt-0")}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 140 112"
                className="block w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)]"
              >
                <defs>
                  <radialGradient id="oroxTorsoGrad" cx="38%" cy="22%" r="78%">
                    <stop offset="0%" stopColor="var(--c1, #3f4043)" />
                    <stop offset="52%" stopColor="var(--c2, #2b2c2e)" />
                    <stop offset="100%" stopColor="var(--c3, #1b1c1e)" />
                  </radialGradient>
                </defs>
                <path
                  d="M20,4 C20,0 120,0 120,4 L124,62 C125,94 114,108 94,108 C82,108 77,95 70,95 C63,95 58,108 46,108 C26,108 15,94 16,62 Z"
                  fill="url(#oroxTorsoGrad)"
                />
              </svg>
              <span className="orox-arm orox-arm-l" />
              <span className="orox-arm orox-arm-r" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
