"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Smartphone, Sparkles, Wifi, WifiOff } from "lucide-react";
import { RobotFace, type RobotMood } from "@/components/robot/RobotFace";
import { useAppContext } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const MOODS: Array<{ id: RobotMood; label: string; emoji: string }> = [
  { id: "idle", label: "Idle", emoji: "😐" },
  { id: "happy", label: "Happy", emoji: "😊" },
  { id: "love", label: "Love", emoji: "😍" },
  { id: "sleepy", label: "Sleepy", emoji: "😴" },
  { id: "dizzy", label: "Dizzy", emoji: "😵" },
  { id: "grumpy", label: "Grumpy", emoji: "😠" },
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
    }, 2400);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const handleFaceClick = () => {
    setAutoCycle(false);
    setMood("love");
  };

  return (
    <section className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 py-14 md:grid-cols-[1.15fr_1fr] md:py-20">
      <div>
        <Badge variant="mint" className="mb-5">
          <Sparkles className="h-3.5 w-3.5" />
          v1 Hardware &amp; Companion App
        </Badge>

        <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-orox-text sm:text-5xl lg:text-6xl">
          A tiny desk buddy that{" "}
          <span className="bg-gradient-to-r from-[#26E0C7] via-[#6C7BFF] to-[#FF6BD6] bg-clip-text text-transparent">
            actually feels.
          </span>
        </h1>

        <p className="mt-5 max-w-lg text-base text-orox-muted sm:text-lg">
          ORoX reacts to your touch, shaking, and movement on a vivid 1.3-inch
          RGB display—plays sounds, vibrates, shows time &amp; weather, speaks
          your phone messages, and works online or offline.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/waitlist">
            <Button size="lg">Get early access</Button>
          </Link>
          <Link href="/features">
            <Button size="lg" variant="ghost">
              Explore all 9 features
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <RobotFace
          mood={mood}
          size="lg"
          soundEnabled={soundEnabled}
          onClick={handleFaceClick}
          ariaLabel="Interactive ORoX robot face. Click to trigger love mood."
        />
        <p className="mt-3 text-xs text-orox-muted">
          Click ORoX for love · Interactive concept (final product render coming soon)
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setAutoCycle(false);
                setMood(m.id);
              }}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                mood === m.id
                  ? "border-[#26E0C7] bg-[#26E0C7]/10 text-[#26E0C7]"
                  : "border-orox-border bg-orox-card text-orox-muted hover:text-orox-text"
              )}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EmotionExplorer() {
  const { soundEnabled } = useAppContext();
  const [mood, setMood] = React.useState<RobotMood>("happy");
  const [shaking, setShaking] = React.useState(false);

  const triggerShake = React.useCallback(() => {
    setShaking(true);
    setMood("dizzy");
    setTimeout(() => setShaking(false), 650);
  }, []);

  // Listen for DeviceMotion on mobile devices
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
      if (dx + dy + dz > 26) {
        triggerShake();
      }
      lastX = acc.x ?? 0;
      lastY = acc.y ?? 0;
      lastZ = acc.z ?? 0;
    };
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [triggerShake]);

  return (
    <section className="mx-auto max-w-[1120px] px-5 py-16">
      <div className="rounded-[24px] border border-orox-border bg-orox-card p-6 sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <Badge variant="indigo" className="mb-3">
              Emotion Explorer
            </Badge>
            <h2 className="font-heading text-3xl font-bold text-orox-text">
              Test every mood on the 1.3&quot; screen
            </h2>
            <p className="mt-3 text-sm text-orox-muted leading-relaxed">
              Tap a mood below or hit &ldquo;Shake me&rdquo; (also responds to
              physical phone shake on mobile) to see how ORoX reacts to touch
              and movement.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                    mood === m.id
                      ? "border-[#26E0C7] bg-[#26E0C7]/15 text-[#26E0C7]"
                      : "border-orox-border bg-orox-bg text-orox-muted hover:text-orox-text"
                  )}
                >
                  {m.emoji} {m.label}
                </button>
              ))}
              <Button variant="outline" size="sm" onClick={triggerShake}>
                <Smartphone className="h-4 w-4 text-[#FF6BD6]" />
                Shake me
              </Button>
            </div>
          </div>

          <div className="flex justify-center">
            <motion.div
              animate={
                shaking
                  ? { x: [-10, 10, -8, 8, -4, 4, 0], rotate: [-4, 4, -3, 3, 0] }
                  : { x: 0, rotate: 0 }
              }
              transition={{ duration: 0.55 }}
            >
              <RobotFace
                mood={mood}
                size="md"
                soundEnabled={soundEnabled}
                onClick={() => setMood("love")}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhoneAppPreview() {
  const [weather, setWeather] = React.useState({
    time: "10:42",
    temperatureC: 24,
    condition: "Partly Sunny",
    city: "Desk Mode",
    mood: "Happy",
    sampleSpeech: "Hello team, meeting in 5.",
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

  return (
    <section className="mx-auto max-w-[1120px] px-5 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Badge variant="pink" className="mb-3">
            Companion Phone App
          </Badge>
          <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
            ORoX in your pocket
          </h2>
          <p className="mt-3 text-base text-orox-muted">
            Type what you want ORoX to say on your phone and ORoX speaks it out
            loud. Pick moods, glance at time and weather, and run focus timers—or
            use the app as a companion even away from your desk.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/app">
              <Button>Explore the App</Button>
            </Link>
            <Link href="/waitlist">
              <Button variant="ghost">Get early access</Button>
            </Link>
          </div>
        </div>

        <div className="mx-auto w-[250px] rounded-[36px] border-[8px] border-[#1d2238] bg-[#0f1220] p-4 shadow-2xl">
          <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-orox-border" />
          <div className="text-center font-heading text-3xl font-bold text-white">
            {weather.time}
          </div>
          <div className="mt-1 text-center text-xs text-orox-muted">
            ☀️ {weather.temperatureC}°C · {weather.condition}
          </div>
          <div className="mt-4 space-y-2.5">
            <div className="rounded-xl bg-orox-card p-3 text-xs text-orox-muted border border-orox-border">
              🗣️ &ldquo;{weather.sampleSpeech}&rdquo;
            </div>
            <div className="rounded-xl bg-orox-card p-3 text-xs text-orox-muted border border-orox-border">
              😊 Mood: <span className="text-[#26E0C7]">{weather.mood}</span>
            </div>
            <div className="rounded-xl bg-orox-card p-3 text-xs text-orox-muted border border-orox-border">
              ⏰ Focus timer: {weather.focusTimer}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OnlineOfflineSplit() {
  return (
    <section className="mx-auto max-w-[1120px] px-5 py-16">
      <h2 className="font-heading text-3xl font-bold text-orox-text sm:text-4xl">
        Online or offline. Always alive.
      </h2>
      <p className="mt-2 max-w-xl text-orox-muted">
        ORoX never turns into a paperweight when Wi-Fi drops.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-[24px] border border-orox-border bg-gradient-to-br from-[#1a2150] to-[#141826] p-8">
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#6C7BFF]">
            <Wifi className="h-4 w-4" /> Online Mode
          </div>
          <h3 className="font-heading text-xl font-bold text-white">
            Connected companion
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-[#9AA3C7] list-disc pl-5">
            <li>Live weather and time synchronization</li>
            <li>Phone-typed speech and remote app control</li>
            <li>Day-to-day assistant reminders and updates</li>
          </ul>
        </div>

        <div className="rounded-[24px] border border-orox-border bg-gradient-to-br from-[#10302e] to-[#141826] p-8">
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#26E0C7]">
            <WifiOff className="h-4 w-4" /> Offline Mode
          </div>
          <h3 className="font-heading text-xl font-bold text-white">
            Zero-internet desk buddy
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-[#9AA3C7] list-disc pl-5">
            <li>All expressive emotion faces and reactions</li>
            <li>Touch, shake, and movement sensors + haptics</li>
            <li>Local clock, sound effects, and focus timers</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
