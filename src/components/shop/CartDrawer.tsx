"use client";

import * as React from "react";
import { formatUsd, OROX_PRODUCT } from "@/config/orox-product";
import { getCartTotals, useCartStore } from "@/store/cartStore";
import { Robot } from "@/components/robot/Robot";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { createCheckoutSession } from "@/app/shop/orox/actions";
import { chirp } from "@/lib/sound";

export interface CartDrawerProps {
  onToast?: (msg: string) => void;
  onBeginCheckout?: (subtotal: number, count: number) => void;
}

export function CartDrawer({ onToast, onBeginCheckout }: CartDrawerProps) {
  const { items, isOpen, closeCart, updateQty, removeItem } = useCartStore();
  const drawerRef = React.useRef<HTMLElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);
  const [checkingOut, setCheckingOut] = React.useState(false);
  const [localNotice, setLocalNotice] = React.useState<string | null>(null);

  const { totalQty, subtotal } = getCartTotals(items);

  // Focus trap + Escape + restore focus to #cartb on close
  React.useEffect(() => {
    if (!isOpen) return;
    setLocalNotice(null);
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCart();
        document.getElementById("cartb")?.focus();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  const handleClose = () => {
    closeCart();
    setTimeout(() => document.getElementById("cartb")?.focus(), 50);
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setCheckingOut(true);
    setLocalNotice(null);
    onBeginCheckout?.(subtotal, totalQty);

    try {
      const res = await createCheckoutSession({ items });
      if (res.ok && res.url) {
        window.location.href = res.url;
        return;
      }
      if (onToast) {
        onToast(res.message);
      } else {
        setLocalNotice(res.message);
      }
    } catch {
      const msg = "Checkout unavailable right now. Please try again.";
      if (onToast) onToast(msg);
      else setLocalNotice(msg);
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <>
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`fixed inset-0 bg-[#000a] backdrop-blur-[4px] z-[90] transition-opacity duration-400 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        className={`fixed top-0 right-0 bottom-0 w-[min(440px,100%)] bg-[#121214] border-l border-[rgba(255,255,255,0.09)] z-[100] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          isOpen ? "translate-x-0" : "translate-x-[102%]"
        }`}
      >
        <div className="flex justify-between items-center py-[24px] px-[26px] border-b border-[rgba(255,255,255,0.09)] text-[20px] font-medium tracking-[-0.03em]">
          <span>Your cart</span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="w-[38px] h-[38px] rounded-full border border-[rgba(255,255,255,0.09)] text-[18px] hover:bg-[rgba(255,255,255,0.06)] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-auto py-[20px] px-[26px] grid content-start gap-[14px]">
          {items.length === 0 ? (
            <div className="text-center text-[#8B8B92] py-[60px] grid gap-[18px] justify-items-center">
              <Robot
                mood="sleepy"
                showBody={false}
                size="sm"
                className="!w-[120px]"
              />
              <p>Your cart is empty.</p>
              <button
                type="button"
                onClick={handleClose}
                className="v4-btn inline-flex items-center px-6 py-3 rounded-full border border-[rgba(255,255,255,0.19)] text-[#F3F3F0] text-sm font-medium hover:bg-[rgba(255,255,255,0.07)] cursor-pointer"
              >
                Keep exploring
              </button>
            </div>
          ) : (
            items.map((it) => {
              const color =
                OROX_PRODUCT.colors[it.colorIndex] ?? OROX_PRODUCT.colors[0];
              return (
                <div
                  key={it.colorIndex}
                  className="grid grid-cols-[84px_1fr_auto] gap-[14px] items-center p-[14px] border border-[rgba(255,255,255,0.09)] rounded-[20px]"
                >
                  <div
                    className="w-[84px] h-[84px] rounded-[16px] grid place-items-center"
                    style={{
                      background: `radial-gradient(circle at 30% 25%, ${color.palette[0]}, ${color.palette[2]})`,
                    }}
                  >
                    <i className="w-[46%] aspect-square rounded-[22%] bg-[#050506] flex gap-[18%] items-center justify-center">
                      <span className="w-[16%] h-[30%] rounded-[40%] bg-[#F6EFD9] block" />
                      <span className="w-[16%] h-[30%] rounded-[40%] bg-[#F6EFD9] block" />
                    </i>
                  </div>

                  <div>
                    <h4 className="text-[16px] font-medium text-[#F3F3F0]">
                      {OROX_PRODUCT.name}
                    </h4>
                    <p className="text-[13px] text-[#8B8B92]">{color.name}</p>
                    <div className="flex items-center gap-[2px] mt-[6px]">
                      <button
                        type="button"
                        aria-label="Less"
                        onClick={() => {
                          updateQty(it.colorIndex, -1);
                          chirp(450);
                        }}
                        className="w-[28px] h-[28px] rounded-full border border-[rgba(255,255,255,0.09)] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="min-w-[22px] text-center text-[14px]">
                        {it.qty}
                      </span>
                      <button
                        type="button"
                        aria-label="More"
                        onClick={() => {
                          updateQty(it.colorIndex, 1);
                          chirp(450);
                        }}
                        className="w-[28px] h-[28px] rounded-full border border-[rgba(255,255,255,0.09)] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right grid gap-[10px] justify-items-end">
                    <b>{formatUsd(OROX_PRODUCT.priceUsd * it.qty)}</b>
                    <button
                      type="button"
                      onClick={() => {
                        removeItem(it.colorIndex);
                        chirp(400);
                      }}
                      className="text-[12px] text-[#8B8B92] underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="py-[22px] px-[26px] border-t border-[rgba(255,255,255,0.09)] grid gap-[14px]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-[20px] font-medium">
                {formatUsd(subtotal)}
              </span>
            </div>
            <small className="text-[#8B8B92]">
              Shipping and taxes are calculated at checkout.
            </small>
            {localNotice && (
              <p className="text-xs text-[#F6EFD9]">{localNotice}</p>
            )}
            <button
              type="button"
              disabled={checkingOut}
              onClick={handleCheckout}
              className="v4-btn w-full py-[16px] px-[24px] rounded-full bg-[#FF5B2E] text-white font-medium text-[15px] hover:bg-[#ff7448] transition-colors flex items-center justify-center disabled:opacity-60 cursor-pointer"
            >
              {checkingOut ? (
                <NewtonsCradleLoader
                  size={20}
                  color="#ffffff"
                  label="Starting checkout"
                />
              ) : (
                "Checkout"
              )}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="v4-btn w-full py-[12px] px-[24px] rounded-full border border-[rgba(255,255,255,0.19)] text-[#F3F3F0] font-medium text-[15px] hover:bg-[rgba(255,255,255,0.07)] cursor-pointer"
            >
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
