"use client";

import * as React from "react";
import Link from "next/link";
import { OROX_PRODUCT } from "@/config/orox-product";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import type { RobotMood } from "@/components/robot/Robot";
import { Gallery } from "@/components/shop/Gallery";
import { BuyBox } from "@/components/shop/BuyBox";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { StickyBuyBar } from "@/components/shop/StickyBuyBar";
import { buzz, chirp } from "@/lib/sound";

function trackShopEvent(name: string, payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: name, ...payload });
  }
}

export function OroxProductPage() {
  const { addItem, openCart, triggerPop, hydrate } = useCartStore();
  const { account, openAuthModal } = useAuthStore();

  const [activeSlide, setActiveSlide] = React.useState(0);
  const [colorIndex, setColorIndex] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const [heroMood, setHeroMood] = React.useState<RobotMood>("idle");
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const [stickyVisible, setStickyVisible] = React.useState(false);

  const addBtnRef = React.useRef<HTMLButtonElement>(null);
  const toastTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const moodTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    hydrate();
    trackShopEvent("view_item", {
      item_id: OROX_PRODUCT.id,
      item_name: OROX_PRODUCT.name,
      price: OROX_PRODUCT.priceUsd,
    });
  }, [hydrate]);

  // IntersectionObserver for mobile sticky bar
  React.useEffect(() => {
    const el = addBtnRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setStickyVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll reveal for .rv
  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const showToast = React.useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const setTemporaryMood = React.useCallback((m: RobotMood, ms: number) => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    setHeroMood(m);
    moodTimerRef.current = setTimeout(() => setHeroMood("idle"), ms);
  }, []);

  const flyToCart = React.useCallback(
    (fromEl: HTMLElement | null) => {
      if (!fromEl) return;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const cartBtn = document.getElementById("cartb");
      if (reduce || !cartBtn) {
        triggerPop();
        return;
      }

      const r = fromEl.getBoundingClientRect();
      const c = cartBtn.getBoundingClientRect();
      const orb = document.createElement("div");
      orb.style.cssText =
        "position:fixed;left:0;top:0;width:34px;height:34px;border-radius:50%;background:#FF5B2E;z-index:300;pointer-events:none;box-shadow:0 0 30px #FF5B2E";
      document.body.appendChild(orb);

      const x0 = r.left + r.width / 2 - 17;
      const y0 = r.top + r.height / 2 - 17;
      const x1 = c.left + c.width / 2 - 17;
      const y1 = c.top + c.height / 2 - 17;

      orb
        .animate(
          [
            { transform: `translate(${x0}px,${y0}px) scale(1)`, opacity: 1 },
            {
              transform: `translate(${(x0 + x1) / 2}px,${
                Math.min(y0, y1) - 90
              }px) scale(.8)`,
              opacity: 1,
              offset: 0.5,
            },
            { transform: `translate(${x1}px,${y1}px) scale(.2)`, opacity: 0.4 },
          ],
          { duration: 800, easing: "cubic-bezier(.5,0,.2,1)" }
        )
        .addEventListener("finish", () => {
          orb.remove();
          triggerPop();
        });
    },
    [triggerPop]
  );

  const handleSelectColor = (index: number) => {
    setColorIndex(index);
    setActiveSlide(0);
    setTemporaryMood("wink", 1200);
    chirp(520);
    trackShopEvent("select_color", {
      color: OROX_PRODUCT.colors[index]?.name,
    });
  };

  const handleAddToCart = (sourceEl: HTMLElement) => {
    if (!account) {
      showToast("Account required to buy");
      openAuthModal(
        "Create an account to buy ORoX. View-only mode only allows browsing."
      );
      return;
    }
    const color = OROX_PRODUCT.colors[colorIndex] ?? OROX_PRODUCT.colors[0];
    addItem(colorIndex, qty);
    setTemporaryMood("happy", 1500);
    chirp(760);
    buzz(25);
    flyToCart(sourceEl);
    showToast(`Added to cart · ${color.name}`);
    trackShopEvent("add_to_cart", {
      color: color.name,
      quantity: qty,
      value: OROX_PRODUCT.priceUsd * qty,
    });
  };

  const handleBuyNow = () => {
    if (!account) {
      showToast("Account required to buy");
      openAuthModal(
        "Create an account to buy ORoX. View-only mode only allows browsing."
      );
      return;
    }
    const color = OROX_PRODUCT.colors[colorIndex] ?? OROX_PRODUCT.colors[0];
    addItem(colorIndex, qty);
    setTemporaryMood("love", 1800);
    chirp(320, 0.3, "triangle");
    buzz([20, 40, 20]);
    trackShopEvent("add_to_cart", {
      color: color.name,
      quantity: qty,
      value: OROX_PRODUCT.priceUsd * qty,
    });
    setTimeout(() => openCart(), 350);
  };

  return (
    <>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-[28px] pt-[82px] sm:pt-[96px] lg:pt-[110px] pb-[100px] lg:pb-[80px]">
        <nav aria-label="Breadcrumb" className="mono flex gap-[10px] mb-[18px] sm:mb-[26px] text-[11px] sm:text-[12px]">
          <Link href="/" className="hover:text-[#F3F3F0] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/shop/orox"
            className="hover:text-[#F3F3F0] transition-colors"
          >
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#F3F3F0]">{OROX_PRODUCT.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-[30px] lg:gap-[56px] items-start">
          <div className="rv lg:sticky lg:top-28">
            <Gallery
              activeSlide={activeSlide}
              onSlideChange={setActiveSlide}
              colorIndex={colorIndex}
              heroMood={heroMood}
              onHeroMoodChange={setHeroMood}
              soundEnabled
            />
          </div>

          <BuyBox
            colorIndex={colorIndex}
            qty={qty}
            onSelectColor={handleSelectColor}
            onChangeQty={setQty}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            addBtnRef={addBtnRef}
          />
        </div>
      </div>

      <CartDrawer
        onToast={showToast}
        onBeginCheckout={(subtotal, count) =>
          trackShopEvent("begin_checkout", { value: subtotal, items: count })
        }
      />

      <StickyBuyBar
        visible={stickyVisible}
        priceUsd={(OROX_PRODUCT.colors[colorIndex] ?? OROX_PRODUCT.colors[0]).priceUsd}
        onAddToCart={handleAddToCart}
      />

      <div
        role="status"
        aria-live="polite"
        className={`fixed left-1/2 bottom-[90px] -translate-x-1/2 bg-[#F3F3F0] text-[#0A0A0B] py-[12px] px-[22px] rounded-full text-[14px] font-medium z-[120] pointer-events-none transition-all duration-500 ${
          toastMsg
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-[30px]"
        }`}
      >
        {toastMsg}
      </div>
    </>
  );
}
