"use client";

import * as React from "react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";

export function ColorSwatches({
  colorIndex,
  onSelect,
}: {
  colorIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      {OROX_PRODUCT.colors.map((c, i) => {
        const active = colorIndex === i;
        return (
          <button
            key={c.id}
            type="button"
            aria-label={c.name}
            aria-pressed={active}
            onClick={() => onSelect(i)}
            className={`flex items-center justify-between gap-3 sm:block rounded-2xl border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer ${
              active
                ? "border-[#FF5B2E] bg-[#FF5B2E]/12 text-[#F3F3F0] shadow-[0_0_16px_rgba(255,91,46,0.18)]"
                : "border-[rgba(255,255,255,0.1)] bg-[#121214] text-[#8B8B92] hover:border-white/25 hover:text-[#F3F3F0]"
            }`}
          >
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[#F3F3F0]">
                {c.shortLabel}
              </div>
              <div className="mt-0.5 text-[11px] text-[#8B8B92] leading-tight">
                {c.description}
              </div>
            </div>
            <div className="shrink-0 sm:mt-1.5 font-mono text-[12px] font-medium text-[#26E0C7]">
              {formatUsd(c.priceUsd)}
            </div>
          </button>
        );
      })}
    </div>
  );
}
