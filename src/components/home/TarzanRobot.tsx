"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createRobot, type OroxMoodName } from "@/lib/robot/OroxRobot";

const TARZAN_MOODS: OroxMoodName[] = ["happy", "surprised", "wink", "love"];

function TarzanScene() {
  const { gl, scene, camera } = useThree();
  const pivotRef = useRef<THREE.Group>(null);
  const robotWrapRef = useRef<THREE.Group>(null);
  const reducedMotion = useRef(false);

  const robot = useMemo(() => createRobot({ detail: 0.65 }), []);

  const vineGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.05, -1.6, 0.04),
      new THREE.Vector3(0.04, -3.2, -0.02),
      new THREE.Vector3(0, -4.65, 0),
    ]);
    return new THREE.TubeGeometry(curve, 28, 0.035, 8, false);
  }, []);

  const vineMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#6b705c",
        roughness: 0.85,
        metalness: 0.05,
      }),
    []
  );

  const leafGeo = useMemo(() => new THREE.SphereGeometry(0.09, 10, 8), []);
  const leafMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#26E0C7",
        emissive: "#0f766e",
        emissiveIntensity: 0.35,
        roughness: 0.5,
      }),
    []
  );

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
    camera.position.set(0, -1.0, 7.1);
    camera.lookAt(0, -1.2, 0);
  }, [camera]);

  useEffect(() => {
    robot.setMood("happy");
    let idx = 0;
    const t = window.setInterval(() => {
      idx = (idx + 1) % TARZAN_MOODS.length;
      const m = TARZAN_MOODS[idx];
      robot.setMood(m);
      if (m === "love") robot.emitHearts(1);
    }, 2600);

    return () => {
      clearInterval(t);
      robot.dispose();
      vineGeo.dispose();
      vineMat.dispose();
      leafGeo.dispose();
      leafMat.dispose();
    };
  }, [robot, vineGeo, vineMat, leafGeo, leafMat]);

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const rm = reducedMotion.current;

    const swing = rm ? 0.05 : Math.sin(t * 1.6) * 0.16;
    if (pivotRef.current) {
      pivotRef.current.rotation.z = swing;
      pivotRef.current.rotation.y = rm ? -0.3 : -0.32 + Math.sin(t * 0.8) * 0.12;
    }

    robot.setLook(-0.25, Math.sin(t * 1.6) * 0.2);
    robot.update(dt, t + 1.2, rm);

    if (robotWrapRef.current) {
      robotWrapRef.current.position.set(0, -4.8, 0.12);
      robotWrapRef.current.scale.setScalar(0.64);
      robotWrapRef.current.rotation.z = rm ? 0 : Math.sin(t * 1.6 - 0.5) * 0.12;
    }
  });

  return (
    <>
      <hemisphereLight args={[0xffffff, 0x1a1a1a, 0.5]} />
      <directionalLight color="#fff3e6" intensity={2.1} position={[-2, 4, 4]} />
      <directionalLight color="#ff8a1f" intensity={2.0} position={[3, 2, -3]} />
      <group ref={pivotRef} position={[0, 2.55, 0]}>
        <mesh geometry={vineGeo} material={vineMat} />
        <mesh
          geometry={leafGeo}
          material={leafMat}
          position={[-0.08, -1.35, 0.05]}
          scale={[1.4, 0.65, 0.4]}
          rotation={[0, 0, 0.5]}
        />
        <mesh
          geometry={leafGeo}
          material={leafMat}
          position={[0.08, -2.55, 0.04]}
          scale={[1.3, 0.6, 0.4]}
          rotation={[0, 0, -0.45]}
        />
        <mesh
          geometry={leafGeo}
          material={leafMat}
          position={[-0.07, -3.7, 0.03]}
          scale={[1.2, 0.55, 0.4]}
          rotation={[0, 0, 0.4]}
        />
        <group ref={robotWrapRef}>
          <primitive object={robot.root} />
        </group>
      </group>
    </>
  );
}

export default function TarzanRobot({ className }: { className?: string }) {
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
      rootMargin: "150px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!webgl) return null;

  return (
    <div
      ref={ref}
      className={className}
      aria-hidden="true"
      style={{ width: "100%", height: "100%" }}
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={on ? "always" : "never"}
        camera={{ fov: 32, near: 0.1, far: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <TarzanScene />
      </Canvas>
    </div>
  );
}
