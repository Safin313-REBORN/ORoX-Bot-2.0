"use client";

import * as React from "react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";
import { ColorSwatches } from "@/components/shop/ColorSwatches";
import { QuantityStepper } from "@/components/shop/QuantityStepper";
import { AddToCartButton } from "@/components/ui/AddToCartButton";
import {
  ShopAccordion,
  type ShopAccordionItem,
} from "@/components/shop/ShopAccordion";
import { useT } from "@/lib/i18n";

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
  const { t } = useT();
  const activeColor = OROX_PRODUCT.colors[colorIndex] ?? OROX_PRODUCT.colors[0];

  const accordionItems: ShopAccordionItem[] = React.useMemo(
    () => [
      {
        id: "what-it-does",
        title: t.shop.accordions.whatItDoes,
        defaultOpen: true,
        content: (
          <ul className="list-none grid gap-[8px]">
            {t.shop.accordions.whatItDoesItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      },
      {
        id: "specs",
        title: t.shop.accordions.specs,
        content: (
          <div>
            {t.shop.accordions.specsRows.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-[12px] py-[10px] border-b border-[rgba(255,255,255,0.09)]"
              >
                <span className="mono">{k}</span>
                <span className="text-[#F3F3F0]">{v}</span>
              </div>
            ))}
          </div>
        ),
      },
      {
        id: "box",
        title: t.shop.accordions.inTheBox,
        content: (
          <ul className="list-none grid gap-[8px]">
            {t.shop.accordions.inTheBoxItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      },
      {
        id: "shipping",
        title: t.shop.accordions.shipping,
        content: (
          <ul className="list-none grid gap-[6px]">
            {t.shop.accordions.shippingItems.map((item) => (
              <li key={item.label}>
                <strong className="text-[#F3F3F0]">{item.label}</strong>{" "}
                {item.value}
              </li>
            ))}
          </ul>
        ),
      },
    ],
    [t]
  );

  return (
    <div className="rv">
      <span className="mono">{t.shop.eyebrow}</span>
      <h1 className="text-[clamp(34px,9vw,76px)] font-medium tracking-[-0.055em] leading-[0.95] mt-[12px] mb-[14px]">
        {OROX_PRODUCT.name}
      </h1>
      <p className="text-[#8B8B92] text-[18px] font-light max-w-[420px]">
        {t.shop.tagline}
      </p>

      <div className="flex items-baseline gap-[12px] mt-[26px] mb-[4px]">
        <b className="text-[40px] font-medium tracking-[-0.04em]">
          {formatUsd(activeColor.priceUsd)}
        </b>
        <span className="mono">{t.shop.priceLabel}</span>
      </div>

      <ul className="list-none grid gap-[10px] my-[24px] py-[22px] border-y border-[rgba(255,255,255,0.09)]">
        {t.shop.highlights.map((pt) => (
          <li key={pt} className="flex gap-[12px] text-[15px] text-[#cfcfd4]">
            <span
              aria-hidden="true"
              className="flex-none w-[8px] h-[8px] mt-[9px] rounded-full bg-[#FF5B2E]"
            />
            {pt}
          </li>
        ))}
      </ul>

      {/* Single Colour + Edition (Combo / Head / Body) */}
      <div className="my-[22px] space-y-4">
        <div className="flex items-center justify-between">
          <span className="mono">
            {t.shop.colour}{" "}
            <b className="text-[#F3F3F0] font-medium">
              {OROX_PRODUCT.signatureColor.name}
            </b>
          </span>
          <span
            aria-label={OROX_PRODUCT.signatureColor.name}
            className="inline-block w-[22px] h-[22px] rounded-full border border-[rgba(255,255,255,0.25)]"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${OROX_PRODUCT.signatureColor.palette[0]}, ${OROX_PRODUCT.signatureColor.palette[2]})`,
            }}
          />
        </div>

        <div>
          <span className="mono flex justify-between mb-[12px]">
            <span>
              {t.shop.edition}{" "}
              <b className="text-[#F3F3F0] font-medium">{activeColor.name}</b>
            </span>
          </span>
          <ColorSwatches colorIndex={colorIndex} onSelect={onSelectColor} />
        </div>
      </div>

      {/* Quantity + Add to cart */}
      <div className="my-[22px]">
        <span className="mono block mb-[12px]">{t.shop.quantity}</span>
        <div className="flex flex-wrap sm:flex-nowrap gap-[10px] sm:gap-[12px] items-stretch">
          <QuantityStepper value={qty} onChange={onChangeQty} />
          <AddToCartButton
            ref={addBtnRef}
            onClick={(e) => onAddToCart(e.currentTarget)}
            className="flex-1 min-w-[170px]"
          />
        </div>
      </div>

      {/* Buy now */}
      <button
        type="button"
        onClick={onBuyNow}
        className="v4-btn w-full py-[16px] px-[24px] rounded-full bg-[#FF5B2E] text-white font-medium text-[15px] hover:bg-[#ff7448] transition-colors cursor-pointer"
      >
        {t.shop.buyNow}
      </button>

      {/* Trust row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[10px] mt-[22px]">
        {t.shop.trust.map(([title, sub]) => (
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

      <ShopAccordion items={accordionItems} />
    </div>
  );
}
