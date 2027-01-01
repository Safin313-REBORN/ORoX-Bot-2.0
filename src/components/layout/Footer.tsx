"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { OroxLogo } from "@/components/ui/OroxLogo";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";
import { useT } from "@/lib/i18n";

export function Footer() {
  const { t } = useT();

  return (
    <footer className="mt-auto border-t border-[rgba(255,255,255,0.09)] bg-[#0A0A0B]/55 backdrop-blur-md pt-8 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-[28px]">
        <div className="grid gap-6 pb-7 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Link
              href="/"
              aria-label="ORoX Home"
              className="inline-flex items-center rounded-xl py-1 transition-transform hover:scale-[1.04]"
            >
              <OroxLogo variant="horizontal" height={54} />
            </Link>
            <div className="space-y-1.5">
              <p className="font-heading text-[15px] font-semibold tracking-tight text-[#F3F3F0]">
                {t.footer.taglinePrefix}{" "}
                <span className="text-[#FF5B2E]">{t.footer.taglineAccent}</span>
              </p>
              <p className="max-w-[310px] text-[13px] leading-relaxed text-[#8B8B92]">
                {t.footer.desc}
              </p>
            </div>
            <div className="pt-1 space-y-1.5 text-[13px]">
              <a
                href={COMPANY_MAILTO}
                className="inline-flex items-center gap-2 text-[#F3F3F0] hover:text-[#F9840A] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#F9840A]" />
                <span>{COMPANY_EMAIL}</span>
              </a>
              <p className="text-[12px] text-[#6E6E76]">{t.footer.inquiries}</p>
            </div>
          </div>

          <div className="space-y-3 text-[13px]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F3F0]">
              {t.footer.productHeading}
            </h3>
            <ul className="space-y-2.5 text-[#8B8B92]">
              <li>
                <Link
                  href="/shop/orox"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.shopOrox}
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.features}
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.howItWorks}
                </Link>
              </li>
              <li>
                <Link
                  href="/app"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.companionApp}
                </Link>
              </li>
              <li>
                <Link
                  href="/waitlist"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.joinWaitlist}
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.trackOrder}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-[13px]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F3F0]">
              {t.footer.companyHeading}
            </h3>
            <ul className="space-y-2.5 text-[#8B8B92]">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.aboutOrox}
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.updatesBlog}
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.faq}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.contactUs}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-[13px]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F3F0]">
              {t.footer.legalHeading}
            </h3>
            <ul className="space-y-2.5 text-[#8B8B92]">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.terms}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms#license"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.license}
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.cookies}
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.refund}
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping-policy"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.shipping}
                </Link>
              </li>
              <li>
                <Link
                  href="/warranty"
                  className="hover:text-[#F3F3F0] transition-colors"
                >
                  {t.footer.links.warranty}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.08)] py-3.5 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between text-[12px] text-[#6E6E76]">
          <p>{t.footer.copyright}</p>
          <p>
            {t.footer.architectureNote} ·{" "}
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
          className="mt-4 flex justify-center overflow-hidden select-none pointer-events-none opacity-20"
        >
          <OroxLogo
            variant="horizontal"
            height={84}
            className="max-w-[78vw] sm:max-w-[520px] h-auto"
          />
        </div>
      </div>
    </footer>
  );
}
