"use client";

import dynamic from "next/dynamic";

const TarzanRobotInner = dynamic(
  () => import("@/components/home/TarzanRobot"),
  { ssr: false }
);

export function TarzanRobot({ className }: { className?: string }) {
  return <TarzanRobotInner className={className} />;
}
