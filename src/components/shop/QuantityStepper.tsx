"use client";

import * as React from "react";

export function QuantityStepper({
  value,
  min = 1,
  max = 9,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center border border-[rgba(255,255,255,0.09)] rounded-full">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-[44px] h-[50px] text-[20px] text-[#8B8B92] hover:text-[#F3F3F0] transition-colors cursor-pointer"
      >
        −
      </button>
      <output
        aria-live="polite"
        className="min-w-[28px] text-center font-medium text-[#F3F3F0]"
      >
        {value}
      </output>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="w-[44px] h-[50px] text-[20px] text-[#8B8B92] hover:text-[#F3F3F0] transition-colors cursor-pointer"
      >
        +
      </button>
    </div>
  );
}
