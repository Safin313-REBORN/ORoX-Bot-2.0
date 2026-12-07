import * as React from "react";
import { cn } from "@/lib/utils";

interface OroxLogoProps {
  variant?: "horizontal" | "stacked" | "mark";
  height?: number;
  className?: string;
  alt?: string;
}

const RATIO_MAP = {
  horizontal: 665 / 359,
  stacked: 630 / 961,
  mark: 189 / 249,
};

export function OroxLogo({
  variant = "horizontal",
  height = 38,
  className,
  alt = "ORoX",
}: OroxLogoProps) {
  const lightSrc = `/images/orox-logo-${variant}.png`;
  const darkSrc = `/images/orox-logo-${variant}-dark.png`;
  const width = Math.round(height * RATIO_MAP[variant]);

  return (
    <span className={cn("inline-flex items-center justify-center", className)}>
      <img
        src={darkSrc}
        alt={alt}
        width={width}
        height={height}
        className="orox-logo-dark object-contain"
        style={{ height, width: "auto" }}
      />
      <img
        src={lightSrc}
        alt={alt}
        width={width}
        height={height}
        className="orox-logo-light object-contain"
        style={{ height, width: "auto" }}
      />
    </span>
  );
}
