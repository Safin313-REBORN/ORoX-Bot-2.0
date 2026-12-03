"use client";

import * as React from "react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";

export function StickyBuyBar({
  visible,
  onAddToCart,
}: {
  visible: boolean;
  onAddToCart: (el: HTMLElement) => void;
}) {
  return (
    <div
      className={`fixed left-0 right-0 bottom-0 z-[70] flex lg:hidden items-center justify-between gap-[14px] py-[12px] px-[18px] bg-[#121214ee] backdrop-blur-[16px] border-t border-[rgba(255,255,255,0.09)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
        visible ? "translate-y-0" : "translate-y-[110%]"
      }`}
    >
      <div>
        <span className="mono">{OROX_PRODUCT.name}</span>
        <br />
        <b className="text-[20px] font-medium">
          {formatUsd(OROX_PRODUCT.priceUsd)}
        </b>
      </div>
      <button
        type="button"
        onClick={(e) => onAddToCart(e.currentTarget)}
        className="v4-btn px-[22px] py-[11px] rounded-full bg-[#FF5B2E] text-white font-medium text-[14px] hover:bg-[#ff7448] cursor-pointer"
      >
        Add to cart
      </button>
    </div>
  );
}
