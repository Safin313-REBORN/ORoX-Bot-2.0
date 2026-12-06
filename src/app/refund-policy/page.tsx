import type { Metadata } from "next";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund & Return Policy",
  description: "ORoX Robotics refund, return, and replacement policy.",
};

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-[780px] px-5 pt-28 pb-16 space-y-5 text-sm leading-relaxed text-orox-muted">
      <h1 className="font-heading text-3xl font-bold text-orox-text">
        Refund &amp; Return Policy
      </h1>
      <p>
        We want you to love your ORoX desk companion. Pre-order cancellations
        requested before dispatch are eligible for a full refund.
      </p>
      <p>
        <strong className="text-orox-text">Returns &amp; Replacements:</strong>{" "}
        [TODO: Confirm exact return window, e.g., 7 or 14 days from delivery]
        If your ORoX unit arrives damaged or defective, contact us within [TODO:
        48 hours / 7 days] with your Order ID and photos for a replacement or
        refund.
      </p>
      <p>
        To request a cancellation, return, or refund, email{" "}
        <a
          href={COMPANY_MAILTO}
          className="text-orox-text underline underline-offset-4 hover:text-[#FF5B2E] transition-colors"
        >
          {COMPANY_EMAIL}
        </a>{" "}
        with your Order ID.
      </p>
    </div>
  );
}
