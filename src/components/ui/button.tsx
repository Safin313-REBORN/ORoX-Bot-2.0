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
        "bg-[#F3F3F0] text-[#0A0A0B] font-medium hover:bg-[#FF5B2E] hover:text-white",
      ghost:
        "bg-transparent border border-[rgba(255,255,255,0.09)] text-[#F3F3F0] hover:bg-[rgba(255,255,255,0.07)]",
      outline:
        "bg-[#121214] border border-[rgba(255,255,255,0.09)] text-[#F3F3F0] hover:border-[#FF5B2E]",
      secondary:
        "bg-[#121214] text-[#F3F3F0] border border-[rgba(255,255,255,0.09)] hover:bg-[rgba(255,255,255,0.06)]",
    };
    const sizes = {
      sm: "px-4 py-2 text-sm rounded-full",
      md: "px-5 py-2.5 text-sm rounded-full",
      lg: "px-6 py-3 text-base rounded-full",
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
