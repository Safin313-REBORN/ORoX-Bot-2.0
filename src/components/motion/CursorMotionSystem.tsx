"use client";

import * as React from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  l: number;
  r: number;
  orange: boolean;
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
            orange: Math.random() > 0.72,
          });
        }
        lx = mx;
        ly = my;
        if (particles.length > 90) particles = particles.slice(-90);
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

    const onPointerDown = () => {
      cur.classList.add("p");
      ring.classList.add("p");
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
          p.l -= 0.028 * (dt * 60);
          if (p.l > 0) {
            g.beginPath();
            g.fillStyle = p.orange
              ? `rgba(255,91,46,${p.l * 0.42})`
              : `rgba(246,239,217,${p.l * 0.45})`;
            g.arc(p.x, p.y, p.r * p.l, 0, 7);
            g.fill();
          }
        }
        particles = particles.filter((p) => p.l > 0);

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

        document.querySelectorAll<HTMLElement>(".v4-btn").forEach((b) => {
          const r = b.getBoundingClientRect();
          const dx = mx - r.left - r.width / 2;
          const dy = my - r.top - r.height / 2;
          b.style.translate =
            Math.hypot(dx, dy) < 90 ? `${dx * 0.25}px ${dy * 0.35}px` : "0 0";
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
