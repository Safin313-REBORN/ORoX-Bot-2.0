import Link from "next/link";
import { Mail } from "lucide-react";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[rgba(255,255,255,0.09)] bg-[#0A0A0B]/55 backdrop-blur-md pt-8 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-[28px]">
        <div className="grid gap-6 pb-7 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Link
              href="/"
              aria-label="ORoX Home"
              className="inline-flex items-center rounded-xl bg-[#F3F3F0] px-3.5 py-2 transition-transform hover:scale-[1.02]"
            >
              <img
                src="/images/orox-logo-horizontal.png"
                alt="ORoX"
                width={108}
                height={60}
                className="h-[34px] w-auto object-contain"
              />
            </Link>
            <div className="space-y-1.5">
              <p className="font-heading text-[15px] font-semibold tracking-tight text-[#F3F3F0]">
                Your desk,{" "}
                <span className="bg-gradient-to-r from-[#26E0C7] to-[#FF5B2E] bg-clip-text text-transparent">
                  alive.
                </span>
              </p>
              <p className="max-w-[310px] text-[13px] leading-relaxed text-[#8B8B92]">
                Tactile companion hardware with a 1.3″ RGB display, living
                emotions, haptic feedback, and offline-first privacy.
              </p>
            </div>
            <div className="pt-1 space-y-1.5 text-[13px]">
              <a
                href={COMPANY_MAILTO}
                className="inline-flex items-center gap-2 text-[#F3F3F0] hover:text-[#26E0C7] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#26E0C7]" />
                <span>{COMPANY_EMAIL}</span>
              </a>
              <p className="text-[12px] text-[#6E6E76]">
                Support, press, and hardware inquiries · @oroxrobot
              </p>
            </div>
          </div>

          <div className="space-y-3 text-[13px]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F3F0]">
              Product
            </h3>
            <ul className="space-y-2.5 text-[#8B8B92]">
              <li>
                <Link href="/shop/orox" className="hover:text-[#F3F3F0] transition-colors">
                  Shop ORoX v1
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#F3F3F0] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#F3F3F0] transition-colors">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/app" className="hover:text-[#F3F3F0] transition-colors">
                  Companion App
                </Link>
              </li>
              <li>
                <Link href="/waitlist" className="hover:text-[#F3F3F0] transition-colors">
                  Join Waitlist
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#F3F3F0] transition-colors">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-[13px]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F3F0]">
              Company
            </h3>
            <ul className="space-y-2.5 text-[#8B8B92]">
              <li>
                <Link href="/about" className="hover:text-[#F3F3F0] transition-colors">
                  About ORoX
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#F3F3F0] transition-colors">
                  Updates &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#F3F3F0] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F3F3F0] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-[13px]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F3F0]">
              Legal &amp; License
            </h3>
            <ul className="space-y-2.5 text-[#8B8B92]">
              <li>
                <Link href="/privacy" className="hover:text-[#F3F3F0] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F3F3F0] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/terms#license" className="hover:text-[#F3F3F0] transition-colors">
                  Hardware &amp; Software License
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-[#F3F3F0] transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#F3F3F0] transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#F3F3F0] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-[#F3F3F0] transition-colors">
                  Warranty Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.08)] py-3.5 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between text-[12px] text-[#6E6E76]">
          <p>© 2026 ORoX Robotics. All rights reserved.</p>
          <p>
            ORoX v1 Hardware &amp; Firmware License · Offline-First Architecture ·{" "}
            <a
              href={COMPANY_MAILTO}
              className="text-[#8B8B92] hover:text-[#F3F3F0] transition-colors"
            >
              {COMPANY_EMAIL}
            </a>
          </p>
        </div>

        <div
          aria-hidden="true"
          className="font-mono font-bold text-[clamp(64px,13vw,160px)] tracking-[0.06em] leading-[0.85] mt-2 text-[rgba(255,255,255,0.10)] translate-y-[8%] text-center select-none"
        >
          ORoX
        </div>
      </div>
    </footer>
  );
}
