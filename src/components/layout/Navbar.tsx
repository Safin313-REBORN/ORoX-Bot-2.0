"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppContext } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/app", label: "App" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Updates" },
  { href: "/faq", label: "FAQ" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, soundEnabled, toggleSound } = useAppContext();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-orox-border backdrop-blur-md"
      style={{ backgroundColor: "var(--orox-nav-bg)" }}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5">
        <Link
          href="/"
          className="font-heading text-2xl font-extrabold tracking-tight text-orox-text"
        >
          OR<span className="text-[#26E0C7]">o</span>X
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-orox-text",
                pathname === link.href ? "text-[#26E0C7]" : "text-orox-muted"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute robot chirps" : "Enable robot chirps"}
            title={soundEnabled ? "Robot chirps on" : "Robot chirps off"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-orox-border bg-orox-card text-orox-muted transition-colors hover:border-[#26E0C7] hover:text-orox-text cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#26E0C7]" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-orox-border bg-orox-card text-orox-muted transition-colors hover:border-[#6C7BFF] hover:text-orox-text cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link href="/waitlist" className="hidden sm:inline-flex">
            <Button size="sm">Join waitlist</Button>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-orox-border bg-orox-card text-orox-text md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-orox-border bg-orox-bg px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-orox-card text-[#26E0C7]"
                    : "text-orox-muted hover:bg-orox-card hover:text-orox-text"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/waitlist" onClick={() => setMobileOpen(false)}>
              <Button className="w-full mt-1">Join waitlist</Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
