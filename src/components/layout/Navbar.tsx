"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/#story", label: "Experience" },
  { href: "/#features", label: "Features" },
  { href: "/#speak", label: "Speak" },
  { href: "/#specs", label: "Specs" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Updates" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className="fixed top-[18px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 md:gap-[34px] py-[10px] pr-[12px] pl-[24px] rounded-full bg-[#17171acc] backdrop-blur-[18px] border border-[rgba(255,255,255,0.09)] max-w-[calc(100vw-24px)]"
      >
        <Link
          href="/"
          className="font-semibold tracking-[-0.03em] text-[18px] text-[#F3F3F0] shrink-0"
        >
          OR<i className="not-italic text-[#FF5B2E]">o</i>X
        </Link>

        <ul className="hidden md:flex items-center gap-[26px] list-none text-[14px] text-[#8B8B92]">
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

        <div className="flex items-center gap-2">
          <Link
            href="/waitlist"
            className="v4-btn inline-flex items-center gap-2 px-[22px] py-[10px] rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[14px] transition-colors hover:bg-[#FF5B2E] hover:text-white whitespace-nowrap"
          >
            Join waitlist
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(255,255,255,0.09)] text-[#F3F3F0]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-x-4 top-[76px] z-50 rounded-[24px] border border-[rgba(255,255,255,0.09)] bg-[#121214] p-5 md:hidden">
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
                href="/app"
                onClick={() => setOpen(false)}
                className="block py-1.5"
              >
                Phone App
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
          </ul>
        </div>
      )}
    </>
  );
}
