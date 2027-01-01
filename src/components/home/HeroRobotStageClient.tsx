"use client";

import dynamic from "next/dynamic";
import type { HeroRobotStageProps } from "@/components/home/HeroRobotStage";

const HeroRobotStageInner = dynamic(
  () => import("@/components/home/HeroRobotStage"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <img
          src="/images/robot-front.png"
          alt="ORoX desk companion robot"
          className="h-[85%] w-auto object-contain"
        />
      </div>
    ),
  }
);

export function HeroRobotStage(props: HeroRobotStageProps) {
  return <HeroRobotStageInner {...props} />;
}
