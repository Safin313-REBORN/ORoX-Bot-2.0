import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { WaitlistForm } from "@/components/forms/WaitlistForm";

export const metadata: Metadata = {
  title: "Pre-order & Waitlist",
  description:
    "Join the ORoX waitlist for early-bird pricing, hardware updates, and batch availability.",
};

export default function WaitlistPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pt-28 pb-16">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <Badge variant="mint" className="mb-3">
            Early Access Waitlist
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-orox-text sm:text-5xl">
            Reserve your spot for ORoX v1.
          </h1>
          <p className="mt-4 text-base text-orox-muted leading-relaxed">
            We&apos;re preparing our first production batch. Join the waitlist
            to receive launch updates, early pricing, and companion app beta
            invites.
          </p>

          <div className="mt-8 space-y-3 rounded-[20px] border border-orox-border bg-orox-card p-6 text-sm text-orox-muted">
            <p>
              <strong className="text-orox-text">Estimated price:</strong>{" "}
              [Placeholder: TBD before pre-order opens]
            </p>
            <p>
              <strong className="text-orox-text">Estimated ship date:</strong>{" "}
              [Placeholder: Batch 1 timeline TBD]
            </p>
            <p>
              <strong className="text-orox-text">No spam guarantee:</strong>{" "}
              Only milestone updates and your invite when ready.
            </p>
          </div>
        </div>

        <div className="rounded-[24px] border border-orox-border bg-orox-card p-6 sm:p-8">
          <WaitlistForm />
        </div>
      </div>
    </div>
  );
}
