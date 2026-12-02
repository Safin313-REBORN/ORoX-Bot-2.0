import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for the ORoX website and waitlist.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[780px] px-5 py-14 space-y-5 text-sm leading-relaxed text-orox-muted">
      <h1 className="font-heading text-3xl font-bold text-orox-text">
        Terms of Service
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
  );
}
