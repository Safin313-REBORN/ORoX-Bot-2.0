"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createRobot, type OroxMoodName } from "@/lib/robot/OroxRobot";
import { VISOR_FACES } from "@/lib/robot/visorFaces";

export interface HeroRobotStageProps {
  mood: OroxMoodName;
  onMood?: (m: OroxMoodName) => void;
  className?: string;
}

const CUTE_GOSSIP_MOODS: OroxMoodName[] = ["happy", "love", "surprised", "wink"];

function HeroSquadScene({
  mood,
  onMood,
}: {
  mood: OroxMoodName;
  onMood?: (m: OroxMoodName) => void;
}) {
  const { gl, scene, pointer, camera, size } = useThree();
  const isCompact = size.width < 680;
  const detail = isCompact ? 0.55 : 0.85;

  const squad = useMemo(() => {
    const main = createRobot({ detail });
    const gossipA = createRobot({ detail: 0.65 });
    const gossipB = createRobot({ detail: 0.65 });
    const sitter = createRobot({ detail: 0.65 });
    const runner = createRobot({ detail: 0.65 });
    return { main, gossipA, gossipB, sitter, runner };
  }, [detail]);

  const mainRef = useRef<THREE.Group>(null);
  const gossipARef = useRef<THREE.Group>(null);
  const gossipBRef = useRef<THREE.Group>(null);
  const sitterRef = useRef<THREE.Group>(null);
  const runnerRef = useRef<THREE.Group>(null);

  const hold = useRef<number>();
  const heart = useRef<number>();
  const revert = useRef<number>();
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
  const baseMood = useRef<OroxMoodName>(mood);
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
    scene.environmentIntensity = 0.55;
    return () => {
      env.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const minZForSquad = 6.75 / (0.24933 * Math.max(aspect, 0.5));
    const baseZ = isCompact ? 10.6 : 8.4;
    const camZ = Math.min(Math.max(baseZ, minZForSquad), 24);
    camera.position.set(0, 1.55, camZ);
    camera.lookAt(0, 1.32, 0);
    camera.updateProjectionMatrix();
  }, [camera, isCompact, size.width, size.height]);

  useEffect(() => {
    baseMood.current = mood;
    squad.main.setMood(mood);
    squad.main.speak(mood === "talk");
  }, [mood, squad]);

  // Initial moods & 108-face visor cycling across the squad
  useEffect(() => {
    const faceAt = (idx: number) => VISOR_FACES[idx % VISOR_FACES.length];
    let mainStep = 0;
    let squadTick = 0;

    squad.main.setVisorFace(faceAt(0));
    squad.gossipA.setVisorFace(faceAt(10));
    squad.gossipB.setVisorFace(faceAt(25));
    squad.sitter.setVisorFace(faceAt(42));
    squad.runner.setVisorFace(faceAt(60));

    const t = window.setInterval(() => {
      squadTick += 1;
      mainStep = (mainStep + 7) % VISOR_FACES.length;
      squad.main.setVisorFace(faceAt(mainStep));
      squad.gossipA.setVisorFace(faceAt(squadTick * 5 + 3));
      squad.gossipB.setVisorFace(faceAt(squadTick * 7 + 19));
      squad.sitter.setVisorFace(faceAt(squadTick * 11 + 37));
      squad.runner.setVisorFace(faceAt(squadTick * 13 + 59));
      if (squadTick % 3 === 0) squad.gossipB.tap();
    }, 2000);

    return () => {
      clearInterval(t);
      Object.values(squad).forEach((r) => r.dispose());
    };
  }, [squad]);

  const flashMain = (m: OroxMoodName, ms: number) => {
    clearTimeout(revert.current);
    squad.main.setVisorFace(null);
    squad.main.setMood(m);
    onMood?.(m);
    revert.current = window.setTimeout(() => {
      squad.main.setMood(baseMood.current);
      onMood?.(baseMood.current);
    }, ms);
  };

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const rm = reducedMotion.current;
    const spread = 1;

    // 1. Main center hero robot
    squad.main.setLook(pointer.x, pointer.y);
    squad.main.update(dt, t, rm);
    if (mainRef.current) {
      mainRef.current.position.set(0, 0, 0.35);
      mainRef.current.scale.setScalar(isCompact ? 0.92 : 1.14);
    }

    // 2. Left gossip pair (facing each other & chatting across the left side)
    squad.gossipA.setYaw(0.72);
    squad.gossipA.setLook(0.35, Math.sin(t * 2.4) * 0.14);
    squad.gossipA.update(dt, t + 0.7, rm);
    if (gossipARef.current) {
      gossipARef.current.position.set(-4.65 * spread, 0, -0.25);
      gossipARef.current.scale.setScalar(0.74);
      gossipARef.current.rotation.z = rm ? 0 : Math.sin(t * 3.2) * 0.04;
    }

    squad.gossipB.setYaw(-0.72);
    squad.gossipB.setLook(-0.35, Math.cos(t * 2.1) * 0.14);
    squad.gossipB.update(dt, t + 1.4, rm);
    if (gossipBRef.current) {
      gossipBRef.current.position.set(-2.75 * spread, 0, -0.15);
      gossipBRef.current.scale.setScalar(0.74);
      gossipBRef.current.rotation.z = rm ? 0 : Math.cos(t * 2.9) * 0.04;
    }

    // 3. Right sitting buddy (lowered comfortably, leaning back slightly, cute tilted head)
    squad.sitter.setYaw(-0.32);
    squad.sitter.setLook(-0.15, 0.28);
    squad.sitter.update(dt, t + 2.1, rm);
    if (sitterRef.current) {
      const bob = rm ? 0 : Math.sin(t * 2.2) * 0.015;
      sitterRef.current.position.set(2.45 * spread, -0.2 + bob, -0.18);
      sitterRef.current.scale.setScalar(0.72);
      sitterRef.current.rotation.x = -0.12;
      sitterRef.current.rotation.z = rm ? 0 : Math.sin(t * 1.4) * 0.03;
    }

    // 4. Right running buddy (playfully jogging in a wide loop, always clear of sitter)
    if (rm) {
      squad.runner.setYaw(-0.4);
      squad.runner.update(dt, t + 3.0, rm);
      if (runnerRef.current) {
        runnerRef.current.position.set(4.85 * spread, 0, -0.22);
        runnerRef.current.scale.setScalar(0.7);
        runnerRef.current.rotation.x = 0;
      }
    } else {
      const runPhase = t * 1.65;
      const rx = 4.8 * spread + Math.sin(runPhase) * (0.55 * spread);
      const rz = -0.22 + Math.cos(runPhase * 2) * 0.3;
      const hop = Math.abs(Math.sin(t * 9.5)) * 0.18;
      squad.runner.setYaw(-0.32 + Math.cos(runPhase) * 0.35);
      squad.runner.setLook(Math.cos(runPhase) * 0.2, 0.12);
      squad.runner.update(dt, t + 3.0, rm);
      if (runnerRef.current) {
        runnerRef.current.position.set(rx, hop, rz);
        runnerRef.current.scale.setScalar(0.7);
        runnerRef.current.rotation.x = 0.14;
      }
    }
  });

  const ev = {
    onPointerDown: (e: {
      stopPropagation: () => void;
      clientX: number;
      pointerId: number;
      target: unknown;
    }) => {
      e.stopPropagation();
      const s = st.current;
      s.down = true;
      s.held = false;
      s.moved = 0;
      s.sx = e.clientX;
      s.lastX = e.clientX;
      (
        e.target as { setPointerCapture?: (id: number) => void }
      )?.setPointerCapture?.(e.pointerId);
      hold.current = window.setTimeout(() => {
        s.held = true;
        flashMain("love", 2400);
        squad.main.hold(true);
        squad.main.emitHearts(2);
        heart.current = window.setInterval(
          () => squad.main.emitHearts(1),
          380
        );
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
          flashMain("dizzy", 2400);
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
      squad.main.hold(false);
      if (!s.held && s.moved < 10) {
        flashMain("happy", 1100);
        squad.main.tap();
        navigator.vibrate?.(20);
      }
    },
  };

  return (
    <>
      <hemisphereLight args={[0xffffff, 0x1a1a1a, 0.48]} />
      <directionalLight color="#fff3e6" intensity={2.15} position={[-3, 5, 4]} />
      <directionalLight color="#ff8a1f" intensity={2.2} position={[3.5, 3, -4]} />
      <pointLight
        color="#ff8a1f"
        intensity={0.85}
        distance={6}
        position={[0, 1.6, 2.5]}
      />
      <group ref={mainRef}>
        <primitive object={squad.main.root} {...ev} />
      </group>
      <group ref={gossipARef}>
        <primitive object={squad.gossipA.root} />
      </group>
      <group ref={gossipBRef}>
        <primitive object={squad.gossipB.root} />
      </group>
      <group ref={sitterRef}>
        <primitive object={squad.sitter.root} />
      </group>
      <group ref={runnerRef}>
        <primitive object={squad.runner.root} />
      </group>
    </>
  );
}

export default function HeroRobotStage({
  mood,
  onMood,
  className,
}: HeroRobotStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(true);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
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

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "relative", width: "100%", height: "100%", minWidth: 0, overflow: "hidden" }}
      role="img"
      aria-label="Squad of ORoX 3D desk companion robots: central hero robot, two buddies gossiping, one sitting, and one running"
    >
      {!webgl ? (
        <img
          src="/images/robot-front.png"
          alt="ORoX desk companion robot"
          className="mx-auto h-full w-auto object-contain"
        />
      ) : (
        <Canvas
          dpr={[1, 2]}
          frameloop={on ? "always" : "never"}
          style={{ width: "100%", height: "100%", display: "block" }}
          camera={{ fov: 28, near: 0.1, far: 50 }}
          gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.05;
          }}
        >
          <HeroSquadScene mood={mood} onMood={onMood} />
        </Canvas>
      )}
    </div>
  );
}
