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
    mint: "border-orox-accent/40 bg-orox-accent/10 text-orox-accent",
    indigo: "border-orox-border bg-orox-card text-orox-text",
    pink: "border-orox-border bg-orox-card text-orox-text",
    placeholder: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
