import { Badge } from "@/components/ui/badge";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import {
  DeskWorkbench,
  HeroRobotSection,
  OnlineOfflineSplit,
} from "@/components/home/HomeInteractive";

const CAPABILITIES = [
  {
    num: "01",
    title: "Emotion faces via touch, shake, and movement",
    desc: "Tap, nudge, or pick up ORoX to trigger expressive faces on its screen.",
  },
  {
    num: "02",
    title: "1.3-inch RGB display",
    desc: "Sharp, colorful square screen tuned for readable eyes and desk glances.",
  },
  {
    num: "03",
    title: "Built-in speaker",
    desc: "Plays playful chirps, alerts, and spoken phrases.",
  },
  {
    num: "04",
    title: "Speaks your words (v1)",
    desc: "Type what you want ORoX to say in the phone app; a full voice upgrade is planned later.",
  },
  {
    num: "05",
    title: "Haptic vibration",
    desc: "Tactile buzzes and gentle purrs reinforce touch reactions and reminders.",
  },
  {
    num: "06",
    title: "Time and weather",
    desc: "Glanceable clock and weather updates right beside your keyboard.",
  },
  {
    num: "07",
    title: "Works as a phone app too",
    desc: "Pair with your hardware unit or use the companion app on its own.",
  },
  {
    num: "08",
    title: "Online and offline modes",
    desc: "Keeps running emotions, sensors, haptics, and timers even without Wi-Fi.",
  },
  {
    num: "09",
    title: "Personal desk buddy and daily assistant",
    desc: "Focus timers, gentle nudges, and company through your workday.",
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

      {/* Asymmetric 2-Column Capability Ledger */}
      <section id="features" className="mx-auto max-w-[1120px] px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
              Nine capabilities. Built for a real desk.
            </h2>
            <p className="mt-3 text-base text-orox-muted leading-relaxed">
              Every hardware component in ORoX v1 serves a direct daily
              interaction: visual expression, sound, tactile haptics, and
              offline reliability.
            </p>
          </div>

          <div className="min-w-0 divide-y divide-orox-border rounded-xl border border-orox-border bg-orox-card">
            {CAPABILITIES.map((item) => (
              <div
                key={item.num}
                className="flex flex-col gap-1.5 p-5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="font-heading text-xs font-semibold text-orox-accent tabular-nums shrink-0">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-orox-text">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-orox-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DeskWorkbench />
      <OnlineOfflineSplit />

      {/* Specs Table */}
      <section id="specs" className="mx-auto max-w-[1120px] px-5 py-16">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
            Hardware Specifications
          </h2>
          <Badge variant="placeholder">v1 · Placeholders marked</Badge>
        </div>
        <p className="mt-2 text-orox-muted">
          Core v1 features are locked; placeholder items will be confirmed
          before batch production.
        </p>

        <div className="mt-6 overflow-hidden rounded-xl border border-orox-border bg-orox-card">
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
                  <td className="px-6 py-4 text-orox-muted tabular-nums">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section id="join" className="mx-auto max-w-[1120px] px-5 py-16">
        <div className="rounded-2xl border border-orox-border bg-orox-card px-6 py-14 text-center">
          <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
            Be the first to meet ORoX
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-orox-muted">
            Join the waitlist for launch updates, early-bird pricing, and batch
            availability.
          </p>
          <WaitlistForm compact />
        </div>
      </section>
    </div>
  );
}
