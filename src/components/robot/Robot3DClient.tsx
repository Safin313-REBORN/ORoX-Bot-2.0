"use client";

import dynamic from "next/dynamic";
import type {
  Mood,
  Robot3DProps,
  RobotLightRig,
} from "@/components/robot/Robot3D";

export type { Mood, Robot3DProps, RobotLightRig };

const Robot3DInner = dynamic(() => import("@/components/robot/Robot3D"), {
  ssr: false,
  loading: () => (
    <div
      style={{ position: "relative", aspectRatio: "1 / 1.05" }}
      className="w-full"
      aria-label="Loading ORoX 3D robot"
    >
      <img
        src="/images/robot-front.png"
        alt="ORoX desk companion robot"
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>
  ),
});

export function Robot3D(props: Robot3DProps) {
  return <Robot3DInner {...props} />;
}
