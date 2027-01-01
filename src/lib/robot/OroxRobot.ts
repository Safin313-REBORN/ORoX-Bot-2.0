// ORoX 3D robot - procedural three.js model that matches the supplied character render
// (charcoal clay body, orange glowing screen rim, two orange rounded-square eyes, orange ear pods).
// Units: head width 2.0, total height about 2.3, feet on y = 0, face looks toward +z.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { drawVisorFace, type VisorFaceSpec } from "@/lib/robot/visorFaces";

export const COLORS = {
  body: "#2b2b2d",
  bodySheen: "#4a4a4d",
  orange: "#FF8408",
  orangeGlow: "#FF9E24",
  screen: "#121214",
  heart: "#FF6F7D",
  dizzy: "#9DB4FF",
} as const;

// Fitted to the supplied turnaround render by silhouette optimisation (front, back, both sides, top; 173 px per unit; mean IoU 0.96). Do not edit by hand.
export const SPEC = {
  head: {
    a: 0.99,
    bT: 0.88,
    bB: 0.745,
    cF: 0.675,
    cB: 0.677,
    p: 2.0,
    qx: 3.15,
    qzF: 3.35,
    qzB: 2.687,
    y: 1.54,
  },
  screen: { hw: 0.855, hh: 0.605, r: 0.46, cy: 0.045 },
  eye: { w: 0.295, h: 0.305, r: 0.075, gap: 0.072, dy: -0.095 },
  ear: { x: 1.045, y: -0.04, z: -0.04, rx: 0.125, ry: 0.395, rz: 0.36 },
  torso: {
    a: 0.545,
    b: 0.515,
    c: 0.355,
    p: 3.0,
    q: 4.561,
    y: 0.505,
    archW: 0.215,
    archH: 0.125,
  },
  arm: { x: 0.555, y: 0.615, rx: 0.145, ry: 0.202, rz: 0.145, rot: 0.44 },
} as const;

function sq(
  a: number,
  bT: number,
  bB: number,
  cF: number,
  cB: number,
  p: number,
  qx: number,
  qzF: number,
  qzB: number,
  ws = 72,
  hs = 48
): THREE.BufferGeometry {
  let g: THREE.BufferGeometry = new THREE.SphereGeometry(1, ws, hs);
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const b = y >= 0 ? bT : bB;
    const c = z >= 0 ? cF : cB;
    const ax = Math.pow(Math.abs(x / a), p);
    const az = Math.pow(Math.abs(z / c), p);
    const r = Math.pow(ax + az, 1 / p);
    const w = ax + az > 0 ? az / (ax + az) : 0.5;
    const q = qx + ((z >= 0 ? qzF : qzB) - qx) * w;
    const s = Math.pow(Math.pow(r, q) + Math.pow(Math.abs(y / b), q), -1 / q);
    pos.setXYZ(i, x * s, y * s, z * s);
  }
  g = mergeVertices(g, 1e-4);
  g.computeVertexNormals();
  return g;
}

function groundCut(
  g: THREE.BufferGeometry,
  yGround: number,
  archW: number,
  archH: number
): THREE.BufferGeometry {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(p.getX(i));
    let top = yGround;
    if (x < archW) {
      top = yGround + archH * Math.sqrt(1 - (x / archW) * (x / archW));
    }
    if (p.getY(i) < top) p.setY(i, top);
  }
  g.computeVertexNormals();
  return g;
}

const roundZ = (x: number, y: number): number => {
  const h = SPEC.head;
  const b = y >= 0 ? h.bT : h.bB;
  const F = (z: number) => {
    const ax = Math.pow(Math.abs(x / h.a), h.p);
    const az = Math.pow(Math.abs(z / h.cF), h.p);
    const r = Math.pow(ax + az, 1 / h.p);
    const w = ax + az > 0 ? az / (ax + az) : 0.5;
    const q = h.qx + (h.qzF - h.qx) * w;
    return Math.pow(r, q) + Math.pow(Math.abs(y / b), q) - 1;
  };
  if (F(0) >= 0) return 0;
  let lo = 0;
  let hi: number = h.cF;
  for (let i = 0; i < 28; i++) {
    const m = (lo + hi) / 2;
    if (F(m) < 0) lo = m;
    else hi = m;
  }
  return lo;
};

