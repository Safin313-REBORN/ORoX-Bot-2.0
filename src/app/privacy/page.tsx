import type { Metadata } from "next";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "ORoX privacy policy for website waitlist and contact forms.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[780px] px-5 py-14 space-y-5 text-sm leading-relaxed text-orox-muted">
      <h1 className="font-heading text-3xl font-bold text-orox-text">
        Privacy Policy
      </h1>
      <p>
        ORoX respects your privacy. When you join our waitlist or submit a
        contact form, we collect only the information you provide (such as your
        name, email address, country, and message) to respond to your inquiry or
        notify you about ORoX launch milestones.
      </p>
      <p>
        We do not sell your personal data. You may request deletion of your
        waitlist or contact data at any time by emailing{" "}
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
