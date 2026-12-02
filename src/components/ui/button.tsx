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
        "bg-gradient-to-r from-[#6C7BFF] to-[#FF6BD6] text-white font-semibold shadow-lg shadow-[#6C7BFF]/20 hover:opacity-95 active:scale-[0.99]",
      ghost:
        "bg-transparent border border-orox-border text-orox-text hover:border-[#6C7BFF] hover:bg-orox-card/60",
      outline:
        "bg-orox-card border border-orox-border text-orox-text hover:border-[#26E0C7]",
      secondary:
        "bg-orox-card text-orox-text border border-orox-border hover:bg-orox-border/40",
    };
    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-6 py-3 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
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