const sstep = (e0: number, e1: number, v: number): number => {
  const t = Math.min(1, Math.max(0, (v - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

const flatFront = (x: number, y: number, zOld: number): number => {
  const h = SPEC.head;
  const b = y >= 0 ? h.bT : h.bB;
  const v = 1 - Math.pow(Math.abs(y / b), h.qzF);
  if (v <= 0) return zOld;
  const zc = h.cF * Math.pow(v, 1 / h.qzF);
  const u = Math.pow(Math.abs(x / h.a), 4.5);
  const zf = u >= 1 ? 0 : zc * Math.pow(1 - u, 1 / 4.5);
  const m = sstep(0, 0.5, zOld / h.cF);
  return zOld + (zf - zOld) * m;
};

const frontZ = (x: number, y: number): number =>
  flatFront(x, y, roundZ(x, y));

const backZ = (x: number, y: number): number => {
  const h = SPEC.head;
  const b = y >= 0 ? h.bT : h.bB;
  const F = (z: number) => {
    const ax = Math.pow(Math.abs(x / h.a), h.p);
    const az = Math.pow(Math.abs(z / h.cB), h.p);
    const r = Math.pow(ax + az, 1 / h.p);
    const w = ax + az > 0 ? az / (ax + az) : 0.5;
    const q = h.qx + (h.qzB - h.qx) * w;
    return Math.pow(r, q) + Math.pow(Math.abs(y / b), q) - 1;
  };
  if (F(0) >= 0) return 0;
  let lo = 0;
  let hi: number = h.cB;
  for (let i = 0; i < 28; i++) {
    const m = (lo + hi) / 2;
    if (F(m) < 0) lo = m;
    else hi = m;
  }
  return -lo;
};

function flattenHead(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    if (z > 0) p.setZ(i, flatFront(p.getX(i), p.getY(i), z));
  }
  g.computeVertexNormals();
  return g;
}

function outline(
  hw: number,
  hh: number,
  r: number,
  oy = 0,
  seg = 18,
  lin = 20
): THREE.Vector2[] {
  const cs: Array<[number, number, number]> = [
    [hw - r, hh - r, 0],
    [-(hw - r), hh - r, Math.PI / 2],
    [-(hw - r), -(hh - r), Math.PI],
    [hw - r, -(hh - r), Math.PI * 1.5],
  ];
  const pts: THREE.Vector2[] = [];
  cs.forEach(([cx, cy, a0], k) => {
    const arc: THREE.Vector2[] = [];
    for (let i = 0; i <= seg; i++) {
      const a = a0 + ((i / seg) * Math.PI) / 2;
      arc.push(new THREE.Vector2(cx + r * Math.cos(a), oy + cy + r * Math.sin(a)));
    }
    pts.push(...arc);
    const [nx, ny, na] = cs[(k + 1) % 4];
    const from = arc[arc.length - 1];
    const to = new THREE.Vector2(
      nx + r * Math.cos(na),
      oy + ny + r * Math.sin(na)
    );
    for (let j = 1; j < lin; j++) pts.push(from.clone().lerp(to, j / lin));
  });
  return pts;
}

function conformedPanel(
  pts: THREE.Vector2[],
  off: number,
  oy = 0,
  rings = 16
): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  const n = pts.length;
  pos.push(0, oy, frontZ(0, oy) + off);
  for (let k = 1; k <= rings; k++) {
    const s = k / rings;
    for (const p of pts) {
      const y = oy + (p.y - oy) * s;
      pos.push(p.x * s, y, frontZ(p.x * s, y) + off);
    }
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    idx.push(0, 1 + i, 1 + j);
  }
  for (let k = 1; k < rings; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = 1 + (k - 1) * n + i;
      const b = 1 + (k - 1) * n + j;
      const c = 1 + k * n + i;
      const d = 1 + k * n + j;
      idx.push(a, d, b, a, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function rrShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

const ext = (shape: THREE.Shape, d = 0.018, b = 0.008) =>
  new THREE.ExtrudeGeometry(shape, {
    depth: d,
    bevelEnabled: true,
    bevelSize: b,
    bevelThickness: b,
    bevelSegments: 3,
    curveSegments: 14,
  });

function heartShape(s = 0.16): THREE.Shape {
  const h = new THREE.Shape();
  h.moveTo(0, -s);
  h.bezierCurveTo(-s * 1.6, -s * 0.1, -s * 0.9, s * 1.0, 0, s * 0.45);
  h.bezierCurveTo(s * 0.9, s * 1.0, s * 1.6, -s * 0.1, 0, -s);
  return h;
}

function zShape(): THREE.Shape {
  const s = new THREE.Shape();
  const pts: Array<[number, number]> = [
    [-0.06, 0.06],
    [0.06, 0.06],
    [0.06, 0.04],
    [-0.02, -0.04],
    [0.06, -0.04],
    [0.06, -0.06],
    [-0.06, -0.06],
    [-0.06, -0.04],
    [0.02, 0.04],
    [-0.06, 0.04],
  ];
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  return s;
}

export type OroxMoodName =
  | "idle"
  | "happy"
  | "love"
  | "sleepy"
  | "dizzy"
  | "wink"
  | "surprised"
  | "angry"
  | "focus"
  | "talk";

export const MOODS: Record<OroxMoodName, Partial<Record<MoodKey, number>>> = {
  idle: { eyes: 1, sx: 1, sy: 1, rot: 0, droop: 0 },
  happy: { arcs: 1, smile: 1 },
  love: { hearts: 1 },
  sleepy: { eyes: 1, sx: 1.1, sy: 0.12, droop: 0.32, zz: 1 },
  dizzy: { rings: 1, wob: 1 },
  wink: { eyes: 1, sx: 1, sy: 1, closeR: 1 },
  surprised: { eyes: 1, sx: 1.12, sy: 1.35 },
  angry: { eyes: 1, sx: 1, sy: 0.62, rot: 0.3 },
  focus: { eyes: 1, sx: 1.25, sy: 0.4 },
  talk: { eyes: 1, sx: 1, sy: 1, mouth: 1 },
};

const KEYS = [
  "eyes",
  "arcs",
  "smile",
  "hearts",
  "rings",
  "zz",
  "mouth",
  "sx",
  "sy",
  "rot",
  "closeR",
  "droop",
  "wob",
] as const;

type MoodKey = (typeof KEYS)[number];

const DEFAULT: Record<MoodKey, number> = {
  eyes: 0,
  arcs: 0,
  smile: 0,
  hearts: 0,
  rings: 0,
  zz: 0,
  mouth: 0,
  sx: 1,
  sy: 1,
  rot: 0,
  closeR: 0,
  droop: 0,
  wob: 0,
};

export type AnchorName =
  | "touch"
  | "display"
  | "speaker"
  | "wireless"
  | "body"
  | "motion"
  | "mic"
  | "usbc"
  | "battery"
  | "motor"
  | "power";

export interface OroxRobotInstance {
  root: THREE.Group;
  head: THREE.Group;
  face: THREE.Group;
  setMood: (name: OroxMoodName) => void;
  setVisorFace: (spec: VisorFaceSpec | null) => void;
  readonly mood: OroxMoodName;
  emitHearts: (n?: number) => void;
  setLook: (x: number, y: number) => void;
  setYaw: (r: number) => void;
  setXray: (x: number) => void;
  setHighlightedPart: (name: AnchorName | null) => void;
  readonly xray: number;
  setPartVisibility: (showHead: boolean, showTorso: boolean) => void;
  setNightDim: (dim: number) => void;
  getAnchor: (name: AnchorName, out?: THREE.Vector3) => THREE.Vector3;
  anchorNames: AnchorName[];
  tap: () => void;
  hold: (on: boolean) => void;
  speak: (on: boolean) => void;
  update: (dt: number, t: number, reducedMotion?: boolean) => void;
  dispose: () => void;
}

export function createRobot({ detail = 1 }: { detail?: number } = {}): OroxRobotInstance {
  const root = new THREE.Group();
  root.name = "ORoX";

  const body = new THREE.MeshPhysicalMaterial({
    color: COLORS.body,
    roughness: 0.86,
    metalness: 0,
    sheen: 0.6,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color(COLORS.bodySheen),
  });
  const clay = new THREE.MeshStandardMaterial({
    color: COLORS.orange,
    roughness: 0.62,
    metalness: 0,
    emissive: new THREE.Color("#3a1c00"),
    emissiveIntensity: 0.6,
  });
  const glow = new THREE.MeshStandardMaterial({
    color: "#1a0c00",
    roughness: 0.5,
    emissive: new THREE.Color(COLORS.orange),
    emissiveIntensity: 1.0,
    toneMapped: false,
  });
  const screenM = new THREE.MeshPhysicalMaterial({
    color: COLORS.screen,
    roughness: 0.62,
    metalness: 0,
    clearcoat: 0.08,
    clearcoatRoughness: 0.55,
  });

  const ws = Math.round(72 * detail);
  const hs = Math.round(48 * detail);

  // ---- lower body
  const T = SPEC.torso;
  const Ar = SPEC.arm;
  const torso = new THREE.Mesh(
    groundCut(
      sq(T.a, T.b, T.b, T.c, T.c, T.p, T.q, T.q, T.q, ws, hs),
      -T.y,
      T.archW,
      T.archH
    ),
    body
  );
  torso.name = "Torso";
  torso.position.y = T.y;
  root.add(torso);

  const arms = [-1, 1].map((s) => {
    const g = new THREE.Group();
    g.name = "Arm";
    g.position.set(s * Ar.x, Ar.y, 0);
    g.add(
      new THREE.Mesh(
        sq(Ar.rx, Ar.ry, Ar.ry, Ar.rz, Ar.rz, 2, 2, 2, 2, 40, 28),
        body
      )
    );
    g.rotation.z = s * Ar.rot;
    root.add(g);
    return g;
  });

  // ---- head group
  const head = new THREE.Group();
  head.name = "Head";
  head.position.y = SPEC.head.y;
  root.add(head);

  const H = SPEC.head;
  head.add(
    new THREE.Mesh(
      flattenHead(
        sq(H.a, H.bT, H.bB, H.cF, H.cB, H.p, H.qx, H.qzF, H.qzB, ws, hs)
      ),
      body
    )
  );

  [-1, 1].forEach((s) => {
    const m = new THREE.Mesh(
      sq(
        SPEC.ear.ry,
        SPEC.ear.rx,
        SPEC.ear.rx,
        SPEC.ear.rz,
        SPEC.ear.rz,
        2.2,
        2.2,
        2.2,
        2.2,
        48,
        32
      ),
      clay
    );
    m.rotation.z = Math.PI / 2;
    m.name = "Ear";
    m.position.set(s * SPEC.ear.x, SPEC.ear.y, SPEC.ear.z);
    head.add(m);
  });

  const SC = SPEC.screen;
  const ol = outline(SC.hw, SC.hh, SC.r, SC.cy);
  const panel = new THREE.Mesh(conformedPanel(ol, 0.026, SC.cy, 20), screenM);
  panel.name = "Screen";
  head.add(panel);

  const rimCurve = new THREE.CatmullRomCurve3(
    ol.map((p) => new THREE.Vector3(p.x, p.y, frontZ(p.x, p.y) + 0.04)),
    true
  );
  const rim = new THREE.Mesh(
    new THREE.TubeGeometry(rimCurve, Math.round(420 * detail), 0.042, 12, true),
    glow
  );
  rim.name = "Rim";
  head.add(rim);

  // ---- face
  const face = new THREE.Group();
  face.name = "Face";
  face.position.set(0, SC.cy, frontZ(0, SC.cy) + 0.05);
  head.add(face);

  const E = SPEC.eye;
  const ex = (E.w + E.gap) / 2;
  const mk = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x: number,
    y: number,
    z = 0
  ) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    return m;
  };

  const eyeGeo = ext(rrShape(E.w, E.h, E.r)).translate(0, 0, -0.009);
  const eyes = [mk(eyeGeo, glow, -ex, E.dy), mk(eyeGeo, glow, ex, E.dy)];

  const heartMat = new THREE.MeshStandardMaterial({
    color: "#1a0508",
    emissive: new THREE.Color(COLORS.heart),
    emissiveIntensity: 1.0,
    toneMapped: false,
  });
  const heartGeo = ext(heartShape(0.15), 0.02, 0.006).translate(0, 0.02, -0.01);
  const hearts = [mk(heartGeo, heartMat, -ex, E.dy), mk(heartGeo, heartMat, ex, E.dy)];

  const arcG = new THREE.TorusGeometry(0.14, 0.036, 12, 32, Math.PI);
  const cap = new THREE.SphereGeometry(0.036, 12, 10);
  const mkArc = (x: number) => {
    const g = new THREE.Group();
    g.position.set(x, E.dy - 0.05, 0);
    g.add(new THREE.Mesh(arcG, glow), mk(cap, glow, 0.14, 0), mk(cap, glow, -0.14, 0));
    return g;
  };
  const arcs = [mkArc(-ex), mkArc(ex)];

  const smile = new THREE.Group();
  smile.position.set(0, E.dy - 0.2, 0);
  {
    const s = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.028, 10, 28, Math.PI),
      glow
    );
    s.rotation.z = Math.PI;
    smile.add(
      s,
      mk(new THREE.SphereGeometry(0.028, 10, 8), glow, 0.11, 0),
      mk(new THREE.SphereGeometry(0.028, 10, 8), glow, -0.11, 0)
    );
  }

  const ringG = new THREE.TorusGeometry(0.13, 0.03, 10, 36, Math.PI * 1.6);
  const dizzyM = new THREE.MeshStandardMaterial({
    color: "#06080f",
    emissive: new THREE.Color(COLORS.dizzy),
    emissiveIntensity: 1.0,
    toneMapped: false,
  });
  const rings = [mk(ringG, dizzyM, -ex, E.dy), mk(ringG, dizzyM, ex, E.dy)];

  const mouth = mk(
    ext(rrShape(0.2, 0.05, 0.025), 0.016, 0.006).translate(0, 0, -0.008),
    glow,
    0,
    E.dy - 0.22
  );

  const zzG = ext(zShape(), 0.014, 0.004);
  const zz = [0, 1, 2].map((i) => {
    const m = mk(zzG, glow, 0.5 + i * 0.1, 0.18 + i * 0.1, 0.01);
    m.userData.i = i;
    return m;
  });

  const heartPool = Array.from({ length: 6 }, () => {
    const mat = heartMat.clone();
    mat.transparent = true;
    const m = new THREE.Mesh(ext(heartShape(0.09), 0.02, 0.004), mat);
    m.visible = false;
    m.userData = { t: 1, vx: 0 };
    root.add(m);
    return m;
  });

  face.add(...eyes, ...hearts, ...arcs, smile, ...rings, mouth, ...zz);

  // ---- 108-face animated visor overlay (CanvasTexture)
  let activeVisorFace: VisorFaceSpec | null = null;
  const visorCanvas =
    typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (visorCanvas) {
    visorCanvas.width = 256;
    visorCanvas.height = 184;
  }
  const visorCtx = visorCanvas ? visorCanvas.getContext("2d") : null;
  const visorTex = visorCanvas ? new THREE.CanvasTexture(visorCanvas) : null;
  if (visorTex) {
    visorTex.colorSpace = THREE.SRGBColorSpace;
  }
  const visorMat = new THREE.MeshBasicMaterial({
    map: visorTex,
    transparent: true,
    toneMapped: false,
    depthWrite: false,
  });
  const visorPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(SC.hw * 1.62, SC.hh * 1.62),
    visorMat
  );
  visorPlane.position.set(0, -0.02, 0.016);
  visorPlane.visible = false;
  face.add(visorPlane);

  // ---- rear physical shell details (flush with back surface)
  const rearShell = new THREE.Group();
  rearShell.name = "RearDetails";
  head.add(rearShell);

  const portRecessMat = new THREE.MeshStandardMaterial({
    color: "#151518",
    roughness: 0.72,
    metalness: 0.15,
  });
  const seamLineMat = new THREE.LineBasicMaterial({
    color: "#52525b",
    transparent: true,
    opacity: 0.85,
  });
  const portTongueMat = new THREE.MeshStandardMaterial({
    color: "#71717a",
    roughness: 0.4,
    metalness: 0.65,
  });

  // Battery bay seam outline (top-center back)
  const batBayGeo = new THREE.BoxGeometry(0.84, 0.34, 0.02);
  const batBayEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(batBayGeo),
    seamLineMat
  );
  batBayEdges.position.set(0, 0.2, backZ(0, 0.2) - 0.008);
  batBayGeo.dispose();
  rearShell.add(batBayEdges);

  // Microphone recessed pill (viewer's back-left = +x)
  const micRecess = new THREE.Mesh(
    ext(rrShape(0.2, 0.12, 0.05), 0.012, 0.004),
    portRecessMat
  );
  micRecess.position.set(0.58, -0.08, backZ(0.58, -0.08) - 0.012);
  const micHole = new THREE.Mesh(
    ext(rrShape(0.08, 0.032, 0.015), 0.01, 0.002),
    portTongueMat
  );
  micHole.position.set(0.58, -0.08, backZ(0.58, -0.08) - 0.016);
  rearShell.add(micRecess, micHole);

  // USB-C recessed port (viewer's back-lower-left = +x)
  const usbcBezel = new THREE.Mesh(
    ext(rrShape(0.24, 0.11, 0.045), 0.014, 0.004),
    portRecessMat
  );
  usbcBezel.position.set(0.4, -0.36, backZ(0.4, -0.36) - 0.012);
  const usbcTongue = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.022, 0.012),
    portTongueMat
  );
  usbcTongue.position.set(0.4, -0.36, backZ(0.4, -0.36) - 0.017);
  rearShell.add(usbcBezel, usbcTongue);

  // Power ON/OFF slide switch (viewer's back-lower-right = -x)
  const pwrSlot = new THREE.Mesh(
    ext(rrShape(0.2, 0.095, 0.045), 0.012, 0.003),
    portRecessMat
  );
  pwrSlot.position.set(-0.4, -0.36, backZ(-0.4, -0.36) - 0.012);
  const pwrKnob = new THREE.Mesh(
    ext(rrShape(0.075, 0.068, 0.03), 0.018, 0.004),
    clay
  );
  pwrKnob.position.set(-0.44, -0.36, backZ(-0.4, -0.36) - 0.02);
  rearShell.add(pwrSlot, pwrKnob);

  // ---- internals for the Anatomy / X-ray view
  const internals = new THREE.Group();
  internals.name = "Internals";
  internals.visible = false;
  root.add(internals);

  const partMaterials = new Map<
    AnchorName,
    { edge: THREE.LineBasicMaterial; fill: THREE.MeshStandardMaterial }
  >();
  const defaultBoardEdge = new THREE.LineBasicMaterial({
    color: COLORS.orange,
    transparent: true,
    opacity: 0,
  });
  const defaultBoardFill = new THREE.MeshStandardMaterial({
    color: "#17171a",
    roughness: 0.5,
    metalness: 0.3,
    transparent: true,
    opacity: 0,
  });

  const anchors: Partial<Record<AnchorName, THREE.Group>> = {};
  let highlightedPart: AnchorName | null = null;

  const getPartMats = (name: AnchorName | "board") => {
    if (name === "board") {
      return { edge: defaultBoardEdge, fill: defaultBoardFill };
    }
    let mats = partMaterials.get(name);
    if (!mats) {
      mats = {
        edge: new THREE.LineBasicMaterial({
          color: COLORS.orange,
          transparent: true,
          opacity: 0,
        }),
        fill: new THREE.MeshStandardMaterial({
          color: "#17171a",
          roughness: 0.45,
          metalness: 0.3,
          emissive: new THREE.Color(COLORS.orange),
          emissiveIntensity: 0,
          transparent: true,
          opacity: 0,
        }),
      };
      partMaterials.set(name, mats);
    }
    return mats;
  };

  const part = (
    name: AnchorName | "board",
    geo: THREE.BufferGeometry,
    pos: [number, number, number],
    rot?: [number, number, number] | null,
    wire?: boolean
  ) => {
    const mats = getPartMats(name);
    const g = new THREE.Group();
    g.name = name;
    g.position.set(...pos);
    if (rot) g.rotation.set(...rot);
    if (!wire) g.add(new THREE.Mesh(geo, mats.fill));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), mats.edge));
    internals.add(g);
    if (name !== "board") {
      anchors[name] = g;
    }
    return g;
  };

  // Front view components (5)
  part("touch", new THREE.BoxGeometry(0.9, 0.05, 0.3), [0, 2.34, 0.05]);
  part("display", new THREE.BoxGeometry(1.5, 1.0, 0.06), [0, 1.58, 0.52]);

  // Dual speakers (L & R inside orange ear pods)
  {
    const speakerMats = getPartMats("speaker");
    const speakerGroup = new THREE.Group();
    speakerGroup.name = "speaker";
    [-0.98, 0.98].forEach((sx) => {
      const driverGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.09, 28);
      const driver = new THREE.Group();
      driver.position.set(sx, 1.5, -0.04);
      driver.rotation.set(0, 0, Math.PI / 2);
      driver.add(new THREE.Mesh(driverGeo, speakerMats.fill));
      driver.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(driverGeo),
          speakerMats.edge
        )
      );
      speakerGroup.add(driver);
    });
    internals.add(speakerGroup);
    anchors.speaker = speakerGroup;
  }

  part("wireless", new THREE.BoxGeometry(0.28, 0.18, 0.06), [-0.48, 1.12, 0.28]);
  part("body", new THREE.BoxGeometry(0.95, 0.88, 0.62), [0, 0.5, 0], null, true);

  // Back view components (6)
  part("board", new THREE.BoxGeometry(0.56, 0.52, 0.04), [0, 0.52, 0]);
  part(
    "battery",
    new THREE.BoxGeometry(0.86, 0.36, 0.14),
    [0, 1.74, -0.42],
    null,
    true
  );
  part("motion", new THREE.BoxGeometry(0.16, 0.16, 0.08), [0.56, 1.58, -0.36]);
  part(
    "mic",
    new THREE.CylinderGeometry(0.055, 0.055, 0.06, 16),
    [0.58, 1.46, -0.54],
    [Math.PI / 2, 0, 0]
  );
  part("usbc", new THREE.BoxGeometry(0.24, 0.11, 0.12), [0.4, 1.18, -0.56]);
  part(
    "motor",
    new THREE.CylinderGeometry(0.09, 0.09, 0.26, 20),
    [-0.56, 1.44, -0.36],
    [0, 0, Math.PI / 2]
  );
  part("power", new THREE.BoxGeometry(0.22, 0.1, 0.1), [-0.4, 1.18, -0.56]);

  let xr = 0;

  const syncInternalOpacity = () => {
    const hasHighlight = highlightedPart !== null;
    defaultBoardFill.opacity = xr * 0.45;
    defaultBoardEdge.opacity = xr * (hasHighlight ? 0.25 : 0.65);

    partMaterials.forEach((mats, name) => {
      const isActive = name === highlightedPart;
      if (isActive) {
        mats.edge.color.set(COLORS.orangeGlow);
        mats.edge.opacity = Math.max(0.95, xr);
        mats.fill.opacity = Math.max(0.7, xr * 0.92);
        mats.fill.emissiveIntensity = 0.55;
      } else {
        mats.edge.color.set(COLORS.orange);
        mats.edge.opacity = xr * (hasHighlight ? 0.35 : 0.85);
        mats.fill.opacity = xr * (hasHighlight ? 0.32 : 0.78);
        mats.fill.emissiveIntensity = 0;
      }
    });
  };

  // contact shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1, 48),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        "varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 v;void main(){float d=length(v);gl_FragColor=vec4(0.,0.,0.,.55*smoothstep(1.,.0,d)*smoothstep(1.,.0,d));}",
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(1.15, 0.8, 1);
  shadow.position.y = 0.002;
  shadow.name = "Shadow";
  root.add(shadow);

  // ---- state
  const cur: Record<MoodKey, number> = { ...DEFAULT };
  let target: Record<MoodKey, number> = { ...DEFAULT, ...MOODS.idle };
  let moodName: OroxMoodName = "idle";
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  let blinkT = 3;
  let blinkV = 0;
  let bounce = 0;
  let bv = 0;
  let purr = 0;
  let spk = 0;
  let yaw = 0;
  let curYaw = 0;

  function setMood(n: OroxMoodName) {
    moodName = MOODS[n] ? n : "idle";
    target = { ...DEFAULT, ...MOODS[moodName] };
  }

  function emitHearts(n = 1) {
    for (let i = 0; i < n; i++) {
      const h = heartPool.find((x) => !x.visible);
      if (!h) return;
      h.visible = true;
      h.userData = { t: 0, vx: (Math.random() - 0.5) * 0.5 };
      h.position.set((Math.random() - 0.5) * 0.5, 1.9, 0.6);
    }
  }

  const baseBodyColor = new THREE.Color(COLORS.body);
  const dimBodyColor = new THREE.Color("#141416");

  const api: OroxRobotInstance = {
    root,
    head,
    face,
    setMood,
    setVisorFace(spec) {
      activeVisorFace = spec;
      if (!spec) {
        visorPlane.visible = false;
      }
    },
    get mood() {
      return moodName;
    },
    emitHearts,
    setLook(x, y) {
      look.tx = THREE.MathUtils.clamp(x, -1, 1);
      look.ty = THREE.MathUtils.clamp(y, -1, 1);
    },
    setYaw(r) {
      yaw = r;
    },
    setXray(x) {
      x = THREE.MathUtils.clamp(x, 0, 1);
      if (x === xr) return;
      xr = x;
      const on = x > 0.01;
      for (const m of [body, clay, screenM, portRecessMat, portTongueMat]) {
        if (m.transparent !== on) {
          m.transparent = on;
          m.needsUpdate = true;
        }
        m.opacity = 1 - 0.9 * x;
        m.depthWrite = x < 0.5;
      }
      seamLineMat.opacity = 0.85 * (1 - 0.85 * x);
      internals.visible = on;
      syncInternalOpacity();
    },
    setHighlightedPart(name) {
      highlightedPart = name;
      syncInternalOpacity();
    },
    get xray() {
      return xr;
    },
    setPartVisibility(showHead, showTorso) {
      head.visible = showHead;
      torso.visible = showTorso;
      arms.forEach((a) => {
        a.visible = showTorso;
      });
    },
    setNightDim(dim) {
      const d = THREE.MathUtils.clamp(dim, 0, 1);
      body.color.copy(baseBodyColor).lerp(dimBodyColor, d);
    },
    getAnchor(name, out = new THREE.Vector3()) {
      const g = anchors[name];
      return g ? g.getWorldPosition(out) : out;
    },
    anchorNames: [
      "touch",
      "display",
      "speaker",
      "wireless",
      "body",
      "motion",
      "mic",
      "usbc",
      "battery",
      "motor",
      "power",
    ],
    tap() {
      bv = 3.2;
      emitHearts(1);
    },
    hold(on) {
      purr = on ? 1 : 0;
    },
    speak(on) {
      spk = on ? 1 : 0;
    },
    update(dt, t, reducedMotion = false) {
      dt = Math.min(dt, 0.05);
      const k = 1 - Math.exp(-dt * 12);
      for (const key of KEYS) {
        cur[key] += (target[key] - cur[key]) * k;
      }

      if (reducedMotion) {
        look.x = 0;
        look.y = 0;
      } else {
        look.x += (look.tx - look.x) * (1 - Math.exp(-dt * 8));
        look.y += (look.ty - look.y) * (1 - Math.exp(-dt * 8));
      }

      blinkT -= dt;
      if (blinkT < 0) {
        blinkT = 3 + Math.random() * 3;
        blinkV = 1;
      }
      blinkV = Math.max(0, blinkV - dt * 7);
      const blink = reducedMotion
        ? 1
        : 1 - 0.92 * Math.sin(Math.min(1, blinkV) * Math.PI);

      bv += (-60 * bounce - 7 * bv) * dt;
      bounce += bv * dt;

      const breathe = reducedMotion ? 1 : 1 + Math.sin(t * 1.8) * 0.012;
      const wob = reducedMotion ? 0 : cur.wob;

      if (reducedMotion) {
        curYaw = yaw;
      } else {
        curYaw += (yaw - curYaw) * (1 - Math.exp(-dt * 7));
      }
      root.rotation.y = curYaw + (reducedMotion ? 0 : Math.sin(t * 0.6) * 0.03);
      root.position.x = purr && !reducedMotion ? Math.sin(t * 95) * 0.006 : 0;
      root.scale.set(1 - bounce * 0.04, 1 + bounce * 0.07, 1 - bounce * 0.04);
      torso.scale.y = breathe;

      head.position.y =
        SPEC.head.y +
        (reducedMotion ? 0 : Math.sin(t * 1.8 + 0.4) * 0.012) -
        cur.droop * 0.05;
      head.rotation.y = look.x * 0.38;
      head.rotation.x = -look.y * 0.2 + cur.droop;
      head.rotation.z =
        (reducedMotion ? 0 : Math.sin(t * 7) * 0.12 * wob) +
        (purr && !reducedMotion ? Math.sin(t * 60) * 0.01 : 0);

      arms.forEach((a, i) => {
        const s = i ? 1 : -1;
        a.rotation.z =
          s *
          (Ar.rot +
            (reducedMotion ? 0 : Math.sin(t * 1.8 + i) * 0.03) +
            (purr && !reducedMotion ? Math.sin(t * 40) * 0.05 : 0) +
            wob * Math.sin(t * 9 + i * 3) * 0.3);
      });

      face.position.x = look.x * 0.05;
      face.position.y = SC.cy + look.y * 0.035;

      const vis = (o: THREE.Object3D, v: number) => {
        o.visible = v > 0.02;
        o.scale.setScalar(Math.max(v, 0.0001));
      };

      const usingVisorCanvas = Boolean(activeVisorFace && visorCtx && visorTex && xr < 0.05);
      visorPlane.visible = usingVisorCanvas;
      if (usingVisorCanvas && activeVisorFace && visorCtx && visorTex) {
        drawVisorFace(
          visorCtx,
          256,
          184,
          activeVisorFace,
          reducedMotion ? 0 : t
        );
        visorTex.needsUpdate = true;
      }

      const sy = cur.sy * (cur.eyes > 0.5 ? blink : 1);
      eyes.forEach((m, i) => {
        const close = i ? cur.closeR : 0;
        const e = usingVisorCanvas ? 0 : cur.eyes;
        m.visible = e > 0.02;
        m.scale.set(
          cur.sx * e,
          Math.max(sy * (1 - 0.88 * close) * e, 0.0001),
          1
        );
        m.rotation.z = (i ? -1 : 1) * cur.rot;
      });

      hearts.forEach((h) => {
        vis(h, usingVisorCanvas ? 0 : cur.hearts);
        if (!reducedMotion) {
          h.rotation.y = Math.sin(t * 3) * 0.2;
          if (cur.hearts > 0.5) h.scale.multiplyScalar(1 + Math.sin(t * 10) * 0.06);
        }
      });

      arcs.forEach((a) => vis(a, usingVisorCanvas ? 0 : cur.arcs));
      vis(smile, usingVisorCanvas ? 0 : cur.smile);
      rings.forEach((r, i) => {
        vis(r, usingVisorCanvas ? 0 : cur.rings);
        if (!reducedMotion) r.rotation.z = t * (i ? -7 : 7);
      });

      mouth.visible = !usingVisorCanvas && cur.mouth > 0.02;
      mouth.scale.set(
        Math.max(cur.mouth, 0.001),
        Math.max(
          cur.mouth *
            (spk || moodName === "talk"
              ? 0.35 + 0.65 * Math.abs(Math.sin(t * 14))
              : 0.4),
          0.001
        ),
        1
      );

      zz.forEach((m) => {
        const p = (t * 0.5 + (m.userData.i as number) * 0.33) % 1;
        m.visible = !usingVisorCanvas && cur.zz > 0.05;
        m.position.y = 0.36 + p * 0.36;
        m.position.x = 0.6 + p * 0.14;
        m.scale.setScalar(cur.zz * (0.58 + p * 0.45));
      });

      heartPool.forEach((h) => {
        if (!h.visible) return;
        const u = h.userData as { t: number; vx: number };
        u.t += dt;
        h.position.y += dt * 0.7;
        h.position.x += u.vx * dt;
        (h.material as THREE.MeshStandardMaterial).opacity = Math.max(
          0,
          1 - u.t / 1.4
        );
        h.scale.setScalar(0.8 + u.t * 0.7);
        if (u.t > 1.4) h.visible = false;
      });

      if (spk && !reducedMotion) {
        face.position.y += Math.sin(t * 14) * 0.004;
      }
    },
    dispose() {
      visorTex?.dispose();
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const m = mesh.material;
        (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => x.dispose?.());
      });
    },
  };

  return api;
}
