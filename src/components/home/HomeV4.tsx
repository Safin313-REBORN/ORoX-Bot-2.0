"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Robot, type RobotMood, type RobotView } from "@/components/robot/Robot";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { StrokeCheckbox } from "@/components/ui/StrokeCheckbox";
import { useRobotStore } from "@/store/robotStore";
import { buzz, chirp } from "@/lib/sound";

const STORY_STEPS = [
  {
    num: "01 · Touch",
    title: "A tap lights it up.",
    desc: "Every touch gets a reaction. No two moods feel the same.",
    mood: "happy" as RobotMood,
    anim: "bump",
  },
  {
    num: "02 · Hold",
    title: "Hold it. It purrs.",
    desc: "Soft haptic vibration you can feel in your palm.",
    mood: "love" as RobotMood,
    anim: "purr",
  },
  {
    num: "03 · Shake",
    title: "Shake it. It spins.",
    desc: "Motion sensing turns movement into emotion.",
    mood: "dizzy" as RobotMood,
    anim: "wob",
  },
  {
    num: "04 · Rest",
    title: "Ignore it. It sleeps.",
    desc: "Leave it alone and it drifts off, until you are back.",
    mood: "sleepy" as RobotMood,
    anim: "",
  },
];

const BENTO_MODES = {
  on: ["Live weather", "Phone speech", "Updates"],
  off: ["All emotions", "Clock and timers", "Touch and vibration"],
};

