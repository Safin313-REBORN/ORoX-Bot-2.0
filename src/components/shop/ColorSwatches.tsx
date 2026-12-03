"use client";

import * as React from "react";
import { OROX_PRODUCT } from "@/config/orox-product";

export function ColorSwatches({
  colorIndex,
  onSelect,
}: {
  colorIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex gap-[12px]">
      {OROX_PRODUCT.colors.map((c, i) => {
        const active = colorIndex === i;
        return (
          <button
            key={c.id}
            type="button"
            aria-label={c.name}
            aria-pressed={active}
            onClick={() => onSelect(i)}
            className="relative w-[44px] h-[44px] rounded-full border border-[rgba(255,255,255,0.09)] transition-transform duration-200 hover:scale-110 cursor-pointer"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${c.palette[0]}, ${c.palette[2]})`,
            }}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-[6px] rounded-full border-[1.5px] border-[#F3F3F0] transition-all duration-300 ${
                active ? "opacity-100 scale-100" : "opacity-0 scale-[0.85]"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
