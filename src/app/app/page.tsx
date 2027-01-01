import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Companion Phone App",
  description:
    "Control ORoX from your phone, send text for ORoX to speak, and use ORoX as a standalone pocket companion.",
};

const APP_FEATURES = [
  {
    title: "Type-to-Speak (v1)",
    desc: "Type any message on your phone and ORoX speaks it out loud on your desk. A full natural voice upgrade is planned for a future release.",
  },
  {
    title: "Mood & Face Picker",
    desc: "Switch ORoX's 1.3-inch RGB expression remotely or trigger a surprise emotion for someone nearby.",
  },
  {
    title: "Standalone Pocket Mode",
    desc: "ORoX works as a phone app too—carry your desk buddy's clock, mood widgets, and focus timers wherever you go.",
  },
  {
    title: "Time, Weather & Reminders",
    desc: "Configure your city weather feed, daily nudges, and focus intervals in seconds.",
  },
];

export default function AppPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pt-28 pb-16">
      <Badge variant="pink" className="mb-3">
        ORoX Companion App
      </Badge>
      <h1 className="font-heading text-4xl font-bold text-orox-text sm:text-5xl">
        ORoX on your desk, and in your pocket.
      </h1>
      <p className="mt-3 max-w-2xl text-base text-orox-muted">
        The ORoX phone app pairs with your hardware desk buddy and also works
        independently on your phone.
      </p>

      {/* Direct Download & Store Badges */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="/downloads/ORoX.apk"
          download="ORoX.apk"
          className="inline-flex items-center gap-2.5 rounded-lg bg-[#FF5B2E] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(255,91,46,0.3)] transition-all hover:bg-[#ff7448] hover:-translate-y-[1px]"
        >
          <Download className="h-4 w-4" />
          <span>Download Android App (APK · 1 MB)</span>
        </a>
        <div className="inline-flex items-center gap-2 rounded-lg border border-orox-border bg-orox-card px-4 py-2.5 text-sm text-orox-muted">
          <span>iOS App Store</span>
          <Badge variant="placeholder">Coming soon</Badge>
        </div>
        <div className="inline-flex items-center gap-2 rounded-lg border border-orox-border bg-orox-card px-4 py-2.5 text-sm text-orox-muted">
          <span>Google Play</span>
          <Badge variant="placeholder">Coming soon</Badge>
        </div>
      </div>

      {/* Screen Mockups */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Speak Screen",
            time: "10:42",
            highlight: "“Good morning! Ready to focus?”",
            sub: "Sent to ORoX speaker",
          },
          {
            title: "Mood Studio",
            time: "10:43",
            highlight: "Current Mood: Love",
            sub: "1.3\" RGB screen synced",
          },
          {
            title: "Daily Assistant",
            time: "10:45",
            highlight: "Focus Session · 25:00",
            sub: "Haptic nudge enabled",
          },
        ].map((screen) => (
          <div
            key={screen.title}
            className="rounded-[28px] border border-orox-border bg-[#0f1220] p-6 text-center"
          >
            <p className="text-xs font-medium text-[#26E0C7]">{screen.title}</p>
            <div className="mt-3 font-heading text-3xl font-bold text-white">
              {screen.time}
            </div>
            <div className="mt-4 rounded-xl border border-orox-border bg-orox-card p-3 text-sm text-orox-text">
              {screen.highlight}
            </div>
            <p className="mt-3 text-xs text-orox-muted">{screen.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {APP_FEATURES.map((f) => (
          <Card key={f.title}>
            <CardTitle>{f.title}</CardTitle>
            <CardDescription className="mt-2">{f.desc}</CardDescription>
          </Card>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <a href="/downloads/ORoX.apk" download="ORoX.apk">
          <Button size="lg">
            <Download className="h-4 w-4" />
            <span>Download ORoX App (APK)</span>
          </Button>
        </a>
        <Link href="/shop/orox">
          <Button variant="outline" size="lg">
            Shop ORoX Hardware
          </Button>
        </Link>
      </div>
    </div>
  );
}
