"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, User, X } from "lucide-react";
import { getCartTotals, useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";
import { OroxLogo } from "@/components/ui/OroxLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useT } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useT();
  const [open, setOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("");
  const { items, hydrate, openCart, popCount } = useCartStore();
  const {
    account,
    guestMode,
    hydrate: hydrateAuth,
    openAuthModal,
  } = useAuthStore();
  const [popping, setPopping] = React.useState(false);

  const links = React.useMemo(
    () => [
      { href: "/#story", label: t.nav.experience },
      { href: "/#features", label: t.nav.features },
      { href: "/shop/orox", label: t.nav.shop },
      { href: "/about", label: t.nav.about },
      { href: "/gallery", label: t.nav.gallery },
    ],
    [t]
  );

  React.useEffect(() => {
    hydrate();
    hydrateAuth();
  }, [hydrate, hydrateAuth]);

  // Track active homepage section (#story / #features) on scroll or hash change
  React.useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }
    const updateFromScroll = () => {
      const storyEl = document.getElementById("story");
      const featEl = document.getElementById("features");
      const y = window.scrollY + 180;
      if (featEl && y >= featEl.offsetTop) {
        setActiveSection("/#features");
      } else if (storyEl && y >= storyEl.offsetTop) {
        setActiveSection("/#story");
      } else {
        setActiveSection("");
      }
    };
    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("hashchange", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("hashchange", updateFromScroll);
    };
  }, [pathname]);

  function isLinkActive(href: string): boolean {
    if (href.startsWith("/#")) {
      return (
        (pathname === "/" && activeSection === href) ||
        (href === "/#features" && pathname === "/features")
      );
    }
    if (href === "/gallery") return pathname.startsWith("/gallery");
    if (href === "/shop/orox") return pathname.startsWith("/shop");
    return pathname === href;
  }

  React.useEffect(() => {
    if (popCount === 0) return;
    setPopping(true);
    const timer = setTimeout(() => setPopping(false), 500);
    return () => clearTimeout(timer);
  }, [popCount]);

  const { totalQty } = getCartTotals(items);
  const showCart = pathname.startsWith("/shop") || totalQty > 0;

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className="fixed top-[12px] sm:top-[18px] left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-1.5 xl:gap-2.5 px-2 sm:px-2.5 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-2xl backdrop-saturate-150 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_40px_rgba(0,0,0,0.45)] w-max max-w-[calc(100vw-20px)]"
      >
        <Link
          href="/"
          aria-label="ORoX Home"
          className="inline-flex items-center rounded-full px-1.5 py-0 shrink-0 transition-transform hover:scale-[1.04] [&_img]:!h-[34px] sm:[&_img]:!h-[42px]"
        >
          <OroxLogo variant="horizontal" height={42} />
        </Link>

        <ul className="hidden lg:flex items-center gap-0.5 list-none text-[13px] text-[#8B8B92] whitespace-nowrap">
          {links.map((l) => {
            const active = isLinkActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => {
                    if (l.href.startsWith("/#")) setActiveSection(l.href);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`nav-pill inline-flex items-center gap-1.5 rounded-full px-2 xl:px-2.5 py-1.5 text-[12.5px] xl:text-[13px] font-medium transition-all duration-200 hover:-translate-y-[1px] hover:bg-[rgba(255,255,255,0.08)] hover:text-[#F3F3F0] ${
                    active
                      ? "nav-pill-active bg-[#FF5B2E]/15 text-[#FF5B2E] border border-[#FF5B2E]/35 shadow-[0_0_12px_rgba(255,91,46,0.18)]"
                      : "border border-transparent"
                  }`}
                >
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF5B2E]" />
                  )}
                  <span>{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => openAuthModal()}
            aria-label={t.nav.account}
            className={`hidden sm:inline-flex h-[34px] items-center gap-1.5 rounded-full border px-3 text-[12.5px] xl:text-[13px] leading-none transition-all duration-200 hover:-translate-y-[1px] hover:bg-[rgba(255,255,255,0.08)] hover:border-[#F9840A]/50 cursor-pointer whitespace-nowrap ${
              account
                ? "border-[#F9840A]/50 bg-[#F9840A]/10 text-[#F3F3F0]"
                : "border-[rgba(255,255,255,0.12)] text-[#F3F3F0]"
            }`}
          >
            <User className="h-3.5 w-3.5 text-[#F9840A]" />
            <span>
              {account
                ? account.name.split(" ")[0]
                : guestMode
                  ? t.nav.viewOnly
                  : t.nav.account}
            </span>
          </button>

          {showCart ? (
            <button
              type="button"
              id="cartb"
              onClick={openCart}
              aria-label={t.nav.openCart}
              className={`relative inline-flex h-[34px] items-center gap-1.5 px-2.5 sm:px-3 rounded-full border border-[rgba(255,255,255,0.12)] text-[12px] sm:text-[12.5px] xl:text-[13px] leading-none text-[#F3F3F0] hover:-translate-y-[1px] hover:bg-[rgba(255,255,255,0.08)] hover:border-[#FF5B2E]/45 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                popping ? "cart-pop" : ""
              }`}
            >
              <span>{t.nav.cart}</span>
              <b className="min-w-[20px] h-[20px] rounded-full bg-[#FF5B2E] text-white text-[12px] grid place-items-center px-[5px] font-medium">
                {totalQty}
              </b>
            </button>
          ) : (
            <Link
              href="/waitlist"
              aria-current={pathname === "/waitlist" ? "page" : undefined}
              className={`v4-btn inline-flex h-[34px] items-center gap-1.5 px-2.5 sm:px-3.5 rounded-full font-medium text-[12px] sm:text-[12.5px] xl:text-[13px] leading-none transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#FF5B2E] hover:text-white whitespace-nowrap ${
                pathname === "/waitlist"
                  ? "bg-[#FF5B2E] text-white shadow-[0_6px_18px_rgba(255,91,46,0.35)]"
                  : "bg-[#F3F3F0] text-[#0A0A0B]"
              }`}
            >
              {t.nav.joinWaitlist}
            </Link>
          )}

          <div className="hidden sm:flex items-center h-[34px]">
            <ThemeSwitch />
          </div>

          <div className="hidden sm:flex items-center">
            <LanguageSwitcher />
          </div>

          <div className="flex sm:hidden items-center">
            <LanguageSwitcher compact />
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            className="lg:hidden flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[rgba(255,255,255,0.09)] text-[#F3F3F0]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] lg:hidden"
          />
          <div className="mobile-nav-drawer fixed inset-x-3.5 top-[68px] sm:inset-x-4 sm:top-[76px] z-50 max-h-[calc(100dvh-84px)] overflow-y-auto rounded-[22px] border border-white/15 bg-[#111115] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_60px_rgba(0,0,0,0.75)] p-4 sm:p-5 lg:hidden">
            <ul className="flex flex-col gap-1.5 text-sm text-[#8B8B92]">
              {links.map((l) => {
                const active = isLinkActive(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 transition-colors ${
                        active
                          ? "bg-[#FF5B2E]/15 text-[#FF5B2E] font-medium"
                          : "text-[#F3F3F0] hover:bg-white/5"
                      }`}
                    >
                      <span>{l.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#FF5B2E]" />
                      )}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/waitlist"
                  onClick={() => setOpen(false)}
                  className="block py-1.5"
                >
                  {t.nav.joinWaitlist}
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  onClick={() => setOpen(false)}
                  className="block py-1.5"
                >
                  {t.nav.featureDemos}
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  onClick={() => setOpen(false)}
                  className="block py-1.5"
                >
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  onClick={() => setOpen(false)}
                  className="block py-1.5"
                >
                  {t.nav.faq}
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openAuthModal();
                  }}
                  className={`inline-flex h-[38px] w-full items-center justify-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-colors cursor-pointer ${
                    account
                      ? "border-[#F9840A]/50 bg-[#F9840A]/12 text-[#F3F3F0]"
                      : "border-[rgba(255,255,255,0.14)] bg-white/[0.04] text-[#F3F3F0] hover:border-[#F9840A]/50 hover:bg-white/[0.08]"
                  }`}
                >
                  <User className="h-3.5 w-3.5 text-[#F9840A]" />
                  <span>
                    {account
                      ? `${t.nav.account} (${account.name})`
                      : guestMode
                        ? t.nav.accountViewOnly
                        : t.nav.accountSignIn}
                  </span>
                </button>
              </li>
            </ul>
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between sm:hidden">
              <span className="text-[11px] uppercase tracking-wider text-[#8B8B92]">
                Theme
              </span>
              <ThemeSwitch />
            </div>
            <div className="mt-2">
              <LanguageSwitcher
                inlineMobile
                onSelectComplete={() => setOpen(false)}
              />
            </div>
          </div>
        </>
      )}
      {!pathname.startsWith("/shop") && <CartDrawer />}
    </>
  );
}
