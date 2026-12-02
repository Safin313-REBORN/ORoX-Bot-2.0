import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline" | "secondary";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary:
        "bg-orox-accent text-orox-accent-ink font-semibold hover:opacity-90 active:translate-y-px",
      ghost:
        "bg-transparent border border-orox-border text-orox-text hover:border-orox-text/50 active:translate-y-px",
      outline:
        "bg-orox-card border border-orox-border text-orox-text hover:border-orox-accent active:translate-y-px",
      secondary:
        "bg-orox-card text-orox-text border border-orox-border hover:bg-orox-border/30 active:translate-y-px",
    };
    const sizes = {
      sm: "px-3.5 py-2 text-sm rounded-[8px]",
      md: "px-5 py-2.5 text-sm rounded-[10px]",
      lg: "px-6 py-3 text-base rounded-[10px]",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
