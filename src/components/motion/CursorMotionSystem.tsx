"use client";

import * as React from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  l: number;
  r: number;
}

export function CursorMotionSystem() {
  const curRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine =
      window.matchMedia("(pointer: fine)").matches && !reduce;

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

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let lx = 0;
    let ly = 0;
    let particles: Particle[] = [];
    const tiltState = new Map<Element, { x: number; y: number }>();

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;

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

      if (fine && Math.hypot(mx - lx, my - ly) > 7) {
        lx = mx;
        ly = my;
        particles.push({
          x: mx,
          y: my,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 - 0.2,
          l: 1,
          r: 2 + Math.random() * 3,
        });
        if (particles.length > 70) particles.shift();
      }
    };

    const onPointerOver = (e: Event) => {
      if (!fine) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cur],a,button,input,.bento-tile"
      );
      const label = target?.dataset.cur;
      ring.classList.toggle("h", Boolean(target) && !label);
      ring.classList.toggle("l", Boolean(label));
      if (rl) rl.textContent = label || "";
    };

    const onPointerDown = () => ring.classList.add("p");
    const onPointerUp = () => ring.classList.remove("p");

    if (fine) {
      document.documentElement.classList.add("cc");
      document.addEventListener("pointerover", onPointerOver);
      window.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
    }
    window.addEventListener("pointermove", onPointerMove);

    let rafId = 0;
    let hidden = document.hidden;

    const onVisibility = () => {
      hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const frame = () => {
      if (!hidden && fine) {
        rx += (mx - rx) * 0.18;
        ry += (my - ry) * 0.18;
        cur.style.transform = `translate(${mx}px, ${my}px)`;
        ring.style.transform = `translate(${rx}px, ${ry}px)`;

        g.clearRect(0, 0, window.innerWidth, window.innerHeight);
        g.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.l -= 0.025;
          if (p.l > 0) {
            g.beginPath();
            g.fillStyle = `rgba(246,239,217,${p.l * 0.35})`;
            g.arc(p.x, p.y, p.r * p.l, 0, 7);
            g.fill();
          }
        }
        particles = particles.filter((p) => p.l > 0);

        const nx = mx / window.innerWidth - 0.5;
        const ny = my / window.innerHeight - 0.5;

        document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const s = tiltState.get(el) || { x: 0, y: 0 };
          s.x += (nx * 24 - s.x) * 0.08;
          s.y += (ny * -20 - s.y) * 0.08;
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
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="cv" aria-hidden="true" />
      <div ref={curRef} className="cur" aria-hidden="true" />
      <div ref={ringRef} className="ring" aria-hidden="true">
        <span id="rl" />
      </div>
    </>
  );
}
