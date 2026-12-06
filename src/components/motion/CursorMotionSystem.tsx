"use client";

import * as React from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  l: number;
  r: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  l: number;
  color: string;
}

type ButtonTopic =
  | "cart"
  | "chat"
  | "theme"
  | "emotion"
  | "auth"
  | "social"
  | "color"
  | "default";

interface TopicStyle {
  topic: ButtonTopic;
  primaryRgb: string;
  secondaryRgb: string;
  hex: string;
  glow: string;
  count: number;
}

function getButtonTopicStyle(target: HTMLElement): TopicStyle {
  const explicit = target.dataset.topic?.toLowerCase();
  const text = `${target.textContent || ""} ${target.getAttribute("aria-label") || ""} ${
    target.getAttribute("title") || ""
  } ${target.getAttribute("href") || ""}`.toLowerCase();

  // Check if it's a color swatch button
  const bg = window.getComputedStyle(target).backgroundColor;
  if (
    explicit === "color" ||
    /space black|cream|signal orange|mint/.test(text) ||
    (target.tagName === "BUTTON" &&
      target.className.includes("rounded-full") &&
      target.className.includes("w-[44px]") &&
      bg &&
      bg !== "rgba(0, 0, 0, 0)")
  ) {
    const match = bg.match(/\d+/g);
    const rgb = match && match.length >= 3 ? `${match[0]},${match[1]},${match[2]}` : "38,224,199";
    return {
      topic: "color",
      primaryRgb: rgb,
      secondaryRgb: "246,239,217",
      hex: bg || "#26E0C7",
      glow: `rgba(${rgb}, 0.45)`,
      count: 16,
    };
  }

  if (
    explicit === "theme" ||
    target.closest(".theme-switch") ||
    /theme|dark|light|bb-8/.test(text)
  ) {
    return {
      topic: "theme",
      primaryRgb: "255,209,102",
      secondaryRgb: "38,224,199",
      hex: "#FFD166",
      glow: "rgba(255,209,102,0.45)",
      count: 18,
    };
  }

  if (
    explicit === "cart" ||
    /cart|buy|pre-order|preorder|checkout|pay now|order|bag|shop/.test(text)
  ) {
    return {
      topic: "cart",
      primaryRgb: "255,91,46",
      secondaryRgb: "255,184,0",
      hex: "#FFB800",
      glow: "rgba(255,184,0,0.45)",
      count: 20,
    };
  }

  if (
    explicit === "chat" ||
    target.closest('[aria-label*="ORoX Assistant"]') ||
    /ask orox|close chat|assistant|reset conversation|send message/.test(text)
  ) {
    return {
      topic: "chat",
      primaryRgb: "38,224,199",
      secondaryRgb: "246,239,217",
      hex: "#26E0C7",
      glow: "rgba(38,224,199,0.45)",
      count: 16,
    };
  }

  if (
    explicit === "emotion" ||
    target.closest(".orox-screen") ||
    /happy|sleepy|excited|curious|love|pet|shake|speak|emotion|mood/.test(text)
  ) {
    return {
      topic: "emotion",
      primaryRgb: "255,77,141",
      secondaryRgb: "255,91,46",
      hex: "#FF4D8D",
      glow: "rgba(255,77,141,0.45)",
      count: 18,
    };
  }

  if (
    explicit === "auth" ||
    /sign in|account|google|log out|logout|phone|demo|view only/.test(text)
  ) {
    return {
      topic: "auth",
      primaryRgb: "74,222,128",
      secondaryRgb: "38,224,199",
      hex: "#4ADE80",
      glow: "rgba(74,222,128,0.42)",
      count: 16,
    };
  }

  if (
    explicit === "social" ||
    /github|instagram|youtube|linkedin|contact|waitlist|mail|mailto/.test(text)
  ) {
    return {
      topic: "social",
      primaryRgb: "167,139,250",
      secondaryRgb: "38,224,199",
      hex: "#A78BFA",
      glow: "rgba(167,139,250,0.45)",
      count: 16,
    };
  }

  return {
    topic: "default",
    primaryRgb: "38,224,199",
    secondaryRgb: "255,91,46",
    hex: "#26E0C7",
    glow: "rgba(38,224,199,0.38)",
    count: 14,
  };
}

