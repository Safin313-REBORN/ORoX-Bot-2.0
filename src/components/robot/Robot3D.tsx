"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  createRobot,
  type AnchorName,
  type OroxMoodName,
  type OroxRobotInstance,
} from "@/lib/robot/OroxRobot";

export type Mood = OroxMoodName;
export type { AnchorName };

export interface RobotLightRig {
  hemi?: number;
  key?: number;
  keyColor?: string;
  rim?: number;
  rimColor?: string;
  face?: number;
  env?: number;
  nightDim?: number;
}

export interface Robot3DProps {
  mood?: Mood;
  yaw?: number;
  xray?: number;
  highlightPart?: AnchorName | null;
  speaking?: boolean;
  interactive?: boolean;
  still?: boolean;
  showHead?: boolean;
  showTorso?: boolean;
  lightRig?: RobotLightRig;
  detail?: number;
  poster?: string;
  className?: string;
  onMood?: (m: Mood) => void;
  onReady?: (r: OroxRobotInstance) => void;
}

function Scene({
  mood = "idle",
  yaw = 0,
  xray = 0,
  highlightPart = null,
  speaking = false,
  interactive = true,
  still = false,
  showHead = true,
  showTorso = true,
  lightRig,
  detail = 1,
  onMood,
  onReady,
}: Robot3DProps) {
  const { gl, scene, pointer, camera } = useThree();
  const robot = useMemo(() => createRobot({ detail }), [detail]);

  const hold = useRef<number>();
  const heart = useRef<number>();
  const st = useRef({
    down: false,
    held: false,
    sx: 0,
    lastX: 0,
    moved: 0,
    flips: 0,
    dir: 0,
    ft: 0,
  });
  const revert = useRef<number>();
  const idle = useRef<number>();
  const base = useRef<Mood>(mood);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = lightRig?.env ?? 0.55;
    return () => {
      env.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene, lightRig?.env]);

  useEffect(() => {
    camera.position.set(0, 1.4, 7.2);
    camera.lookAt(0, 1.15, 0);
  }, [camera]);

  useEffect(() => {
    base.current = mood;
    robot.setMood(mood);
    robot.speak(speaking || mood === "talk");
  }, [mood, speaking, robot]);

  useEffect(() => {
    robot.setXray(xray);
  }, [xray, robot]);

  useEffect(() => {
    robot.setHighlightedPart(highlightPart ?? null);
  }, [highlightPart, robot]);

  useEffect(() => {
    robot.setYaw(yaw);
  }, [yaw, robot]);

  useEffect(() => {
    robot.setPartVisibility(showHead, showTorso);
  }, [showHead, showTorso, robot]);

  useEffect(() => {
    robot.setNightDim(lightRig?.nightDim ?? 0);
  }, [lightRig?.nightDim, robot]);

  useEffect(() => {
    onReady?.(robot);
    return () => robot.dispose();
  }, [robot, onReady]);

  const flash = (m: Mood, ms: number) => {
    clearTimeout(revert.current);
    robot.setMood(m);
    onMood?.(m);
    revert.current = window.setTimeout(() => {
      robot.setMood(base.current);
      onMood?.(base.current);
    }, ms);
    wake();
  };

  const wake = () => {
    clearTimeout(idle.current);
    idle.current = window.setTimeout(() => robot.setMood("sleepy"), 9000);
  };

  useFrame((s, dt) => {
    if (still) {
      robot.setLook(0, 0);
      robot.update(dt, 0, true);
    } else {
      robot.setLook(pointer.x, pointer.y);
      robot.update(dt, s.clock.elapsedTime, reducedMotion.current);
    }
  });

  const ev = interactive
    ? {
        onPointerDown: (e: { stopPropagation: () => void; clientX: number; pointerId: number; target: unknown }) => {
          e.stopPropagation();
          const s = st.current;
          s.down = true;
          s.held = false;
          s.moved = 0;
          s.sx = e.clientX;
          s.lastX = e.clientX;
          (e.target as { setPointerCapture?: (id: number) => void })?.setPointerCapture?.(e.pointerId);
          hold.current = window.setTimeout(() => {
            s.held = true;
            flash("love", 2400);
            robot.hold(true);
            robot.emitHearts(2);
            heart.current = window.setInterval(() => robot.emitHearts(1), 380);
            navigator.vibrate?.([30, 30, 30, 30]);
          }, 650);
        },
        onPointerMove: (e: { clientX: number }) => {
          const s = st.current;
          if (!s.down) return;
          s.moved = Math.max(s.moved, Math.abs(e.clientX - s.sx));
          if (s.moved > 10) clearTimeout(hold.current);
          const deltaX = e.clientX - s.lastX;
          s.lastX = e.clientX;
          const dir = Math.sign(deltaX);
          if (Math.abs(deltaX) > 5 && dir !== s.dir) {
            s.dir = dir;
            s.flips++;
            clearTimeout(s.ft);
            s.ft = window.setTimeout(() => (s.flips = 0), 700);
            if (s.flips >= 5) {
              s.flips = 0;
              flash("dizzy", 2400);
              navigator.vibrate?.(200);
            }
          }
        },
        onPointerUp: () => {
          const s = st.current;
          if (!s.down) return;
          s.down = false;
          clearTimeout(hold.current);
          clearInterval(heart.current);
          robot.hold(false);
          if (!s.held && s.moved < 10) {
            flash("happy", 1100);
            robot.tap();
            navigator.vibrate?.(20);
          }
        },
      }
    : {};

  useEffect(() => {
    wake();
    return () => {
      [hold, idle, revert].forEach((r) => clearTimeout(r.current));
      clearInterval(heart.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <hemisphereLight args={[0xffffff, 0x1a1a1a, lightRig?.hemi ?? 0.45]} />
      <directionalLight
        color={lightRig?.keyColor ?? "#fff3e6"}
        intensity={lightRig?.key ?? 2.1}
        position={[-3, 5, 4]}
      />
      <directionalLight
        color={lightRig?.rimColor ?? "#ff8a1f"}
        intensity={lightRig?.rim ?? 2.2}
        position={[3.5, 3, -4]}
      />
      <pointLight
        color="#ff8a1f"
        intensity={lightRig?.face ?? 0.8}
        distance={4.5}
        position={[0, 1.6, 2]}
      />
      <primitive object={robot.root} {...ev} />
    </>
  );
}

/** Lazy, visibility-aware 3D robot with a poster fallback (no WebGL, reduced data, or before it loads). */
export default function Robot3D(props: Robot3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [smallScreen, setSmallScreen] = useState(false);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
    setSmallScreen(window.innerWidth < 700);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), {
      rootMargin: "200px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const save =
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;

  return (
    <div
      ref={ref}
      className={props.className}
      style={{ position: "relative", aspectRatio: "1 / 1.05" }}
      role="img"
      aria-label="ORoX, a small charcoal desk robot with an orange glowing screen"
    >
      {!webgl || save ? (
        <img
          src={props.poster ?? "/images/robot-front.png"}
          alt="ORoX desk companion robot"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      ) : (
        <Canvas
          dpr={[1, 2]}
          frameloop={on ? "always" : "never"}
          camera={{ fov: 26, near: 0.1, far: 50 }}
          gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.05;
          }}
        >
          <Scene
            {...props}
            detail={props.detail ?? (smallScreen ? 0.6 : 1)}
          />
        </Canvas>
      )}
    </div>
  );
}
