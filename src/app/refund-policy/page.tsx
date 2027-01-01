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
        <strong className="text-orox-text">No Returns:</strong> All sales are
        final once dispatched. We do not accept returns or exchanges after
        delivery.
      </p>
      <p>
        <strong className="text-orox-text">90-Day Warranty:</strong> Every ORoX
        v1 unit includes a 90-day warranty covering manufacturing defects from
        the date of delivery.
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
