"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RobotFace, type RobotMood } from "@/components/robot/RobotFace";
import { useAppContext } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const MOODS: Array<{ id: RobotMood; label: string }> = [
  { id: "idle", label: "Idle" },
  { id: "happy", label: "Happy" },
  { id: "love", label: "Love" },
  { id: "sleepy", label: "Sleepy" },
  { id: "dizzy", label: "Dizzy" },
  { id: "grumpy", label: "Grumpy" },
];

export function HeroRobotSection() {
  const { soundEnabled } = useAppContext();
  const [mood, setMood] = React.useState<RobotMood>("idle");
  const [autoCycle, setAutoCycle] = React.useState(true);

  React.useEffect(() => {
    if (!autoCycle) return;
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % MOODS.length;
      setMood(MOODS[idx].id);
    }, 2600);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const handleFaceClick = () => {
    setAutoCycle(false);
    setMood("love");
  };

  return (
    <section className="mx-auto grid max-w-[1120px] items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
      <div className="min-w-0">
        <h1 className="font-heading text-4xl font-bold leading-[1.06] text-orox-text sm:text-5xl lg:text-[56px]">
          A tiny desk buddy that actually feels.
        </h1>

        <p className="mt-5 max-w-lg text-base text-orox-muted sm:text-lg leading-relaxed">
          ORoX reacts to your touch, shaking, and movement on a 1.3-inch RGB
          display. It plays sounds, vibrates, shows time and weather, speaks
          words you type on your phone, and keeps working offline.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/waitlist">
            <Button size="lg">Join waitlist</Button>
          </Link>
          <Link href="/features">
            <Button size="lg" variant="ghost">
              Test all 9 features
            </Button>
          </Link>
        </div>

        <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-orox-border pt-6 text-sm">
          <div>
            <dt className="text-xs text-orox-muted">Display</dt>
            <dd className="mt-0.5 font-heading font-semibold text-orox-text tabular-nums">
              1.3&quot; RGB
            </dd>
          </div>
          <div>
            <dt className="text-xs text-orox-muted">Connectivity</dt>
            <dd className="mt-0.5 font-heading font-semibold text-orox-text">
              Online + Offline
            </dd>
          </div>
          <div>
            <dt className="text-xs text-orox-muted">Hardware</dt>
            <dd className="mt-0.5 font-heading font-semibold text-orox-text">
              v1 Prototype
            </dd>
          </div>
        </dl>
      </div>

      <div className="min-w-0 flex flex-col items-center rounded-2xl border border-orox-border bg-orox-card p-5 sm:p-8">
        <RobotFace
          mood={mood}
          size="lg"
          soundEnabled={soundEnabled}
          onClick={handleFaceClick}
          ariaLabel="Interactive ORoX robot face. Click to trigger love mood."
        />
        <div className="mt-6 w-full border-t border-orox-border pt-5">
          <div className="flex items-center justify-between text-xs text-orox-muted mb-3">
            <span>Tap screen for love or pick a state</span>
            <span className="tabular-nums">Render coming soon</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setAutoCycle(false);
                  setMood(m.id);
                }}
                className={cn(
                  "rounded-lg border px-2.5 py-2 text-xs font-medium transition-all active:translate-y-px cursor-pointer",
                  mood === m.id
                    ? "border-orox-accent bg-orox-accent text-orox-accent-ink font-semibold"
                    : "border-orox-border bg-orox-bg text-orox-muted hover:text-orox-text"
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DeskWorkbench() {
  const { soundEnabled } = useAppContext();
  const [mood, setMood] = React.useState<RobotMood>("happy");
  const [shaking, setShaking] = React.useState(false);
  const [phrase, setPhrase] = React.useState("Hello team, meeting in 5.");
  const [activePhrase, setActivePhrase] = React.useState(
    "Hello team, meeting in 5."
  );
  const [weather, setWeather] = React.useState({
    time: "10:42",
    temperatureC: 24,
    condition: "Partly Sunny",
    focusTimer: "25:00",
  });

  React.useEffect(() => {
    fetch("/api/weather-demo")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setWeather(data);
      })
      .catch(() => {});
  }, []);

  const triggerShake = React.useCallback(() => {
    setShaking(true);
    setMood("dizzy");
    setTimeout(() => setShaking(false), 600);
  }, []);

  React.useEffect(() => {
    let lastX = 0;
    let lastY = 0;
    let lastZ = 0;
    const onMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      const dx = Math.abs((acc.x ?? 0) - lastX);
      const dy = Math.abs((acc.y ?? 0) - lastY);
      const dz = Math.abs((acc.z ?? 0) - lastZ);
      if (dx + dy + dz > 26) triggerShake();
      lastX = acc.x ?? 0;
      lastY = acc.y ?? 0;
      lastZ = acc.z ?? 0;
    };
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [triggerShake]);

  return (
    <section className="mx-auto max-w-[1120px] px-5 py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
            Desk unit + companion phone app
          </h2>
          <p className="mt-2 max-w-xl text-orox-muted">
            Trigger reactions on the 1.3-inch screen, test shake detection, or
            type a phrase on the phone mockup to preview v1 speech output.
          </p>
        </div>
        <Link href="/app">
          <Button variant="outline">View phone app</Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: Hardware Face & Shake Controls */}
        <div className="min-w-0 flex flex-col justify-between rounded-xl border border-orox-border bg-orox-card p-5 sm:p-8">
          <div className="flex items-center justify-between border-b border-orox-border pb-4">
            <span className="font-heading text-sm font-semibold text-orox-text">
              Hardware Unit
            </span>
            <span className="text-xs text-orox-muted tabular-nums">
              State: {mood}
            </span>
          </div>

          <div className="my-8 flex justify-center">
            <motion.div
              animate={
                shaking
                  ? { x: [-10, 10, -8, 8, -4, 4, 0], rotate: [-4, 4, -3, 3, 0] }
                  : { x: 0, rotate: 0 }
              }
              transition={{ duration: 0.5 }}
            >
              <RobotFace
                mood={mood}
                size="md"
                soundEnabled={soundEnabled}
                onClick={() => setMood("love")}
              />
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(m.id)}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-medium transition-all active:translate-y-px cursor-pointer",
                  mood === m.id
                    ? "border-orox-accent bg-orox-accent text-orox-accent-ink font-semibold"
                    : "border-orox-border bg-orox-bg text-orox-muted hover:text-orox-text"
                )}
              >
                {m.label}
              </button>
            ))}
            <Button size="sm" variant="outline" onClick={triggerShake}>
              Shake unit
            </Button>
          </div>
        </div>

        {/* Right: Companion Phone App */}
        <div className="min-w-0 flex flex-col justify-between rounded-xl border border-orox-border bg-orox-card p-5 sm:p-8">
          <div className="flex items-center justify-between border-b border-orox-border pb-4">
            <span className="font-heading text-sm font-semibold text-orox-text">
              Companion App Preview
            </span>
            <span className="text-xs text-orox-muted tabular-nums">
              {weather.time} · {weather.temperatureC}°C
            </span>
          </div>

          <div className="my-6 space-y-3">
            <div className="rounded-lg border border-orox-border bg-orox-bg p-4">
              <div className="text-xs text-orox-muted">Weather &amp; Clock</div>
              <div className="mt-1 font-heading text-2xl font-bold text-orox-text tabular-nums">
                {weather.time}
              </div>
              <div className="text-xs text-orox-muted">
                {weather.condition} · {weather.temperatureC}°C
              </div>
            </div>

            <div className="rounded-lg border border-orox-border bg-orox-bg p-4">
              <div className="text-xs text-orox-muted">
                Spoken on ORoX (v1 phone input)
              </div>
              <div className="mt-1 text-sm font-medium text-orox-text">
                &ldquo;{activePhrase}&rdquo;
              </div>
            </div>

            <div className="rounded-lg border border-orox-border bg-orox-bg p-4 flex items-center justify-between">
              <span className="text-xs text-orox-muted">Focus timer</span>
              <span className="font-heading text-sm font-semibold text-orox-accent tabular-nums">
                {weather.focusTimer}
              </span>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (phrase.trim()) {
                setActivePhrase(phrase.trim());
                setMood("happy");
              }
            }}
            className="flex gap-2"
          >
            <Input
              value={phrase}
              onChange={(e) => setPhrase(e.target.value)}
              aria-label="Type a phrase for ORoX to speak"
              placeholder="Type words for ORoX to speak"
            />
            <Button type="submit" size="sm" className="shrink-0">
              Speak
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function OnlineOfflineSplit() {
  return (
    <section className="mx-auto max-w-[1120px] px-5 py-16">
      <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
        Online when you want sync. Offline when Wi-Fi drops.
      </h2>
      <p className="mt-2 max-w-xl text-orox-muted">
        Core emotions, touch, shake, haptics, and timers live on the device so
        ORoX never stops responding.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-orox-border bg-orox-card p-7">
          <div className="text-xs font-medium uppercase tracking-wider text-orox-accent">
            Online Mode
          </div>
          <h3 className="mt-2 font-heading text-xl font-bold text-orox-text">
            Connected desk assistant
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-orox-muted list-disc pl-5">
            <li>Live weather and time synchronization</li>
            <li>Phone-typed speech sent straight to ORoX speaker</li>
            <li>Companion app control and software updates</li>
          </ul>
        </div>

        <div className="rounded-xl border border-orox-border bg-orox-card p-7">
          <div className="text-xs font-medium uppercase tracking-wider text-orox-muted">
            Offline Mode
          </div>
          <h3 className="mt-2 font-heading text-xl font-bold text-orox-text">
            Autonomous desk buddy
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-orox-muted list-disc pl-5">
            <li>All emotion faces and expressive animations</li>
            <li>Touch, shake, movement sensors, sounds, and haptics</li>
            <li>Local clock and focus timers without internet</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
