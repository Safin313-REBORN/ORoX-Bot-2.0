"use client";

import * as React from "react";
import { motion, type MotionStyle } from "framer-motion";
import { cn } from "@/lib/utils";
import { playMoodChirp, type RobotMood } from "@/lib/sound";

export type { RobotMood };

export interface RobotFaceProps {
  mood?: RobotMood;
  size?: "sm" | "md" | "lg";
  glowColor?: string;
  interactive?: boolean;
  soundEnabled?: boolean;
  showBody?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

const SIZE_MAP = {
  sm: "w-28",
  md: "w-56",
  lg: "w-[min(320px,78vw)]",
};

const MOOD_ACCENT: Record<RobotMood, string> = {
  idle: "#26E0C7",
  happy: "#26E0C7",
  love: "#FF6BD6",
  sleepy: "#6C7BFF",
  dizzy: "#6C7BFF",
  grumpy: "#FF5A5A",
};

export function RobotFace({
  mood = "idle",
  size = "lg",
  glowColor,
  interactive = true,
  soundEnabled = false,
  showBody = true,
  onClick,
  className,
  ariaLabel,
}: RobotFaceProps) {
  const [isBlinking, setIsBlinking] = React.useState(false);
  const prevMoodRef = React.useRef<RobotMood>(mood);

  // Blinking idle animation every 3-5 seconds
  React.useEffect(() => {
    if (mood === "sleepy" || mood === "dizzy") return;
    let timeoutId: ReturnType<typeof setTimeout>;
    let blinkTimeoutId: ReturnType<typeof setTimeout>;

    const scheduleBlink = () => {
      const delay = 3000 + Math.random() * 2000;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        blinkTimeoutId = setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    scheduleBlink();
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(blinkTimeoutId);
    };
  }, [mood]);

  // Soft chirp on mood change when sound is enabled
  React.useEffect(() => {
    if (prevMoodRef.current !== mood) {
      prevMoodRef.current = mood;
      if (soundEnabled) {
        playMoodChirp(mood);
      }
    }
  }, [mood, soundEnabled]);

  const accent = glowColor || MOOD_ACCENT[mood];

  const eyeStyle = (side: "left" | "right"): MotionStyle => {
    const base: MotionStyle = {
      backgroundColor: accent,
      boxShadow: `0 0 20px ${accent}`,
    };

    if (isBlinking) {
      return {
        ...base,
        top: "45%",
        height: "4%",
        borderRadius: "999px",
      };
    }

    switch (mood) {
      case "happy":
        return {
          ...base,
          top: "35%",
          height: "16%",
          borderRadius: "50% 50% 15% 15%",
        };
      case "love":
        return {
          ...base,
          top: "36%",
          width: "18%",
          height: "18%",
          borderRadius: "50% 50% 50% 0",
          transform: "rotate(-45deg)",
        };
      case "sleepy":
        return {
          ...base,
          top: "45%",
          height: "4%",
          borderRadius: "999px",
          opacity: 0.85,
        };
      case "dizzy":
        return {
          top: "35%",
          width: "21%",
          height: "21%",
          borderRadius: "50%",
          backgroundColor: "transparent",
          border: `4px dashed ${accent}`,
          boxShadow: `0 0 14px ${accent}`,
        };
      case "grumpy":
        return {
          ...base,
          top: "38%",
          height: "14%",
          borderRadius: side === "left" ? "20% 50% 50% 50%" : "50% 20% 50% 50%",
          transform: side === "left" ? "rotate(12deg)" : "rotate(-12deg)",
        };
      default:
        return {
          ...base,
          top: "34%",
          height: "26%",
          borderRadius: "50%",
        };
    }
  };

  const mouthStyle = (): React.CSSProperties => {
    switch (mood) {
      case "sleepy":
        return {
          width: "12%",
          height: "3%",
          borderBottom: `4px solid ${accent}`,
          borderRadius: "999px",
        };
      case "dizzy":
        return {
          width: "14%",
          height: "11%",
          border: `4px solid ${accent}`,
          borderRadius: "50%",
        };
      case "grumpy":
        return {
          width: "24%",
          height: "8%",
          borderTop: `5px solid ${accent}`,
          borderBottom: 0,
          borderRadius: "100px 100px 0 0",
        };
      case "happy":
      case "love":
        return {
          width: "30%",
          height: "11%",
          borderBottom: `5px solid ${accent}`,
          borderRadius: "0 0 100px 100px",
        };
      default:
        return {
          width: "25%",
          height: "8%",
          borderBottom: `5px solid ${accent}`,
          borderRadius: "0 0 100px 100px",
        };
    }
  };

  const screen = (
    <motion.div
      role={interactive ? "button" : "img"}
      tabIndex={interactive ? 0 : undefined}
      aria-label={ariaLabel || `ORoX robot face showing ${mood} mood`}
      onClick={interactive ? onClick : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      whileTap={interactive ? { scale: 0.96 } : undefined}
      className={cn(
        "relative aspect-square w-[68%] overflow-hidden rounded-[22%] bg-[#030408] select-none",
        interactive && "cursor-pointer",
        !showBody && SIZE_MAP[size],
        !showBody && className
      )}
      style={{
        boxShadow: `inset 0 0 32px ${accent}33, 0 0 0 6px #070810`,
      }}
    >
      {/* Subtle 1.3" RGB screen scanline sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent"
      />
      <motion.div
        animate={mood === "dizzy" ? { rotate: 360 } : { rotate: 0 }}
        transition={
          mood === "dizzy"
            ? { repeat: Infinity, duration: 1, ease: "linear" }
            : { duration: 0.3 }
        }
        className="absolute left-[21%] w-[20%] transition-all duration-300"
        style={eyeStyle("left")}
      />
      <motion.div
        animate={mood === "dizzy" ? { rotate: -360 } : { rotate: 0 }}
        transition={
          mood === "dizzy"
            ? { repeat: Infinity, duration: 1, ease: "linear" }
            : { duration: 0.3 }
        }
        className="absolute right-[21%] w-[20%] transition-all duration-300"
        style={eyeStyle("right")}
      />
      <div
        className="absolute left-1/2 top-[70%] -translate-x-1/2 transition-all duration-300"
        style={mouthStyle()}
      />
    </motion.div>
  );

  if (!showBody) return screen;

  return (
    <div
      className={cn(
        "relative grid aspect-square place-items-center rounded-[44%_44%_40%_40%] border border-orox-border bg-gradient-to-br from-[#1c2238] to-[#0f1220] animate-float",
        SIZE_MAP[size],
        className
      )}
      style={{
        boxShadow: `0 0 80px ${accent}30`,
      }}
    >
      {screen}
    </div>
  );
}
