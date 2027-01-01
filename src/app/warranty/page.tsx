import type { Metadata } from "next";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description: "ORoX Robotics hardware warranty and after-sales support.",
};

export default function WarrantyPage() {
  return (
    <div className="mx-auto max-w-[780px] px-5 pt-28 pb-16 space-y-5 text-sm leading-relaxed text-orox-muted">
      <h1 className="font-heading text-3xl font-bold text-orox-text">
        Warranty Policy
      </h1>
      <p>
        Every ORoX v1 hardware unit is covered against manufacturing defects in
        display, sensors, speaker, and haptic actuators for{" "}
        <strong className="text-orox-text">90 days</strong> from the date of
        delivery.
      </p>
      <p>
        <strong className="text-orox-text">What is not covered:</strong>{" "}
        Physical impact damage, liquid immersion, unauthorized hardware
        modification, or normal battery wear.
      </p>
      <p>
        For warranty support, email{" "}
        <a
          href={COMPANY_MAILTO}
          className="text-orox-text underline underline-offset-4 hover:text-[#FF5B2E] transition-colors"
        >
          {COMPANY_EMAIL}
        </a>{" "}
        with your Order ID and issue description.
      </p>
    </div>
  );
}
