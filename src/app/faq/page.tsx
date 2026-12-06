import type { Metadata } from "next";
import Link from "next/link";
import { Accordion, type AccordionItemData } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COMPANY_EMAIL, COMPANY_MAILTO } from "@/config/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about ORoX offline mode, privacy, battery, companion app platforms, updates, and warranty.",
};

const FAQ_ITEMS: AccordionItemData[] = [
  {
    id: "offline",
    question: "Does ORoX work without Wi-Fi (offline mode)?",
    answer:
      "Yes! ORoX is built with both online and offline modes. Without internet, it continues showing all emotion faces, reacting to touch, shaking, and movement, playing sounds, vibrating, and running local clock and focus timers.",
  },
  {
    id: "privacy",
    question: "How does ORoX handle privacy?",
    answer:
      "In v1, ORoX speaks words you explicitly enter in the phone app—it does not continuously stream or record your room audio. Offline mode keeps your daily desk interactions completely local.",
  },
  {
    id: "battery",
    question: "What is the battery life and size?",
    answer:
      "[Placeholder] Final battery capacity, runtime, and exact physical dimensions are being finalized during hardware validation and will be published before pre-orders open.",
  },
  {
    id: "platforms",
    question: "Which phone platforms will the ORoX app support?",
    answer:
      "The ORoX companion app is planned for both iOS (App Store) and Android (Google Play). Store listings are marked Coming soon.",
  },
  {
    id: "updates",
    question: "Will ORoX receive updates after v1?",
    answer:
      "Yes. Online mode supports software updates, and we have a voice upgrade planned after v1 to expand how ORoX speaks and interacts.",
  },
  {
    id: "warranty",
    question: "What warranty and pricing will ORoX have?",
    answer:
      "[Placeholder] Launch pricing, batch ship dates, and regional warranty terms will be announced to waitlist members first.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 pt-28 pb-16">
      <Badge variant="mint" className="mb-3">
        FAQ
      </Badge>
      <h1 className="font-heading text-4xl font-bold text-orox-text sm:text-5xl">
        Questions &amp; Answers
      </h1>
      <p className="mt-3 text-base text-orox-muted">
        Everything you need to know about ORoX v1 hardware, offline mode, and
        companion app.
      </p>

      <div className="mt-8">
        <Accordion items={FAQ_ITEMS} />
      </div>

      <div className="mt-10 rounded-[20px] border border-orox-border bg-orox-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading text-lg font-semibold text-orox-text">
            Still have a question?
          </h2>
          <p className="text-sm text-orox-muted">
            Send us a message or mail us at{" "}
            <a
              href={COMPANY_MAILTO}
              className="text-orox-text underline underline-offset-4 hover:text-[#26E0C7] transition-colors"
            >
              {COMPANY_EMAIL}
            </a>{" "}
            for any details.
          </p>
        </div>
        <Link href="/contact">
          <Button variant="outline">Contact us</Button>
        </Link>
      </div>
    </div>
  );
}
