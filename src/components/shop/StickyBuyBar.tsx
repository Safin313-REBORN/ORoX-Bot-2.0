"use client";

import * as React from "react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

export function StickyBuyBar({
  visible,
  priceUsd = OROX_PRODUCT.priceUsd,
  onAddToCart,
}: {
  visible: boolean;
  priceUsd?: number;
  onAddToCart: (el: HTMLElement) => void;
}) {
  return (
    <div
      className={`fixed left-0 right-0 bottom-0 z-[70] flex lg:hidden items-center justify-between gap-[14px] py-2.5 px-4 bg-[#121214ee] backdrop-blur-[16px] border-t border-[rgba(255,255,255,0.09)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
        visible ? "translate-y-0" : "translate-y-[110%]"
      }`}
    >
      <div>
        <span className="mono">{OROX_PRODUCT.name}</span>
        <br />
        <b className="text-[18px] font-medium">
          {formatUsd(priceUsd)}
        </b>
      </div>
      <AddToCartButton
        onClick={(e) => onAddToCart(e.currentTarget)}
      />
    </div>
  );
}
