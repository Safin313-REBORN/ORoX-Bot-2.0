import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { OroxLogo } from "@/components/ui/OroxLogo";
import { AboutManualSection } from "@/components/about/AboutManualSection";

export const metadata: Metadata = {
  title: "About & Story",
  description:
    "The story behind ORoX, our founder note, and our roadmap from v1 to future voice upgrades.",
};

const ROADMAP = [
  {
    phase: "v1 — Launch",
    badge: "Current Focus",
    desc: "1.3-inch RGB display, expressive emotions via touch/shake/movement, sounds, haptics, time & weather, phone-typed speech, companion app, and online/offline modes.",
  },
  {
    phase: "v1.x — Voice Upgrade",
    badge: "Planned",
    desc: "Upgrading beyond phone-typed speech to richer interactive voice capabilities.",
  },
  {
    phase: "Future — Ecosystem",
    badge: "Exploring",
    desc: "Expanded assistant routines, community emotion packs, and deeper desk integrations.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-5 pt-24 sm:pt-28 pb-16">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge variant="indigo" className="mb-3">
            Our Story
          </Badge>
          <h1 className="font-heading text-3xl font-bold text-orox-text sm:text-5xl">
            Why we built ORoX
          </h1>
          <p className="mt-4 max-w-2xl text-base text-orox-muted leading-relaxed">
            ORoX started with a simple observation: we spend hours every day next
            to screens and gadgets that never acknowledge us unless we tap them for
            work. We wanted a tiny desk buddy that actually feels—one that reacts
            to a gentle tap, purrs with haptics, and keeps working even when Wi-Fi
            goes away.
          </p>
        </div>
        <div className="shrink-0 self-center sm:self-start rounded-[20px] border border-orox-border bg-orox-card p-6 shadow-sm">
          <OroxLogo variant="stacked" height={150} alt="ORoX Bot Brand Mark" />
        </div>
      </div>

      <figure className="mt-10 overflow-hidden rounded-[20px] sm:rounded-[24px] border border-orox-border bg-orox-card shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/images/about-orox-desk.jpg"
            alt="Two ORoX desk companion robots side by side on a wooden desk showing sleepy and curious orange glowing eyes"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1080px"
            className="object-cover"
          />
        </div>
        <figcaption className="flex flex-col gap-1 border-t border-orox-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="text-xs sm:text-[13px] text-orox-muted">
            ORoX v1 — Built to bring warmth and quiet personality to your desk.
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6E76]">
            MATTE CHARCOAL · 1.3″ RGB
          </span>
        </figcaption>
      </figure>

      <div className="mt-10 rounded-[24px] border border-orox-border bg-orox-card p-6 sm:p-8">
        <h2 className="font-heading text-xl font-bold text-orox-text">
          Founder Note
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-orox-muted">
          &ldquo;We designed ORoX v1 around reliability and charm first.
          Instead of shipping a fragile cloud-only toy, we built core emotions,
          sensors, haptics, and timers right into the device—and paired it with
          a clean phone app so it&apos;s genuinely useful every day.&rdquo;
        </p>
      </div>

      <h2 className="mt-14 font-heading text-3xl font-bold text-orox-text">
        Product Roadmap
      </h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {ROADMAP.map((item) => (
          <Card key={item.phase}>
            <Badge variant="mint" className="mb-3">
              {item.badge}
            </Badge>
            <CardTitle>{item.phase}</CardTitle>
            <CardDescription className="mt-2">{item.desc}</CardDescription>
          </Card>
        ))}
      </div>

      <AboutManualSection />
    </div>
  );
}
