"use client";

import * as React from "react";
import { Robot, type RobotMood } from "@/components/robot/Robot";

export type { RobotMood };

export interface RobotFaceProps {
  mood?: RobotMood | "grumpy";
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  soundEnabled?: boolean;
  showBody?: boolean;
  onClick?: () => void;
  className?: string;
}

export function RobotFace({
  mood = "idle",
  size = "md",
  interactive = true,
  soundEnabled = true,
  showBody = true,
  onClick,
  className,
}: RobotFaceProps) {
  const mappedMood: RobotMood = mood === "grumpy" ? "angry" : mood;
  return (
    <div onClick={onClick} className={className}>
      <Robot
        mood={mappedMood}
        size={size}
        interactive={interactive}
        showBody={showBody}
        soundEnabled={soundEnabled}
      />
    </div>
  );
}