export function HomeV4() {
  const { mood, view, sound, setMood } = useRobotStore();

  // Hero auto-cycling mood & face demo
  React.useEffect(() => {
    const cycle: RobotMood[] = ["idle", "happy", "love", "wink", "sleepy"];
    let idx = 0;
    const id = window.setInterval(() => {
      idx = (idx + 1) % cycle.length;
      setMood(cycle[idx]);
    }, 2800);
    return () => window.clearInterval(id);
  }, [setMood]);

  // Mobile devicemotion > 28 -> dizzy
  React.useEffect(() => {
    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity;
      if (!a) return;
      if (Math.hypot(a.x || 0, a.y || 0, a.z || 0) > 28) {
        setMood("dizzy");
        setTimeout(() => setMood("idle"), 2400);
      }
    };
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [setMood]);

  // Hero spotlight
  const heroRef = React.useRef<HTMLElement>(null);
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  // Scroll progress, marquee, and pinned story
  const pgRef = React.useRef<HTMLDivElement>(null);
  const mq1Ref = React.useRef<HTMLDivElement>(null);
  const mq2Ref = React.useRef<HTMLDivElement>(null);
  const storyRef = React.useRef<HTMLElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const storyBodyRef = React.useRef<HTMLDivElement>(null);
  const [storyIndex, setStoryIndex] = React.useState(0);
  const lastStoryIndexRef = React.useRef(-1);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (pgRef.current) {
        pgRef.current.style.transform = `scaleX(${y / maxScroll})`;
      }
      if (!reduce) {
        if (mq1Ref.current) {
          mq1Ref.current.style.transform = `translateX(${-y * 0.35}px)`;
        }
        if (mq2Ref.current) {
          mq2Ref.current.style.transform = `translateX(${-1700 + y * 0.35}px)`;
        }
      }
      const story = storyRef.current;
      if (story) {
        const p = Math.max(
          0,
          Math.min(
            0.999,
            (y - story.offsetTop) / (story.offsetHeight - window.innerHeight)
          )
        );
        const idx = Math.floor(p * 4);
        if (barRef.current) barRef.current.style.height = `${p * 100}%`;
        if (storyBodyRef.current) {
          storyBodyRef.current.style.setProperty("--sr", `${(p - 0.5) * 14}deg`);
        }
        if (idx !== lastStoryIndexRef.current) {
          lastStoryIndexRef.current = idx;
          setStoryIndex(idx);
          chirp([700, 300, 200, 150][idx], 0.2, "sine", sound);
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [sound]);

  // IntersectionObserver for .rv fade-ups
  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("in");
            io.unobserve(el);
            if (el.classList.contains("bento-tile")) {
              const delay = parseFloat(el.style.getPropertyValue("--d") || "0");
              setTimeout(() => {
                el.classList.remove("rv", "in");
                el.classList.add("in-done");
              }, 1300 + delay * 1000);
            }
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Bento live demos
  const [bentoMood, setBentoMood] = React.useState<RobotMood>("happy");
  React.useEffect(() => {
    const list: RobotMood[] = [
      "happy",
      "love",
      "dizzy",
      "sleepy",
      "angry",
      "wink",
    ];
    let i = 0;
    const t = setInterval(() => {
      i = (i + 1) % list.length;
      setBentoMood(list[i]);
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const [typedQuote, setTypedQuote] = React.useState("");
  React.useEffect(() => {
    const full = "“Hello team, we start in five minutes.”";
    let i = 0;
    const t = setInterval(() => {
      i = (i + 1) % (full.length + 14);
      setTypedQuote(full.slice(0, i));
    }, 90);
    return () => clearInterval(t);
  }, []);

  const [bentoView, setBentoView] = React.useState<RobotView>("clock");
  React.useEffect(() => {
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setBentoView(n % 2 === 0 ? "clock" : "weather");
    }, 2200);
    return () => clearInterval(t);
  }, []);

  const [bentoMode, setBentoMode] = React.useState<"on" | "off">("on");
  const [checkedTodos, setCheckedTodos] = React.useState<Record<string, boolean>>({
    "Stand up and stretch": false,
    "Drink some water": true,
    "Focus session · 25:00": false,
  });

  // Tile spotlight + tilt
  const handleTilePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches && !reduce;
    if (fine && el.classList.contains("in-done")) {
      el.style.transform = `perspective(900px) rotateX(${-py * 5}deg) rotateY(${
        px * 5
      }deg)`;
    }
  };
  const handleTilePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  };

  // Speak section
  const [speakInput, setSpeakInput] = React.useState(
    "Meeting starts in five minutes."
  );
  const [speakMood, setSpeakMood] = React.useState<RobotMood>("idle");

  const handleSpeakSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = speakInput.trim();
    if (!t) return;
    setSpeakMood("talk");
    const done = () => setSpeakMood("happy");
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(t);
      u.onend = done;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } else {
      setTimeout(done, t.length * 70);
    }
    setTimeout(() => {
      setSpeakMood((prev) => (prev === "happy" ? "idle" : prev));
    }, t.length * 90 + 2500);
    buzz(30);
  };

  // Waitlist form (inline in #join)
  const [waitlistEmail, setWaitlistEmail] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");
  const [waitlistMsg, setWaitlistMsg] = React.useState<string | null>(null);
  const [waitlistBusy, setWaitlistBusy] = React.useState(false);

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistBusy(true);
    setWaitlistMsg(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: waitlistEmail, website: honeypot }),
      });
      const data = await res.json();
      if (!res.ok) {
        setWaitlistMsg(data.error || "Please enter a valid email.");
      } else {
        setWaitlistMsg(data.message || "Thank you. ORoX says hi.");
        if (data.status === "created") setWaitlistEmail("");
      }
    } catch {
      setWaitlistMsg("Network error. Please try again.");
    } finally {
      setWaitlistBusy(false);
    }
  };

  const activeStep = STORY_STEPS[storyIndex] ?? STORY_STEPS[0];

  return (
    <>
      {/* 2px orange scroll progress bar */}
      <div
        ref={pgRef}
        id="pg"
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF5B2E] origin-left scale-x-0 z-[60]"
      />

      {/* HERO */}
      <header
        ref={heroRef}
        id="hero"
        onPointerMove={handleHeroPointerMove}
        className="relative min-h-screen flex items-center justify-center pt-[84px] pb-[28px] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(640px circle at var(--mx, 50%) var(--my, 35%), rgba(255,115,0,0.08), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-[1140px] w-full px-[24px] flex flex-col items-center text-center relative">
          {/* Centered Auto-Moving Robot with Animated Side Panels */}
          <div className="relative grid w-full items-center justify-items-center select-none md:grid-cols-[1fr_auto_1fr] md:gap-6">
            {/* Left Side Animated Telemetry */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.6 },
                x: { duration: 0.7, delay: 0.6 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="hidden md:flex flex-col items-end gap-3 justify-self-end text-right"
            >
              <div className="w-[205px] rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#121214]/75 p-3.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.32)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#26E0C7]">
                    Haptics · Live
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#26E0C7] animate-ping" />
                </div>
                <div className="mt-2.5 flex items-end justify-end gap-1 h-6">
                  {[0.45, 0.9, 0.6, 1, 0.7, 0.85, 0.4].map((h, idx) => (
                    <motion.span
                      key={idx}
                      animate={{ scaleY: [h, Math.min(1, h + 0.35), 0.35, h] }}
                      transition={{
                        duration: 1.4 + idx * 0.15,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{ transformOrigin: "bottom" }}
                      className="w-1.5 h-full rounded-full bg-gradient-to-t from-[#FF5B2E] to-[#26E0C7]"
                    />
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-[#8B8B92]">
                  Touch &amp; shake reactive
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#121214]/75 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#26E0C7]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F3F3F0]">
                  100% Offline Ready
                </span>
              </div>
            </motion.div>

            <div className="relative grid place-items-center py-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[300px] w-[360px] rounded-full bg-[#FF7300]/12 blur-[85px]"
              />
              <div id="hero-robot-drop">
                <Robot
                  mood={mood}
                  view={view}
                  size="lg"
                  className="!w-[min(470px,88vw)]"
                  interactive
                  soundEnabled={sound}
                  dataCursor="Poke"
                  onMoodChange={setMood}
                />
              </div>
            </div>

            {/* Right Side Animated Mood & Spec Telemetry */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0, y: [0, 7, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.7 },
                x: { duration: 0.7, delay: 0.7 },
                y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="hidden md:flex flex-col items-start gap-3 justify-self-start text-left"
            >
              <div className="w-[205px] rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#121214]/75 p-3.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.32)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF7B00]">
                    Mood Engine
                  </span>
                  <span className="rounded-full bg-[#FF5B2E]/15 px-2 py-0.5 font-mono text-[10px] uppercase text-[#FF7B00]">
                    {mood}
                  </span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{ x: ["-40%", "100%"] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                    className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF7B00] to-transparent"
                  />
                </div>
                <p className="mt-2 text-[11px] text-[#8B8B92]">
                  Auto-cycling expressions
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#121214]/75 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5B2E]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F3F3F0]">
                  1.3″ RGB · Speech
                </span>
              </div>
            </motion.div>
          </div>

          {/* Professional Centered Typography Below Robot */}
          <div id="hl" className="mt-[26px] flex flex-col items-center">
            <p
              className="mono fi mb-[12px] inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] px-3.5 py-1 text-[11px]"
              style={{ "--d": "0.5s" } as React.CSSProperties}
            >
              Desk companion · Version 1
            </p>
            <h1 className="text-[clamp(46px,6.2vw,84px)] font-semibold tracking-[-0.045em] leading-[0.98]">
              <span className="wd">
                <i style={{ "--d": "0.7s" } as React.CSSProperties}>Your</i>
              </span>{" "}
              <span className="wd">
                <i style={{ "--d": "0.78s" } as React.CSSProperties}>desk,</i>
              </span>{" "}
              <span className="wd text-[#FF5B2E]">
                <i style={{ "--d": "0.9s" } as React.CSSProperties}>alive.</i>
              </span>
            </h1>

            <p
              className="fi my-[12px] mb-[18px] max-w-[540px] text-[#8B8B92] text-[15px] leading-relaxed font-normal"
              style={{ "--d": "1.1s" } as React.CSSProperties}
            >
              ORoX reacts to touch, shakes and movement with expressive faces.
              It tells the time and weather, speaks for you and keeps you
              company, online or offline.
            </p>

            <div
              className="fi flex justify-center gap-[12px] flex-wrap"
              style={{ "--d": "1.25s" } as React.CSSProperties}
            >
              <a
                href="#join"
                className="v4-btn inline-flex items-center gap-2 px-[22px] py-[10px] rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[14px] transition-colors hover:bg-[#FF5B2E] hover:text-white"
              >
                Get early access
              </a>
              <a
                href="#story"
                className="v4-btn inline-flex items-center gap-2 px-[22px] py-[10px] rounded-full border border-[rgba(255,255,255,0.12)] text-[#F3F3F0] font-medium text-[14px] transition-colors hover:bg-[rgba(255,255,255,0.07)]"
              >
                See it react
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* MARQUEE */}
      <div className="overflow-hidden py-[30px] grid gap-[6px]" aria-hidden="true">
        <div
          ref={mq1Ref}
          className="mq-outline whitespace-nowrap text-[clamp(60px,9vw,130px)] font-semibold tracking-[-0.05em] leading-none will-change-transform"
        >
          Touch<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Shake<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Speak<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Buzz<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Glow<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Touch<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Shake<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Speak<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Buzz<b className="text-[#FF5B2E] font-normal mx-[0.3em]" style={{ WebkitTextStroke: 0 }}>●</b>
          Glow
        </div>
        <div
          ref={mq2Ref}
          className="whitespace-nowrap text-[clamp(60px,9vw,130px)] font-semibold tracking-[-0.05em] leading-none text-[#F3F3F0] will-change-transform"
        >
          Play<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Remind<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Online<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Offline<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Play<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Remind<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Online<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Offline<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Play<b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
          Remind
        </div>
      </div>

      {/* PINNED STORY (250vh) */}
      <section ref={storyRef} id="story" className="relative h-[250vh]">
        <div className="sticky top-0 h-screen flex items-center pt-16">
          <div className="mx-auto max-w-[1160px] w-full px-[24px] grid grid-cols-1 lg:grid-cols-2 gap-[28px] lg:gap-[56px] items-center">
            <div className="relative pl-[24px] lg:pl-[30px] order-2 lg:order-1">
              <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[rgba(255,255,255,0.09)]" />
              <div
                ref={barRef}
                className="absolute left-0 top-0 w-[1px] bg-[#FF5B2E] h-0"
              />
              {/* Compact step indicator pills on mobile/tablet */}
              <div className="mb-4 flex flex-wrap gap-1.5 lg:hidden">
                {STORY_STEPS.map((s, i) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setStoryIndex(i)}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                      storyIndex === i
                        ? "bg-[#FF5B2E] text-white"
                        : "border border-[rgba(255,255,255,0.12)] text-[#8B8B92]"
                    }`}
                  >
                    {s.num}
                  </button>
                ))}
              </div>
              {STORY_STEPS.map((step, i) => (
                <div
                  key={step.num}
                  onClick={() => setStoryIndex(i)}
                  className={`py-[10px] lg:py-[14px] transition-all duration-500 cursor-pointer ${
                    storyIndex === i
                      ? "opacity-100 translate-x-0"
                      : "hidden lg:block opacity-30 hover:opacity-60 -translate-x-2"
                  }`}
                >
                  <span className="mono">{step.num}</span>
                  <h3 className="text-[32px] lg:text-[clamp(32px,4.2vw,54px)] font-medium tracking-[-0.045em] leading-none my-[8px]">
                    {step.title}
                  </h3>
                  <p className="text-[#8B8B92] max-w-[380px]">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="relative grid justify-items-center order-1 lg:order-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[240px] w-[280px] rounded-full bg-[#FF7300]/10 blur-[75px]"
              />
              <Robot
                mood={activeStep.mood}
                size="lg"
                className={`!w-[min(320px,74vw)] lg:!w-[min(420px,42vw)] ${activeStep.anim}`}
                bodyRef={storyBodyRef}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9-TILE BENTO GRID */}
      <section id="features" className="py-[90px]">
        <div className="mx-auto max-w-[1200px] px-[28px]">
          <p className="mono rv">Nine things in one</p>
          <h2 className="rv text-[clamp(38px,5.6vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
            Small body.
            <br />
            Big personality.
          </h2>
          <p className="rv text-[#8B8B92] max-w-[460px] font-light text-[18px]">
            Hover and tap the tiles. Everything here is live.
          </p>

          <div className="mt-[56px] grid grid-cols-2 lg:grid-cols-4 auto-rows-[240px] gap-[14px]">
            {/* 01 Living emotions */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv col-span-2 row-span-2 relative overflow-hidden flex flex-col justify-between"
              style={{ "--d": "0s" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2 shrink-0">
                <span className="mono">01</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,115,0,0.3)] bg-[rgba(255,115,0,0.08)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#FF7B00]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF7B00] animate-pulse" />
                  {bentoMood}
                </span>
              </div>

              <div className="relative flex-1 flex items-center justify-center min-h-0 py-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-36 w-36 rounded-full blur-3xl opacity-25 transition-colors duration-500"
                  style={{
                    background:
                      bentoMood === "dizzy"
                        ? "#9db4ff"
                        : bentoMood === "love"
                        ? "#ff6f7d"
                        : "#ff7300",
                  }}
                />
                <div className="transition-transform duration-500 hover:scale-[1.03]">
                  <Robot
                    mood={bentoMood}
                    size="sm"
                    className="!w-[185px] sm:!w-[215px]"
                    showBody
                    interactive
                    soundEnabled={sound}
                    onMoodChange={setBentoMood}
                  />
                </div>
              </div>

              <div className="space-y-2.5 shrink-0 relative z-10">
                <div className="flex flex-wrap gap-1.5">
                  {(["happy", "love", "dizzy", "sleepy", "wink"] as RobotMood[]).map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setBentoMood(m);
                          chirp(480 + Math.random() * 240, 0.1, "sine", sound);
                        }}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                          bentoMood === m
                            ? "bg-[#FF5B2E] text-white shadow-[0_2px_10px_rgba(255,91,46,0.35)]"
                            : "border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] text-[#8B8B92] hover:border-[rgba(255,255,255,0.25)] hover:text-[#F3F3F0]"
                        }`}
                      >
                        {m === "love" ? "purr" : m}
                      </button>
                    )
                  )}
                </div>
                <div>
                  <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                    Living emotions
                  </h3>
                  <p className="text-[14px] text-[#8B8B92]">
                    Touch, shake and movement trigger dozens of faces.
                  </p>
                </div>
              </div>
            </div>

            {/* 02 1.3" RGB display */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv flex flex-col justify-between"
              style={{ "--d": "0.07s" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <span className="mono">02</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#26E0C7]">
                  65K RGB
                </span>
              </div>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="w-full rounded-2xl border border-[#FF7300]/45 bg-[#090A0E] p-2.5 shadow-[0_0_24px_rgba(255,115,0,0.15)]">
                  <div className="grid grid-cols-6 gap-1.5">
                    {[
                      "#FF5B2E",
                      "#FFD23F",
                      "#26E0C7",
                      "#3A86FF",
                      "#A64BFF",
                      "#FF4D8D",
                      "#FF7B00",
                      "#2FD27A",
                      "#26E0C7",
                      "#6C7BFF",
                      "#FF4D8D",
                      "#FFD23F",
                    ].map((hex, i) => (
                      <motion.span
                        key={i}
                        animate={{
                          opacity: [0.35, 1, 0.45],
                          scale: [0.86, 1.08, 0.9],
                        }}
                        transition={{
                          duration: 1.8,
                          delay: (i % 6) * 0.14 + Math.floor(i / 6) * 0.25,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="h-4 rounded-md block"
                        style={{
                          backgroundColor: hex,
                          boxShadow: `0 0 10px ${hex}66`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  1.3″ RGB display
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  Vivid colour, tiny footprint.
                </p>
              </div>
            </div>

            {/* 03 Sound */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv"
              style={{ "--d": "0.14s" } as React.CSSProperties}
            >
              <span className="mono">03</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="flex items-center gap-[4px] h-[70px]">
                  {Array.from({ length: 18 }, (_, i) => (
                    <i
                      key={i}
                      className="w-[5px] h-[8px] bg-[#F3F3F0] rounded-[9px]"
                      style={{
                        animation: `waveBar ${0.6 + (i % 5) * 0.12}s ease-in-out ${
                          i * 0.07
                        }s infinite alternate`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  Sound
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  Chirps, tones and a voice.
                </p>
              </div>
            </div>

            {/* 04 Speaks for you */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv col-span-2 lg:col-span-2"
              style={{ "--d": "0.21s" } as React.CSSProperties}
            >
              <span className="mono">04</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="text-[22px] sm:text-[24px] font-medium tracking-[-0.03em] leading-[1.15]">
                  {typedQuote}
                  <span className="text-[#FF5B2E] animate-pulse">|</span>
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  Speaks for you
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  Type on your phone. ORoX says it.
                </p>
              </div>
            </div>

            {/* 05 Vibration */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv"
              style={{ "--d": "0.28s" } as React.CSSProperties}
            >
              <span className="mono">05</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="relative w-[90px] h-[90px]">
                  <i
                    className="absolute inset-0 border-[1.5px] border-[#FF5B2E] rounded-full"
                    style={{ animation: "pulseRing 1.6s infinite" }}
                  />
                  <i
                    className="absolute inset-0 border-[1.5px] border-[#FF5B2E] rounded-full"
                    style={{ animation: "pulseRing 1.6s 0.5s infinite" }}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  Vibration
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  A purr, a nudge, a reminder.
                </p>
              </div>
            </div>

            {/* 06 Time and weather */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv"
              style={{ "--d": "0.35s" } as React.CSSProperties}
            >
              <span className="mono">06</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <Robot
                  view={bentoView}
                  size="sm"
                  showBody={false}
                  className="!w-[104px]"
                />
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  Time and weather
                </h3>
                <p className="text-[14px] text-[#8B8B92]">Always glanceable.</p>
              </div>
            </div>

            {/* 07 Phone app */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv lg:row-span-2"
              style={{ "--d": "0.42s" } as React.CSSProperties}
            >
              <span className="mono">07</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="w-[150px] border-[5px] border-[#2a2a2e] rounded-[26px] py-[16px] px-[10px] bg-[#0c0c0e] grid gap-[7px] text-[11px]">
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>Mood</span>
                    <b>Happy</b>
                  </div>
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>Speak</span>
                    <u className="w-[26px] h-[14px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[10px] after:h-[10px] after:rounded-full after:bg-white" />
                  </div>
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>Focus</span>
                    <b>25:00</b>
                  </div>
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>Sync</span>
                    <u className="w-[26px] h-[14px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[10px] after:h-[10px] after:rounded-full after:bg-white" />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  Phone app
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  Control it from your pocket.
                </p>
              </div>
            </div>

            {/* 08 Online and offline */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv lg:row-span-2"
              style={{ "--d": "0.49s" } as React.CSSProperties}
            >
              <span className="mono">08</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2 w-full">
                <div className="w-full">
                  <div className="flex bg-[#1b1b1e] rounded-full p-[3px] mb-[12px]">
                    <button
                      type="button"
                      onClick={() => {
                        setBentoMode("on");
                        chirp(700, 0.12, "sine", sound);
                      }}
                      className={`flex-1 py-[8px] px-[14px] rounded-full text-[13px] transition-colors cursor-pointer ${
                        bentoMode === "on"
                          ? "bg-[#F3F3F0] text-[#0A0A0B]"
                          : "text-[#8B8B92]"
                      }`}
                    >
                      Online
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBentoMode("off");
                        chirp(400, 0.12, "sine", sound);
                      }}
                      className={`flex-1 py-[8px] px-[14px] rounded-full text-[13px] transition-colors cursor-pointer ${
                        bentoMode === "off"
                          ? "bg-[#F3F3F0] text-[#0A0A0B]"
                          : "text-[#8B8B92]"
                      }`}
                    >
                      Offline
                    </button>
                  </div>
                  <ul className="grid gap-[6px] text-[13px] w-full list-none">
                    {BENTO_MODES[bentoMode].map((item, idx) => (
                      <li
                        key={`${bentoMode}-${item}`}
                        className="bg-[#1b1b1e] py-[9px] px-[14px] rounded-[10px]"
                        style={{
                          animation: `slideUpItem 0.4s ${idx * 0.1}s backwards`,
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  Online and offline
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  Never a brick when Wi-Fi drops.
                </p>
              </div>
            </div>

            {/* 09 Desk buddy */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv col-span-2 lg:col-span-2 gap-3 !h-auto min-h-[260px]"
              style={{ "--d": "0.56s" } as React.CSSProperties}
            >
              <span className="mono">09</span>
              <div className="w-full my-1">
                <ul className="grid gap-[6px] text-[13px] w-full list-none">
                  {[
                    "Stand up and stretch",
                    "Drink some water",
                    "Focus session · 25:00",
                  ].map((todo, idx) => (
                    <li
                      key={todo}
                      className="bg-[#1b1b1e] py-[7px] px-[12px] rounded-[10px]"
                      style={{
                        animation: `slideUpItem 0.6s ${idx * 0.2}s backwards`,
                      }}
                    >
                      <StrokeCheckbox
                        label={todo}
                        size="1rem"
                        checked={Boolean(checkedTodos[todo])}
                        onChange={(next) => {
                          setCheckedTodos((prev) => ({ ...prev, [todo]: next }));
                          chirp(next ? 700 : 450, 0.1, "sine", sound);
                        }}
                        labelClassName="text-[13px] font-normal"
                      />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  Desk buddy
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  Nudges, timers and daily company.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPEAK DEMO */}
      <section id="speak" className="pt-[20px] pb-[130px]">
        <div className="mx-auto max-w-[1200px] px-[28px]">
          <div className="rv grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[60px] items-center bg-[#121214] border border-[rgba(255,255,255,0.09)] rounded-[36px] p-[28px] lg:p-[64px]">
            <div>
              <p className="mono">Speech from your phone</p>
              <h2 className="text-[clamp(38px,5.6vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
                Type it.
                <br />
                ORoX says it.
              </h2>
              <p className="text-[#8B8B92] max-w-[460px] font-light text-[18px]">
                Send words from the app and ORoX speaks them aloud. Voice input
                arrives in the next version.
              </p>
              <form
                onSubmit={handleSpeakSubmit}
                className="flex gap-[10px] mt-[30px] flex-wrap"
              >
                <input
                  value={speakInput}
                  onChange={(e) => setSpeakInput(e.target.value)}
                  aria-label="Message"
                  className="flex-1 min-w-[210px] py-[14px] px-[22px] rounded-full border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] text-[#F3F3F0] outline-none focus:border-[rgba(255,255,255,0.3)]"
                />
                <button
                  type="submit"
                  className="v4-btn inline-flex items-center gap-2 px-[22px] py-[11px] rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[14px] transition-colors hover:bg-[#FF5B2E] hover:text-white"
                >
                  Speak
                </button>
              </form>
            </div>

            <div className="grid justify-items-center">
              <Robot mood={speakMood} size="md" showTorso />
            </div>
          </div>
        </div>
      </section>

      {/* SPECIFICATIONS */}
      <section id="specs" className="pt-[20px] pb-[56px]">
        <div className="mx-auto max-w-[1200px] px-[28px]">
          <p className="mono rv">Specifications</p>
          <h2 className="rv text-[clamp(38px,5.6vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
            The essentials.
          </h2>
          <div className="rv mt-[40px] border-t border-[rgba(255,255,255,0.09)]">
            {[
              ["Display", "1.3″ RGB"],
              ["Interaction", "Touch, shake and motion"],
              ["Feedback", "Speaker and haptic vibration"],
              [
                "Connectivity",
                "IoT with phone app · online and offline modes",
              ],
              ["Voice", "Speaks phone input · upgrade planned"],
              ["Battery · size · price", "To be announced"],
            ].map(([label, val]) => (
              <div
                key={label}
                className="grid grid-cols-1 lg:grid-cols-[220px_1fr] py-[20px] border-b border-[rgba(255,255,255,0.09)] transition-all duration-300 hover:pl-[16px] hover:bg-[rgba(255,255,255,0.02)]"
              >
                <span className="mono">{label}</span>
                <span
                  className={`text-[18px] ${
                    val === "To be announced" ? "text-[#8B8B92]" : ""
                  }`}
                >
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="join" className="py-[64px] text-center">
        <div className="mx-auto max-w-[1200px] px-[28px] rv">
          <p className="mono">Early access</p>
          <h2 className="text-[clamp(38px,5.6vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
            Meet it first.
          </h2>
          <p className="text-[#8B8B92] max-w-[460px] mx-auto font-light text-[18px]">
            Launch news and early pricing, straight to your inbox.
          </p>

          <form
            onSubmit={handleWaitlistSubmit}
            className="flex justify-center gap-[10px] mt-[34px] flex-wrap"
          >
            {/* Honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
            />
            <input
              type="email"
              required
              placeholder="your@email.com"
              aria-label="Email"
              value={waitlistEmail}
              onChange={(e) => setWaitlistEmail(e.target.value)}
              className="flex-[0_1_340px] min-w-[210px] py-[14px] px-[22px] rounded-full border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] text-[#F3F3F0] outline-none focus:border-[rgba(255,255,255,0.3)]"
            />
            <button
              type="submit"
              disabled={waitlistBusy}
              className="v4-btn inline-flex items-center gap-2 px-[22px] py-[11px] rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[14px] transition-colors hover:bg-[#FF5B2E] hover:text-white disabled:opacity-50"
            >
              {waitlistBusy ? (
                <NewtonsCradleLoader size={20} color="currentColor" label="Joining waitlist" />
              ) : (
                "Join waitlist"
              )}
            </button>
          </form>

          {waitlistMsg && (
            <p role="status" className="mt-4 text-sm text-[#F6EFD9]">
              {waitlistMsg}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
