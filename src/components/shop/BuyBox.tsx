"use client";

import * as React from "react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";
import { ColorSwatches } from "@/components/shop/ColorSwatches";
import { QuantityStepper } from "@/components/shop/QuantityStepper";
import {
  ShopAccordion,
  type ShopAccordionItem,
} from "@/components/shop/ShopAccordion";

const ACCORDION_ITEMS: ShopAccordionItem[] = [
  {
    id: "what-it-does",
    title: "What it does",
    defaultOpen: true,
    content: (
      <ul className="list-none grid gap-[8px]">
        <li>Living emotions via touch, shake and movement</li>
        <li>1.3″ RGB display</li>
        <li>Sound and vibration</li>
        <li>Speaks your words from the phone (voice input comes later)</li>
        <li>Time and weather</li>
        <li>Phone app</li>
        <li>Online and offline modes</li>
        <li>Desk buddy and daily assistant</li>
      </ul>
    ),
  },
  {
    id: "specs",
    title: "Specifications",
    content: (
      <div>
        {[
          ["Display", "1.3″ RGB"],
          ["Interaction", "Touch, shake, motion"],
          ["Feedback", "Speaker, haptic vibration"],
          ["Connectivity", "IoT, phone app, online and offline"],
          ["Battery · size", "To be announced"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="grid grid-cols-[130px_1fr] gap-[12px] py-[10px] border-b border-[rgba(255,255,255,0.09)]"
          >
            <span className="mono">{k}</span>
            <span className={v === "To be announced" ? "text-[#8B8B92]" : "text-[#F3F3F0]"}>
              {v}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "box",
    title: "In the box",
    content: <p>Contents to be announced.</p>,
  },
  {
    id: "shipping",
    title: "Shipping and returns",
    content: (
      <p>
        Shipping regions, delivery times and return policy will be announced
        before launch.
      </p>
    ),
  },
];

export interface BuyBoxProps {
  colorIndex: number;
  qty: number;
  onSelectColor: (index: number) => void;
  onChangeQty: (qty: number) => void;
  onAddToCart: (el: HTMLElement) => void;
  onBuyNow: () => void;
  addBtnRef: React.RefObject<HTMLButtonElement>;
}

export function BuyBox({
  colorIndex,
  qty,
  onSelectColor,
  onChangeQty,
  onAddToCart,
  onBuyNow,
  addBtnRef,
}: BuyBoxProps) {
  const activeColor = OROX_PRODUCT.colors[colorIndex] ?? OROX_PRODUCT.colors[0];

  return (
    <div className="rv">
      <span className="mono">{OROX_PRODUCT.eyebrow}</span>
      <h1 className="text-[clamp(46px,6vw,76px)] font-medium tracking-[-0.055em] leading-[0.95] mt-[12px] mb-[14px]">
        {OROX_PRODUCT.name}
      </h1>
      <p className="text-[#8B8B92] text-[18px] font-light max-w-[420px]">
        {OROX_PRODUCT.tagline}
      </p>

      <div className="flex items-baseline gap-[12px] mt-[26px] mb-[4px]">
        <b className="text-[40px] font-medium tracking-[-0.04em]">
          {formatUsd(OROX_PRODUCT.priceUsd)}
        </b>
        <span className="mono">{OROX_PRODUCT.priceLabel}</span>
      </div>
      <p className="mono">Taxes and shipping calculated at checkout</p>

      <ul className="list-none grid gap-[10px] my-[24px] py-[22px] border-y border-[rgba(255,255,255,0.09)]">
        {[
          "Many emotion faces that react to touch, shaking and movement",
          "1.3″ RGB display with sound and haptic vibration",
          "Shows time and weather, speaks your words from the phone app",
          "Works online and offline as your desk buddy",
        ].map((pt) => (
          <li key={pt} className="flex gap-[12px] text-[15px] text-[#cfcfd4]">
            <span
              aria-hidden="true"
              className="flex-none w-[8px] h-[8px] mt-[9px] rounded-full bg-[#FF5B2E]"
            />
            {pt}
          </li>
        ))}
      </ul>

      {/* Colour */}
      <div className="my-[22px]">
        <span className="mono flex justify-between mb-[12px]">
          <span>
            Colour <b className="text-[#F3F3F0] font-medium">{activeColor.name}</b>
          </span>
        </span>
        <ColorSwatches colorIndex={colorIndex} onSelect={onSelectColor} />
      </div>

      {/* Quantity + Add to cart */}
      <div className="my-[22px]">
        <span className="mono block mb-[12px]">Quantity</span>
        <div className="flex gap-[12px] items-stretch">
          <QuantityStepper value={qty} onChange={onChangeQty} />
          <button
            ref={addBtnRef}
            type="button"
            onClick={(e) => onAddToCart(e.currentTarget)}
            className="v4-btn flex-1 min-w-[150px] py-[16px] px-[24px] rounded-full border border-[rgba(255,255,255,0.19)] text-[#F3F3F0] font-medium text-[15px] hover:bg-[rgba(255,255,255,0.07)] transition-colors cursor-pointer"
          >
            Add to cart
          </button>
        </div>
      </div>

      {/* Buy now */}
      <button
        type="button"
        onClick={onBuyNow}
        className="v4-btn w-full py-[16px] px-[24px] rounded-full bg-[#FF5B2E] text-white font-medium text-[15px] hover:bg-[#ff7448] transition-colors cursor-pointer"
      >
        Buy now
      </button>

      {/* Trust row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[10px] mt-[22px]">
        {[
          ["Secure checkout", "Payment options to be confirmed"],
          ["Warranty", "Details to be announced"],
          ["Returns", "Policy to be announced"],
        ].map(([title, sub]) => (
          <div
            key={title}
            className="border border-[rgba(255,255,255,0.09)] rounded-[16px] p-[14px] text-[13px] text-[#8B8B92] transition-colors hover:border-[rgba(255,255,255,0.2)]"
          >
            <b className="block text-[#F3F3F0] font-medium text-[14px] mb-[2px]">
              {title}
            </b>
            {sub}
          </div>
        ))}
      </div>

      <ShopAccordion items={ACCORDION_ITEMS} />
    </div>
  );
}
