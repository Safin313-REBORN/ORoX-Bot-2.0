import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cloud, Cpu, Smartphone, WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "See how ORoX works in 3 simple steps and how its online/offline architecture keeps your desk buddy responsive.",
};

const STEPS = [
  {
    step: "01",
    title: "Place it on your desk",
    desc: "Set ORoX next to your monitor or keyboard. Its 1.3-inch RGB display wakes up immediately with local emotions, touch, and shake reactions.",
  },
  {
    step: "02",
    title: "Connect your phone",
    desc: "Pair with the ORoX companion phone app to sync time & weather, customize moods, and type messages for ORoX to speak out loud.",
  },
  {
    step: "03",
    title: "Live with it—online or off",
    desc: "Use focus timers, daily reminders, and expressive reactions all day. If Wi-Fi drops, ORoX seamlessly switches to offline mode.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 py-14">
      <Badge variant="indigo" className="mb-3">
        3-Step Setup
      </Badge>
      <h1 className="font-heading text-4xl font-bold text-orox-text sm:text-5xl">
        Simple to start. Built to stay reliable.
      </h1>
      <p className="mt-3 max-w-2xl text-base text-orox-muted">
        From unboxing to daily companionship, ORoX pairs hardware sensors with a
        clean phone app and resilient offline fallback.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map((s) => (
          <Card key={s.step}>
            <span className="font-heading text-3xl font-bold text-[#26E0C7]">
              {s.step}
            </span>
            <CardTitle className="mt-3">{s.title}</CardTitle>
            <CardDescription className="mt-2">{s.desc}</CardDescription>
          </Card>
        ))}
      </div>

      {/* Architecture Diagram */}
      <section className="mt-16 rounded-[24px] border border-orox-border bg-orox-card p-6 sm:p-10">
        <h2 className="font-heading text-2xl font-bold text-orox-text sm:text-3xl">
          System Architecture: Online &amp; Offline Paths
        </h2>
        <p className="mt-2 text-sm text-orox-muted">
          Core personality and sensors run directly on-device so ORoX never
          depends on a constant cloud connection.
        </p>

        <div className="mt-8 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <div className="rounded-2xl border border-[#26E0C7]/40 bg-orox-bg p-5 text-center">
            <Cpu className="mx-auto mb-2 h-7 w-7 text-[#26E0C7]" />
            <h3 className="font-heading font-semibold text-orox-text">
              ORoX Hardware
            </h3>
            <p className="mt-1 text-xs text-orox-muted">
              1.3&quot; RGB screen, touch/shake sensors, speaker, haptics
            </p>
          </div>

          <ArrowRight className="mx-auto hidden h-5 w-5 text-orox-muted md:block" />

          <div className="rounded-2xl border border-[#6C7BFF]/40 bg-orox-bg p-5 text-center">
            <Smartphone className="mx-auto mb-2 h-7 w-7 text-[#6C7BFF]" />
            <h3 className="font-heading font-semibold text-orox-text">
              Phone App
            </h3>
            <p className="mt-1 text-xs text-orox-muted">
              Send speech text, pick moods, manage timers &amp; settings
            </p>
          </div>

          <ArrowRight className="mx-auto hidden h-5 w-5 text-orox-muted md:block" />

          <div className="rounded-2xl border border-[#FF6BD6]/40 bg-orox-bg p-5 text-center">
            <Cloud className="mx-auto mb-2 h-7 w-7 text-[#FF6BD6]" />
            <h3 className="font-heading font-semibold text-orox-text">
              Cloud Sync (Online)
            </h3>
            <p className="mt-1 text-xs text-orox-muted">
              Weather updates, time sync, and future voice upgrades
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-orox-border bg-orox-bg p-4 text-sm text-orox-muted">
          <WifiOff className="h-5 w-5 shrink-0 text-[#26E0C7]" />
          <span>
            <strong className="text-orox-text">Offline Path:</strong> When
            disconnected from Wi-Fi or the phone, ORoX continues running all
            emotion faces, touch/shake responses, sounds, haptics, and local
            clock/timers directly on-device.
          </span>
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/waitlist">
          <Button size="lg">Join the waitlist</Button>
        </Link>
        <Link href="/features">
          <Button size="lg" variant="ghost">
            Try interactive demos
          </Button>
        </Link>
      </div>
    </div>
  );
}
