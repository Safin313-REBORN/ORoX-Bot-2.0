import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import {
  EmotionExplorer,
  HeroRobotSection,
  OnlineOfflineSplit,
  PhoneAppPreview,
} from "@/components/home/HomeInteractive";

const FEATURES = [
  {
    icon: "😊",
    title: "Living emotions",
    desc: "Shows many emotion faces triggered by touch, shaking, and movement.",
  },
  {
    icon: "🖥️",
    title: '1.3" RGB display',
    desc: "Crisp, colorful eyes and expressive animations on a bright 1.3-inch screen.",
  },
  {
    icon: "🔊",
    title: "Plays sounds",
    desc: "Playful chirps, alerts, and expressive audio feedback.",
  },
  {
    icon: "🗣️",
    title: "Speaks your words",
    desc: "Enter words through the phone app and ORoX speaks them (v1; voice upgrade planned later).",
  },
  {
    icon: "📳",
    title: "Haptic vibration",
    desc: "Gentle tactile buzzes and purrs when you interact or get reminders.",
  },
  {
    icon: "🌤️",
    title: "Time & weather",
    desc: "Glanceable clock and weather updates right on your desk.",
  },
  {
    icon: "📱",
    title: "Phone app too",
    desc: "Works as a companion phone app for messaging, moods, and settings.",
  },
  {
    icon: "🌐",
    title: "Online & offline modes",
    desc: "Stays responsive with local emotions and timers even without Wi-Fi.",
  },
  {
    icon: "🤝",
    title: "Personal desk buddy",
    desc: "Your day-to-day assistant for focus sessions, nudges, and company.",
  },
];

const SPECS = [
  { label: "Display", value: '1.3" RGB screen' },
  { label: "Sensors & Reactions", value: "Touch, shake, and movement" },
  { label: "Audio & Haptics", value: "Built-in speaker + vibration motor" },
  { label: "Speech (v1)", value: "Speaks owner's phone input (voice upgrade planned)" },
  { label: "Modes", value: "Online & offline modes + Phone companion app" },
  { label: "Time & Weather", value: "Clock + weather display" },
  { label: "Dimensions", value: "[Placeholder — final compact desk size TBD]" },
  { label: "Battery", value: "[Placeholder — capacity & runtime TBD]" },
  { label: "Price & Ship Date", value: "[Placeholder — early pricing & batch date TBD]" },
];

export default function HomePage() {
  return (
    <div>
      <HeroRobotSection />

      {/* 9-Feature Grid */}
      <section id="features" className="mx-auto max-w-[1120px] px-5 py-16">
        <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
          Built to be your desk companion
        </h2>
        <p className="mt-2 max-w-xl text-orox-muted">
          Nine core capabilities that make ORoX more than a static gadget.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title}>
              <span className="mb-3 block text-2xl" aria-hidden="true">
                {f.icon}
              </span>
              <CardTitle>{f.title}</CardTitle>
              <CardDescription className="mt-1.5">{f.desc}</CardDescription>
            </Card>
          ))}
        </div>
      </section>

      <EmotionExplorer />
      <OnlineOfflineSplit />
      <PhoneAppPreview />

      {/* Specs Table */}
      <section id="specs" className="mx-auto max-w-[1120px] px-5 py-16">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
            Specifications
          </h2>
          <Badge variant="placeholder">Hardware v1 · Placeholders marked</Badge>
        </div>
        <p className="mt-2 text-orox-muted">
          Core v1 capabilities are locked; placeholder items will be finalized before batch production.
        </p>

        <div className="mt-6 overflow-hidden rounded-[20px] border border-orox-border bg-orox-card">
          <table className="w-full border-collapse text-left text-sm">
            <tbody>
              {SPECS.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-orox-border last:border-b-0"
                >
                  <td className="w-2/5 px-6 py-4 font-medium text-orox-text">
                    {row.label}
                  </td>
                  <td className="px-6 py-4 text-orox-muted">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section id="join" className="mx-auto max-w-[1120px] px-5 py-16">
        <div className="rounded-[28px] border border-orox-border bg-gradient-to-br from-[#1a2150] to-[#3a1a4a] px-6 py-14 text-center">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Be the first to meet ORoX
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#c7ceea]">
            Join the waitlist for launch updates, early-bird pricing, and batch
            availability.
          </p>
          <WaitlistForm compact />
        </div>
      </section>
    </div>
  );
}
