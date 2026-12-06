"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, User, X } from "lucide-react";
import { getCartTotals, useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";

const LINKS = [
  { href: "/#story", label: "Experience" },
  { href: "/#features", label: "Features" },
  { href: "/shop/orox", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Updates" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const { items, hydrate, openCart, popCount } = useCartStore();
  const { account, guestMode, hydrate: hydrateAuth, openAuthModal } =
    useAuthStore();
  const [popping, setPopping] = React.useState(false);

  React.useEffect(() => {
    hydrate();
    hydrateAuth();
  }, [hydrate, hydrateAuth]);

  React.useEffect(() => {
    if (popCount === 0) return;
    setPopping(true);
    const t = setTimeout(() => setPopping(false), 500);
    return () => clearTimeout(t);
  }, [popCount]);

  const { totalQty } = getCartTotals(items);
  const showCart = pathname.startsWith("/shop") || totalQty > 0;

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className="fixed top-[18px] left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-3 md:gap-5 px-3 py-2 rounded-full bg-[#17171acc] backdrop-blur-[18px] border border-[rgba(255,255,255,0.09)] w-max max-w-[calc(100vw-20px)]"
      >
        <Link
          href="/"
          aria-label="ORoX Home"
          className="inline-flex items-center rounded-full bg-[#F3F3F0] px-3.5 py-1.5 shrink-0 transition-transform hover:scale-[1.03]"
        >
          <img
            src="/images/orox-logo-horizontal.png"
            alt="ORoX"
            width={96}
            height={54}
            className="h-[30px] w-auto object-contain"
          />
        </Link>

        <ul className="hidden lg:flex items-center gap-4 xl:gap-5 list-none text-[13px] text-[#8B8B92] whitespace-nowrap">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`transition-colors hover:text-[#F3F3F0] ${
                  pathname === l.href ? "text-[#F3F3F0]" : ""
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openAuthModal()}
            aria-label="Account"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,255,255,0.12)] px-3.5 py-2 text-[13px] text-[#F3F3F0] hover:bg-[rgba(255,255,255,0.06)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <User className="h-3.5 w-3.5 text-[#26E0C7]" />
            <span>
              {account
                ? account.name.split(" ")[0]
                : guestMode
                  ? "View only"
                  : "Account"}
            </span>
          </button>

          {showCart ? (
            <button
              type="button"
              id="cartb"
              onClick={openCart}
              aria-label="Open cart"
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-full border border-[rgba(255,255,255,0.12)] text-[13px] text-[#F3F3F0] hover:bg-[rgba(255,255,255,0.06)] transition-colors cursor-pointer whitespace-nowrap ${
                popping ? "cart-pop" : ""
              }`}
            >
              <span>Cart</span>
              <b className="min-w-[20px] h-[20px] rounded-full bg-[#FF5B2E] text-white text-[12px] grid place-items-center px-[5px] font-medium">
                {totalQty}
              </b>
            </button>
          ) : (
            <Link
              href="/waitlist"
              className="v4-btn inline-flex items-center gap-2 px-[22px] py-[10px] rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[14px] transition-colors hover:bg-[#FF5B2E] hover:text-white whitespace-nowrap"
            >
              Join waitlist
            </Link>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(255,255,255,0.09)] text-[#F3F3F0]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div className="fixed top-[22px] right-[20px] z-50 hidden sm:block">
        <ThemeSwitch />
      </div>

      {open && (
        <div className="fixed inset-x-4 top-[76px] z-50 rounded-[24px] border border-[rgba(255,255,255,0.09)] bg-[#121214] p-5 lg:hidden">
          <ul className="flex flex-col gap-3 text-sm text-[#8B8B92]">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-[#F3F3F0]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/waitlist"
                onClick={() => setOpen(false)}
                className="block py-1.5"
              >
                Join waitlist
              </Link>
            </li>
            <li>
              <Link
                href="/features"
                onClick={() => setOpen(false)}
                className="block py-1.5"
              >
                Feature Demos
              </Link>
            </li>
            <li>
              <Link
                href="/how-it-works"
                onClick={() => setOpen(false)}
                className="block py-1.5"
              >
                How it works
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                onClick={() => setOpen(false)}
                className="block py-1.5"
              >
                FAQ
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openAuthModal();
                }}
                className="block py-1.5 text-left text-[#26E0C7]"
              >
                {account
                  ? `Account (${account.name})`
                  : guestMode
                    ? "Account (View-only mode)"
                    : "Account / Sign in"}
              </button>
            </li>
          </ul>
        </div>
      )}
      {!pathname.startsWith("/shop") && <CartDrawer />}
    </>
  );
}