export function CursorMotionSystem() {
  const curRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      window.matchMedia("(hover: hover)").matches &&
      !reduce;

    const cv = canvasRef.current;
    const cur = curRef.current;
    const ring = ringRef.current;
    const rl = document.getElementById("rl");
    if (!cv || !cur || !ring) return;

    const g = cv.getContext("2d");
    if (!g) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let hasMoved = false;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let lx = mx;
    let ly = my;
    let particles: Particle[] = [];
    let shockwaves: Shockwave[] = [];
    let burstTimer = 0;
    const tiltState = new Map<Element, { x: number; y: number }>();

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;

      if (!hasMoved && fine) {
        hasMoved = true;
        rx = mx;
        ry = my;
        lx = mx;
        ly = my;
        cur.style.opacity = "1";
        ring.style.opacity = "1";
      }

      // Eyes follow cursor across all visible .orox-screen instances
      document.querySelectorAll<HTMLElement>(".orox-screen").forEach((screen) => {
        const r = screen.getBoundingClientRect();
        const dx = mx - r.left - r.width / 2;
        const dy = my - r.top - r.height / 2;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 320);
        screen.style.setProperty("--lx", `${(dx / d) * k * 6}cqw`);
        screen.style.setProperty("--ly", `${(dy / d) * k * 5}cqw`);
      });

      const dist = Math.hypot(mx - lx, my - ly);
      if (fine && dist > 4) {
        const steps = Math.min(4, Math.floor(dist / 6));
        for (let i = 0; i < Math.max(1, steps); i++) {
          const t = (i + 1) / Math.max(1, steps);
          particles.push({
            x: lx + (mx - lx) * t,
            y: ly + (my - ly) * t,
            vx: (Math.random() - 0.5) * 0.7,
            vy: (Math.random() - 0.5) * 0.7 - 0.25,
            l: 1,
            r: 2.2 + Math.random() * 3.2,
            color: Math.random() > 0.72 ? "255,91,46" : "246,239,217",
          });
        }
        lx = mx;
        ly = my;
        if (particles.length > 110) particles = particles.slice(-110);
      }
    };

    const onPointerLeave = () => {
      if (!fine) return;
      hasMoved = false;
      cur.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const onPointerOver = (e: Event) => {
      if (!fine) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cur],a,button,input,label,.bento-tile"
      );
      const label = target?.dataset.cur;
      cur.classList.toggle("h", Boolean(target) && !label);
      cur.classList.toggle("l", Boolean(label));
      ring.classList.toggle("h", Boolean(target) && !label);
      ring.classList.toggle("l", Boolean(label));
      if (rl) rl.textContent = label || "";
    };

    const TOPIC_CLASSES = [
      "cur--burst",
      "cur--topic-cart",
      "cur--topic-chat",
      "cur--topic-theme",
      "cur--topic-emotion",
      "cur--topic-auth",
      "cur--topic-social",
      "cur--topic-color",
      "cur--topic-default",
    ];

    const onPointerDown = (e: PointerEvent) => {
      cur.classList.add("p");
      ring.classList.add("p");

      if (!fine) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        'button,a,[role="button"],label.theme-switch,[data-cur]'
      );
      if (!target) return;

      const style = getButtonTopicStyle(target);
      const bx = e.clientX || mx;
      const by = e.clientY || my;

      // Spawn topic-colored particle burst
      for (let i = 0; i < style.count; i++) {
        const angle = (Math.PI * 2 * i) / style.count + (Math.random() - 0.5) * 0.35;
        const speed = 1.8 + Math.random() * 3.4;
        particles.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          l: 1.15,
          r: 2.2 + Math.random() * 2.6,
          color: i % 3 === 0 ? style.secondaryRgb : style.primaryRgb,
        });
      }
      if (particles.length > 140) particles = particles.slice(-140);

      // Spawn expanding shockwave ring
      shockwaves.push({
        x: bx,
        y: by,
        r: 6,
        maxR: style.topic === "cart" || style.topic === "theme" ? 48 : 38,
        l: 1,
        color: style.primaryRgb,
      });

      // Trigger robot cursor topic reaction
      window.clearTimeout(burstTimer);
      cur.classList.remove(...TOPIC_CLASSES);
      ring.classList.remove("orox-cur-halo--burst");
      // Force reflow so consecutive clicks replay the CSS animation
      void cur.offsetWidth;
      cur.style.setProperty("--burst-color", style.hex);
      ring.style.setProperty("--burst-color", style.hex);
      ring.style.setProperty("--burst-glow", style.glow);
      cur.classList.add("cur--burst", `cur--topic-${style.topic}`);
      ring.classList.add("orox-cur-halo--burst");

      burstTimer = window.setTimeout(() => {
        cur.classList.remove(...TOPIC_CLASSES);
        ring.classList.remove("orox-cur-halo--burst");
      }, 520);
    };
    const onPointerUp = () => {
      cur.classList.remove("p");
      ring.classList.remove("p");
    };

    if (fine) {
      document.documentElement.classList.add("cc");
      cur.style.opacity = "0";
      ring.style.opacity = "0";
      document.addEventListener("pointerover", onPointerOver);
      document.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
    }
    window.addEventListener("pointermove", onPointerMove);

    let rafId = 0;
    let hidden = document.hidden;
    let lastTime = performance.now();

    const onVisibility = () => {
      hidden = document.hidden;
      lastTime = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!hidden && fine) {
        const ringAlpha = 1 - Math.exp(-16 * dt);
        rx += (mx - rx) * ringAlpha;
        ry += (my - ry) * ringAlpha;

        cur.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;

        g.clearRect(0, 0, window.innerWidth, window.innerHeight);
        g.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.x += p.vx * (dt * 60);
          p.y += p.vy * (dt * 60);
          p.vx *= 0.98;
          p.vy *= 0.98;
          p.l -= 0.028 * (dt * 60);
          if (p.l > 0) {
            g.beginPath();
            g.fillStyle = `rgba(${p.color},${Math.min(0.85, p.l * 0.52)})`;
            g.arc(p.x, p.y, Math.max(0.4, p.r * Math.min(1, p.l)), 0, Math.PI * 2);
            g.fill();
          }
        }
        particles = particles.filter((p) => p.l > 0);

        for (const s of shockwaves) {
          s.r += (s.maxR - s.r) * (1 - Math.exp(-12 * dt));
          s.l -= 0.042 * (dt * 60);
          if (s.l > 0) {
            g.beginPath();
            g.strokeStyle = `rgba(${s.color},${s.l * 0.72})`;
            g.lineWidth = 2 * s.l;
            g.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            g.stroke();
          }
        }
        shockwaves = shockwaves.filter((s) => s.l > 0);

        const nx = mx / window.innerWidth - 0.5;
        const ny = my / window.innerHeight - 0.5;
        const tiltAlpha = 1 - Math.exp(-8 * dt);

        document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const s = tiltState.get(el) || { x: 0, y: 0 };
          s.x += (nx * 24 - s.x) * tiltAlpha;
          s.y += (ny * -20 - s.y) * tiltAlpha;
          tiltState.set(el, s);
          el.style.transform = `perspective(1000px) rotateX(${s.y}deg) rotateY(${s.x}deg)`;
          el.style.setProperty("--gx", `${28 + nx * 40}%`);
          el.style.setProperty("--gy", `${12 + ny * 30}%`);
        });

        const hl = document.getElementById("hl");
        if (hl && window.scrollY < window.innerHeight) {
          hl.style.translate = `${-nx * 22}px ${-ny * 12}px`;
        }
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(burstTimer);
      document.documentElement.classList.remove("cc");
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="cv" aria-hidden="true" />
      <div ref={curRef} className="cur" aria-hidden="true">
        <span className="cur-bot">
          <span className="cur-bot-ant" />
          <span className="cur-bot-head">
            <span className="cur-bot-screen">
              <span className="cur-bot-eye" />
              <span className="cur-bot-eye" />
            </span>
          </span>
        </span>
      </div>
      <div ref={ringRef} className="orox-cur-halo" aria-hidden="true">
        <span id="rl" />
      </div>
    </>
  );
}
