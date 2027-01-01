"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Robot, type RobotMood, type RobotView } from "@/components/robot/Robot";
import { Robot3D, type Mood } from "@/components/robot/Robot3DClient";
import { HeroRobotStage } from "@/components/home/HeroRobotStageClient";
import { DayStorySection } from "@/components/home/DayStorySection";
import { ShowcaseSection } from "@/components/home/ShowcaseSection";
import { AnatomySection } from "@/components/home/AnatomySection";
import { NewtonsCradleLoader } from "@/components/ui/NewtonsCradleLoader";
import { StrokeCheckbox } from "@/components/ui/StrokeCheckbox";
import { useRobotStore } from "@/store/robotStore";
import { buzz, chirp } from "@/lib/sound";
import { useT } from "@/lib/i18n";

export function HomeV4() {
  const { mood, sound, setMood } = useRobotStore();
  const { t, meta } = useT();

  // Hero auto-cycling mood & face demo
  React.useEffect(() => {
    const cycle: RobotMood[] = ["idle", "happy", "love", "wink"];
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
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver for .rv fade-ups
  React.useEffect(() => {
    const revealEl = (el: HTMLElement) => {
      el.classList.add("in");
      if (el.classList.contains("bento-tile")) {
        const delay = parseFloat(el.style.getPropertyValue("--d") || "0");
        setTimeout(() => {
          el.classList.remove("rv", "in");
          el.classList.add("in-done");
        }, 1300 + delay * 1000);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            revealEl(el);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.01, rootMargin: "160px 0px 160px 0px" }
    );
    document.querySelectorAll(".rv").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 160 && rect.bottom > -160) {
        revealEl(el as HTMLElement);
      } else {
        io.observe(el);
      }
    });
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
    const full = t.bento.tiles.speak.typedQuote;
    let i = 0;
    setTypedQuote("");
    const timer = setInterval(() => {
      i = (i + 1) % (full.length + 14);
      setTypedQuote(full.slice(0, i));
    }, 90);
    return () => clearInterval(timer);
  }, [t.bento.tiles.speak.typedQuote]);

  const [bentoView, setBentoView] = React.useState<RobotView>("clock");
  React.useEffect(() => {
    let n = 0;
    const timer = setInterval(() => {
      n += 1;
      setBentoView(n % 2 === 0 ? "clock" : "weather");
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const [bentoMode, setBentoMode] = React.useState<"on" | "off">("on");
  const [checkedTodos, setCheckedTodos] = React.useState<
    Record<"stretch" | "water" | "focus", boolean>
  >({
    stretch: false,
    water: true,
    focus: false,
  });

  const bentoModes = React.useMemo(
    () => ({
      on: t.bento.tiles.modes.onlineItems,
      off: t.bento.tiles.modes.offlineItems,
    }),
    [t.bento.tiles.modes.onlineItems, t.bento.tiles.modes.offlineItems]
  );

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
      el.style.transform = `perspective(900px) rotateX(${-py * 5}deg) rotateY(${px * 5
        }deg)`;
    }
  };
  const handleTilePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  };

  // Speak section
  const [speakInput, setSpeakInput] = React.useState(t.speak.defaultMessage);
  const [speakTouched, setSpeakTouched] = React.useState(false);
  const [speakMood, setSpeakMood] = React.useState<RobotMood>("idle");
  const [speakingText, setSpeakingText] = React.useState<string | null>(null);
  const speakTimersRef = React.useRef<number[]>([]);

  React.useEffect(() => {
    if (!speakTouched) {
      setSpeakInput(t.speak.defaultMessage);
    }
  }, [speakTouched, t.speak.defaultMessage]);

  const handleSpeakSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = speakInput.trim();
    if (!text) return;

    speakTimersRef.current.forEach((id) => window.clearTimeout(id));
    speakTimersRef.current = [];

    setSpeakMood("talk");
    setSpeakingText(text);

    const minDurationMs = Math.max(2000, Math.min(7000, text.length * 75));
    const startedAt = Date.now();

    const finishSpeaking = () => {
      const elapsed = Date.now() - startedAt;
      const waitMs = Math.max(0, minDurationMs - elapsed);
      const t1 = window.setTimeout(() => {
        setSpeakMood("happy");
        setSpeakingText(null);
        const t2 = window.setTimeout(() => {
          setSpeakMood("idle");
        }, 1800);
        speakTimersRef.current.push(t2);
      }, waitMs);
      speakTimersRef.current.push(t1);
    };

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = meta.speechLang;
        u.onend = finishSpeaking;
        u.onerror = finishSpeaking;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      } catch {
        finishSpeaking();
      }
      // Safety fallback in case speechSynthesis neither fires onend nor onerror
      const safety = window.setTimeout(finishSpeaking, minDurationMs + 1500);
      speakTimersRef.current.push(safety);
    } else {
      finishSpeaking();
    }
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
        setWaitlistMsg(data.error || t.waitlist.invalidEmail);
      } else {
        setWaitlistMsg(data.message || t.waitlist.successFallback);
        if (data.status === "created") setWaitlistEmail("");
      }
    } catch {
      setWaitlistMsg(t.waitlist.networkError);
    } finally {
      setWaitlistBusy(false);
    }
  };

  const titlePrefixWords = t.hero.titlePrefix.split(/\s+/).filter(Boolean);
  const moodLabel = (m: RobotMood) => {
    if (m === "love") return t.bento.moods.purr;
    return t.bento.moods[m as keyof typeof t.bento.moods] ?? m;
  };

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
        className="relative min-h-[100svh] flex items-center justify-center pt-[78px] sm:pt-[84px] pb-[44px] sm:pb-[64px] lg:pb-[28px] overflow-hidden"
      >
        <div className="mx-auto w-full px-5 sm:px-[24px] flex flex-col items-center text-center relative">
          {/* Centered Auto-Moving Robot Squad */}
          <div className="relative flex w-full min-w-0 flex-col items-center select-none">
            <div className="relative flex w-full min-w-0 items-center justify-center py-1">
              <div id="hero-robot-drop" className="relative w-full min-w-0 overflow-hidden h-[210px] sm:h-[340px] lg:h-[510px]">
                <HeroRobotStage
                  mood={mood as Mood}
                  onMood={(m) => setMood(m as RobotMood)}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* Centered Typography Below Robot */}
          <div id="hl" className="w-full max-w-[680px] mt-[16px] sm:mt-[20px] flex flex-col items-center">
            <p
              className="mono fi mb-[12px] inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] px-3.5 py-1 text-[11px]"
              style={{ "--d": "0.5s" } as React.CSSProperties}
            >
              {t.hero.badge}
            </p>
            <h1 className="text-[clamp(34px,9.2vw,84px)] font-semibold tracking-[-0.045em] leading-[0.98]">
              {titlePrefixWords.map((word, idx) => (
                <React.Fragment key={idx}>
                  <span className="wd">
                    <i style={{ "--d": `${0.7 + idx * 0.08}s` } as React.CSSProperties}>
                      {word}
                    </i>
                  </span>{" "}
                </React.Fragment>
              ))}
              <span className="wd text-[#FF5B2E]">
                <i style={{ "--d": "0.9s" } as React.CSSProperties}>
                  {t.hero.titleAccent}
                </i>
              </span>
            </h1>

            <p
              className="fi my-[12px] mb-[18px] max-w-[330px] sm:max-w-[540px] text-[#8B8B92] text-[14px] sm:text-[15px] leading-relaxed font-normal"
              style={{ "--d": "1.1s" } as React.CSSProperties}
            >
              {t.hero.subtitle}
            </p>

            <div
              className="fi flex justify-center gap-[10px] sm:gap-[12px] flex-wrap"
              style={{ "--d": "1.25s" } as React.CSSProperties}
            >
              <a
                href="#join"
                className="v4-btn inline-flex items-center gap-2 px-[18px] sm:px-[22px] py-[10px] rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[13.5px] sm:text-[14px] transition-colors hover:bg-[#FF5B2E] hover:text-white"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#story"
                className="v4-btn inline-flex items-center gap-2 px-[18px] sm:px-[22px] py-[10px] rounded-full border border-[rgba(255,255,255,0.12)] text-[#F3F3F0] font-medium text-[13.5px] sm:text-[14px] transition-colors hover:bg-[rgba(255,255,255,0.07)]"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* MARQUEE */}
      <div
        className="overflow-hidden py-[18px] sm:py-[30px] grid gap-[4px] sm:gap-[6px]"
        aria-hidden="true"
        dir="ltr"
      >
        <div
          ref={mq1Ref}
          className="mq-outline whitespace-nowrap text-[clamp(36px,9.5vw,130px)] font-semibold tracking-[-0.05em] leading-none will-change-transform"
        >
          {[...t.marquee.row1, ...t.marquee.row1].map((word, idx, arr) => (
            <React.Fragment key={`m1-${idx}`}>
              {word}
              {idx < arr.length - 1 && (
                <b
                  className="text-[#FF5B2E] font-normal mx-[0.3em]"
                  style={{ WebkitTextStroke: 0 }}
                >
                  ●
                </b>
              )}
            </React.Fragment>
          ))}
        </div>
        <div
          ref={mq2Ref}
          className="whitespace-nowrap text-[clamp(36px,9.5vw,130px)] font-semibold tracking-[-0.05em] leading-none text-[#F3F3F0] will-change-transform"
        >
          {[...t.marquee.row2, ...t.marquee.row2, t.marquee.row2[0], t.marquee.row2[1]].map(
            (word, idx, arr) => (
              <React.Fragment key={`m2-${idx}`}>
                {word}
                {idx < arr.length - 1 && (
                  <b className="text-[#FF5B2E] font-normal mx-[0.3em]">●</b>
                )}
              </React.Fragment>
            )
          )}
        </div>
      </div>

      {/* TOPIC-BASED PRODUCT SHOWCASE */}
      <ShowcaseSection />

      {/* 6-CHAPTER DAY STORY */}
      <DayStorySection />

      {/* 9-TILE BENTO GRID */}
      <section id="features" className="scroll-mt-24 py-[64px] sm:py-[90px]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-[28px]">
          <p className="mono rv">{t.bento.eyebrow}</p>
          <h2 className="rv text-[clamp(30px,8vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
            {t.bento.headingLine1}
            <br />
            {t.bento.headingLine2}
          </h2>
          <p className="rv text-[#8B8B92] max-w-[460px] font-light text-[15px] sm:text-[18px]">
            {t.bento.subtitle}
          </p>

          <div className="mt-[36px] sm:mt-[56px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-auto sm:auto-rows-[240px] gap-[14px]">
            {/* 01 Living emotions */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv sm:col-span-2 sm:row-span-2 min-h-[380px] sm:min-h-0 relative overflow-hidden flex flex-col justify-between"
              style={{ "--d": "0s" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2 shrink-0">
                <span className="mono">01</span>
                <span className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F9840A]">
                  {moodLabel(bentoMood)}
                </span>
              </div>

              <div className="relative flex-1 flex items-center justify-center min-h-0 py-3">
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
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${bentoMood === m
                          ? "bg-[#FF5B2E] text-white shadow-[0_2px_10px_rgba(255,91,46,0.35)]"
                          : "border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] text-[#8B8B92] hover:border-[rgba(255,255,255,0.25)] hover:text-[#F3F3F0]"
                          }`}
                      >
                        {moodLabel(m)}
                      </button>
                    )
                  )}
                </div>
                <div>
                  <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                    {t.bento.tiles.emotions.title}
                  </h3>
                  <p className="text-[14px] text-[#8B8B92]">
                    {t.bento.tiles.emotions.desc}
                  </p>
                </div>
              </div>
            </div>

            {/* 02 1.3" RGB display */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv min-h-[210px] sm:min-h-0 flex flex-col justify-between"
              style={{ "--d": "0.07s" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <span className="mono">02</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#F9840A]">
                  65K RGB
                </span>
              </div>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="w-full rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[#090A0E] p-2.5">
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
                  {t.bento.tiles.display.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.display.desc}
                </p>
              </div>
            </div>

            {/* 03 Sound */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv min-h-[210px] sm:min-h-0"
              style={{ "--d": "0.14s" } as React.CSSProperties}
            >
              <span className="mono">03</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="flex items-center gap-[3px] sm:gap-[4px] h-[70px]">
                  {Array.from({ length: 18 }, (_, i) => (
                    <i
                      key={i}
                      className="w-[4px] sm:w-[5px] h-[8px] bg-[#F3F3F0] rounded-[9px]"
                      style={{
                        animation: `waveBar ${0.6 + (i % 5) * 0.12}s ease-in-out ${i * 0.07
                          }s infinite alternate`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  {t.bento.tiles.sound.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.sound.desc}
                </p>
              </div>
            </div>

            {/* 04 Speaks for you */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv sm:col-span-2 min-h-[190px] sm:min-h-0"
              style={{ "--d": "0.21s" } as React.CSSProperties}
            >
              <span className="mono">04</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] leading-[1.15]">
                  {typedQuote}
                  <span className="text-[#FF5B2E] animate-pulse">|</span>
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  {t.bento.tiles.speak.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.speak.desc}
                </p>
              </div>
            </div>

            {/* 05 Vibration */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv min-h-[210px] sm:min-h-0"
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
                  {t.bento.tiles.vibration.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.vibration.desc}
                </p>
              </div>
            </div>

            {/* 06 Time and weather */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv min-h-[210px] sm:min-h-0"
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
                  {t.bento.tiles.timeWeather.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.timeWeather.desc}
                </p>
              </div>
            </div>

            {/* 07 Phone app */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv sm:row-span-2 lg:row-span-2 min-h-[310px] sm:min-h-0"
              style={{ "--d": "0.42s" } as React.CSSProperties}
            >
              <span className="mono">07</span>
              <div className="flex-1 grid place-items-center min-h-0 my-2">
                <div className="w-[150px] border-[5px] border-[#2a2a2e] rounded-[26px] py-[16px] px-[10px] bg-[#0c0c0e] grid gap-[7px] text-[11px]">
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>{t.bento.tiles.phoneApp.appRows.mood}</span>
                    <b>{t.bento.tiles.phoneApp.appRows.happy}</b>
                  </div>
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>{t.bento.tiles.phoneApp.appRows.speak}</span>
                    <u className="w-[26px] h-[14px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[10px] after:h-[10px] after:rounded-full after:bg-white" />
                  </div>
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>{t.bento.tiles.phoneApp.appRows.focus}</span>
                    <b>25:00</b>
                  </div>
                  <div className="bg-[#1b1b1e] rounded-[9px] py-[8px] px-[10px] flex justify-between items-center">
                    <span>{t.bento.tiles.phoneApp.appRows.sync}</span>
                    <u className="w-[26px] h-[14px] bg-[#FF5B2E] rounded-full relative block after:content-[''] after:absolute after:right-[2px] after:top-[2px] after:w-[10px] after:h-[10px] after:rounded-full after:bg-white" />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">
                  {t.bento.tiles.phoneApp.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.phoneApp.desc}
                </p>
              </div>
            </div>

            {/* 08 Online and offline */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv sm:row-span-2 lg:row-span-2 min-h-[270px] sm:min-h-0"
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
                      className={`flex-1 py-[8px] px-[14px] rounded-full text-[13px] transition-colors cursor-pointer ${bentoMode === "on"
                        ? "bg-[#F3F3F0] text-[#0A0A0B]"
                        : "text-[#8B8B92]"
                        }`}
                    >
                      {t.bento.tiles.modes.online}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBentoMode("off");
                        chirp(400, 0.12, "sine", sound);
                      }}
                      className={`flex-1 py-[8px] px-[14px] rounded-full text-[13px] transition-colors cursor-pointer ${bentoMode === "off"
                        ? "bg-[#F3F3F0] text-[#0A0A0B]"
                        : "text-[#8B8B92]"
                        }`}
                    >
                      {t.bento.tiles.modes.offline}
                    </button>
                  </div>
                  <ul className="grid gap-[6px] text-[13px] w-full list-none">
                    {bentoModes[bentoMode].map((item, idx) => (
                      <li
                        key={`${bentoMode}-${idx}`}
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
                  {t.bento.tiles.modes.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.modes.desc}
                </p>
              </div>
            </div>

            {/* 09 Desk buddy */}
            <div
              onPointerMove={handleTilePointerMove}
              onPointerLeave={handleTilePointerLeave}
              className="bento-tile rv sm:col-span-2 min-h-[220px] sm:min-h-0 h-full !py-[18px]"
              style={{ "--d": "0.56s" } as React.CSSProperties}
            >
              <span className="mono">09</span>
              <div className="w-full my-0.5">
                <ul className="grid gap-[5px] text-[13px] w-full list-none">
                  {(
                    [
                      ["stretch", t.bento.tiles.buddy.todos.stretch],
                      ["water", t.bento.tiles.buddy.todos.water],
                      ["focus", t.bento.tiles.buddy.todos.focus],
                    ] as const
                  ).map(([id, label], idx) => (
                    <li
                      key={id}
                      className="bg-[#1b1b1e] py-[5px] px-[12px] rounded-[10px]"
                      style={{
                        animation: `slideUpItem 0.6s ${idx * 0.2}s backwards`,
                      }}
                    >
                      <StrokeCheckbox
                        label={label}
                        size="1rem"
                        checked={Boolean(checkedTodos[id])}
                        onChange={(next) => {
                          setCheckedTodos((prev) => ({ ...prev, [id]: next }));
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
                  {t.bento.tiles.buddy.title}
                </h3>
                <p className="text-[14px] text-[#8B8B92]">
                  {t.bento.tiles.buddy.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPEAK DEMO */}
      <section id="speak" className="scroll-mt-24 pt-[52px] sm:pt-[20px] pb-[72px] sm:pb-[130px]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-[28px]">
          <div className="rv grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-[60px] items-center bg-[#121214] border border-[rgba(255,255,255,0.09)] rounded-[24px] sm:rounded-[36px] p-5 sm:p-[28px] lg:p-[64px]">
            <div>
              <p className="mono">{t.speak.eyebrow}</p>
              <h2 className="text-[clamp(28px,7.5vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
                {t.speak.headingLine1}
                <br />
                {t.speak.headingLine2}
              </h2>
              <p className="text-[#8B8B92] max-w-[460px] font-light text-[15px] sm:text-[18px]">
                {t.speak.desc}
              </p>
              <form
                onSubmit={handleSpeakSubmit}
                className="flex flex-col sm:flex-row gap-[10px] mt-[24px] sm:mt-[30px]"
              >
                <input
                  value={speakInput}
                  onChange={(e) => {
                    setSpeakTouched(true);
                    setSpeakInput(e.target.value);
                  }}
                  aria-label={t.speak.ariaLabel}
                  className="w-full sm:flex-1 min-w-0 py-[12px] sm:py-[14px] px-[18px] sm:px-[22px] text-[14px] sm:text-base rounded-full border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] text-[#F3F3F0] outline-none focus:border-[rgba(255,255,255,0.3)]"
                />
                <button
                  type="submit"
                  className="v4-btn w-full sm:w-auto justify-center inline-flex items-center gap-2 px-[22px] py-[12px] rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[14px] transition-colors hover:bg-[#FF5B2E] hover:text-white"
                >
                  {t.speak.button}
                </button>
              </form>
            </div>

            <div className="relative grid justify-items-center">
              {speakingText && (
                <div className="mb-3 max-w-[280px] rounded-2xl border border-[rgba(255,255,255,0.14)] bg-[#121214] px-4 py-2 text-center text-xs font-medium text-[#F3F3F0]">
                  &ldquo;{speakingText}&rdquo;
                </div>
              )}
              <Robot3D
                mood={speakMood === "talk" ? "talk" : "idle"}
                speaking={Boolean(speakingText)}
                interactive
                className="w-full max-w-[230px] sm:max-w-[310px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ANATOMY X-RAY */}
      <AnatomySection />

      {/* SPECIFICATIONS */}
      <section id="specs" className="scroll-mt-24 pt-[52px] sm:pt-[20px] pb-[56px]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-[28px]">
          <p className="mono rv">{t.specs.eyebrow}</p>
          <h2 className="rv text-[clamp(28px,7.5vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
            {t.specs.heading}
          </h2>
          <div className="rv mt-[40px] border-t border-[rgba(255,255,255,0.09)]">
            {t.specs.rows.map(([label, val]) => (
              <div
                key={label}
                className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-1 lg:gap-0 py-[16px] sm:py-[20px] border-b border-[rgba(255,255,255,0.09)] transition-all duration-300 hover:ps-[16px] hover:bg-[rgba(255,255,255,0.02)]"
              >
                <span className="mono">{label}</span>
                <span className="text-[15px] sm:text-[18px]">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="join" className="scroll-mt-24 py-[64px] text-center">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-[28px] rv">
          <p className="mono">{t.waitlist.eyebrow}</p>
          <h2 className="text-[clamp(28px,7.5vw,76px)] font-medium tracking-[-0.05em] leading-[0.98] my-[14px] mb-[18px]">
            {t.waitlist.heading}
          </h2>
          <p className="text-[#8B8B92] max-w-[460px] mx-auto font-light text-[15px] sm:text-[18px]">
            {t.waitlist.desc}
          </p>

          <form
            onSubmit={handleWaitlistSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-[10px] mt-[28px] sm:mt-[34px] max-w-[460px] mx-auto"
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
              placeholder={t.waitlist.placeholder}
              aria-label={t.waitlist.emailAriaLabel}
              value={waitlistEmail}
              onChange={(e) => setWaitlistEmail(e.target.value)}
              className="w-full sm:flex-[0_1_320px] min-w-0 h-[44px] px-5 rounded-full border border-[rgba(255,255,255,0.09)] bg-[#0A0A0B] text-sm text-[#F3F3F0] outline-none focus:border-[rgba(255,255,255,0.3)]"
            />
            <button
              type="submit"
              disabled={waitlistBusy}
              className="v4-btn w-full sm:w-auto justify-center inline-flex h-[44px] items-center gap-2 px-5 rounded-full bg-[#F3F3F0] text-[#0A0A0B] font-medium text-[13px] whitespace-nowrap transition-colors hover:bg-[#FF5B2E] hover:text-white disabled:opacity-50"
            >
              {waitlistBusy ? (
                <NewtonsCradleLoader
                  size={20}
                  color="currentColor"
                  label={t.waitlist.joiningLabel}
                />
              ) : (
                t.waitlist.button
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
