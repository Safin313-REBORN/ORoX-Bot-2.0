import * as React from "react";
import { cn } from "@/lib/utils";

interface OroxLogoProps {
  variant?: "primary" | "secondary";
  size?: number;
  className?: string;
  alt?: string;
}

export function OroxLogo({
  variant = "primary",
  size = 36,
  className,
  alt = "ORoX",
}: OroxLogoProps) {
  const lightSrc =
    variant === "secondary" ? "/images/orox-logo-2.svg" : "/images/orox-logo.svg";
  const darkSrc =
    variant === "secondary"
      ? "/images/orox-logo-2-dark.svg"
      : "/images/orox-logo-dark.svg";

  return (
    <span className={cn("inline-flex items-center justify-center", className)}>
      {/* Shown in dark theme */}
      <img
        src={darkSrc}
        alt={alt}
        width={size}
        height={size}
        className="orox-logo-dark object-contain"
        style={{ width: size, height: size }}
      />
      {/* Shown in light theme */}
      <img
        src={lightSrc}
        alt={alt}
        width={size}
        height={size}
        className="orox-logo-light object-contain"
        style={{ width: size, height: size }}
      />
    </span>
  );
}
