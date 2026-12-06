import type { Metadata } from "next";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & License",
  description:
    "Terms of Service, hardware/software licensing, and intellectual property for the ORoX website and waitlist.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[780px] px-5 pt-28 pb-16 space-y-8 text-sm leading-relaxed text-orox-muted">
      <div className="space-y-3">
        <h1 className="font-heading text-3xl font-bold text-orox-text">
          Terms of Service &amp; License
        </h1>
        <p>
          By accessing the ORoX website, you agree to use it for lawful purposes.
          Product specifications, pricing, battery figures, dimensions, and ship
          dates marked as placeholders are subject to change prior to general
          availability.
        </p>
        <p>
          Joining the waitlist does not create a binding purchase obligation and
          does not require payment.
        </p>
      </div>

      <section id="license" className="space-y-3 border-t border-orox-border pt-6">
        <h2 className="font-heading text-xl font-semibold text-orox-text">
          Hardware &amp; Software License
        </h2>
        <p>
          &copy; 2026 ORoX Robotics. The ORoX name, logo, industrial design,
          character expressions, and companion firmware are proprietary works of
          ORoX Robotics. You may not reproduce, redistribute, or resell ORoX
          hardware designs, brand assets, or firmware binaries without prior
          written permission.
        </p>
        <p>
          All open-source third-party libraries used in the ORoX web platform
          and companion software remain licensed under their respective MIT,
          Apache-2.0, or BSD licenses.
        </p>
      </section>

      <section className="space-y-2 border-t border-orox-border pt-6">
        <h2 className="font-heading text-xl font-semibold text-orox-text">
          Contact &amp; Licensing Inquiries
        </h2>
        <p>
          For licensing, partnerships, or any other details, email us at{" "}
          <a
            href={COMPANY_MAILTO}
            className="text-orox-text underline underline-offset-4 hover:text-[#FF5B2E] transition-colors"
          >
            {COMPANY_EMAIL}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
