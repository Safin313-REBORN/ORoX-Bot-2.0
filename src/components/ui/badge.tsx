import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "mint" | "indigo" | "pink" | "placeholder";
}) {
  const variants = {
    default: "border-orox-border bg-orox-card text-orox-muted",
    mint: "border-[#26E0C7]/40 bg-[#26E0C7]/10 text-[#26E0C7]",
    indigo: "border-[#6C7BFF]/40 bg-[#6C7BFF]/10 text-[#6C7BFF]",
    pink: "border-[#FF6BD6]/40 bg-[#FF6BD6]/10 text-[#FF6BD6]",
    placeholder: "border-amber-400/40 bg-amber-400/10 text-amber-300",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
