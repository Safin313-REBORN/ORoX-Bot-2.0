import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/ContactForm";
import { GithubButton } from "@/components/ui/GithubButton";
import { SocialButtons } from "@/components/ui/SocialButtons";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the ORoX team for product questions, partnerships, or press inquiries.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pt-28 pb-16">
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div>
          <Badge variant="pink" className="mb-3">
            Contact Us
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-orox-text sm:text-5xl">
            Say hello to the ORoX team.
          </h1>
          <p className="mt-4 text-base text-orox-muted leading-relaxed">
            Have questions about ORoX v1, hardware partnerships, press, or any
            other details? Send us a message or mail us directly and we&apos;ll
            reply soon.
          </p>

          <div className="mt-8 space-y-4 text-sm text-orox-muted">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#26E0C7]" />
              <a
                href={COMPANY_MAILTO}
                className="text-orox-text hover:text-[#26E0C7] transition-colors"
              >
                {COMPANY_EMAIL}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-[#6C7BFF]" />
              <span>@orox.bot (Instagram) · @oroxrobot (X / GitHub)</span>
            </div>
            <div className="pt-2 space-y-4">
              <SocialButtons />
              <GithubButton
                href="https://github.com/oroxrobot"
                label="GitHub @oroxrobot"
              />
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-orox-border bg-orox-card p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
