import type { Metadata } from "next";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: "ORoX Robotics shipping timelines, delivery zones, and fees.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="mx-auto max-w-[780px] px-5 pt-28 pb-16 space-y-5 text-sm leading-relaxed text-orox-muted">
      <h1 className="font-heading text-3xl font-bold text-orox-text">
        Shipping &amp; Delivery Policy
      </h1>
      <p>
        ORoX v1 is currently in Batch 01 pre-order. Once dispatched, orders are
        delivered across Bangladesh and selected international destinations.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong className="text-orox-text">Inside Dhaka:</strong> [TODO: add
          estimated delivery days, e.g. 2–3 business days, and delivery fee in
          BDT]
        </li>
        <li>
          <strong className="text-orox-text">Outside Dhaka (Bangladesh):</strong>{" "}
          [TODO: add estimated delivery days, e.g. 3–5 business days, and
          courier fee in BDT]
        </li>
        <li>
          <strong className="text-orox-text">International:</strong> [TODO: add
          carrier and estimated transit time]
        </li>
      </ul>
      <p>
        Questions about your shipment? Email{" "}
        <a
          href={COMPANY_MAILTO}
          className="text-orox-text underline underline-offset-4 hover:text-[#FF5B2E] transition-colors"
        >
          {COMPANY_EMAIL}
        </a>
        .
      </p>
    </div>
  );
}
