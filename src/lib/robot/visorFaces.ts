export type EyeStyle =
  | "idle"
  | "angry"
  | "dizzy"
  | "happy_arc"
  | "happy_bounce"
  | "love"
  | "wink_r"
  | "wink_l"
  | "sleepy"
  | "surprised"
  | "focus"
  | "star"
  | "sad"
  | "x_eyes"
  | "cool"
  | "pixel";

export type MouthFx =
  | "none"
  | "smile"
  | "cat"
  | "talk"
  | "o_mouth"
  | "flat"
  | "blush"
  | "tongue";

export interface VisorFaceSpec {
  id: string;
  eye: EyeStyle;
  fx: MouthFx;
}

const EYE_STYLES: EyeStyle[] = [
  "idle",
  "angry",
  "dizzy",
  "happy_arc",
  "happy_bounce",
  "love",
  "wink_r",
  "wink_l",
  "sleepy",
  "surprised",
  "focus",
  "star",
  "sad",
  "x_eyes",
  "cool",
  "pixel",
];

const MOUTH_FX: MouthFx[] = [
  "none",
  "smile",
  "cat",
  "talk",
  "o_mouth",
  "flat",
  "blush",
  "tongue",
];

export const VISOR_FACES: VisorFaceSpec[] = (() => {
  const list: VisorFaceSpec[] = [];
  let idx = 1;
  for (const eye of EYE_STYLES) {
    for (const fx of MOUTH_FX) {
      if (idx > 108) break;
      list.push({
        id: `${String(idx).padStart(3, "0")}_${eye}_${fx}`,
        eye,
        fx,
      });
      idx += 1;
    }
  }
  return list;
})();

const ORANGE = "#FF8408";
const ORANGE_BRIGHT = "#FFA224";
const ORANGE_DIM = "#B44E00";

function fillRoundedRect(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  r: number,
  color = ORANGE
) {
  const rad = Math.max(1, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
  const x = cx - w / 2;
  const y = cy - h / 2;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, rad);
  ctx.fill();
}

function strokeArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  a0Deg: number,
  a1Deg: number,
  width: number,
  color = ORANGE
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(cx, cy, r, (a0Deg * Math.PI) / 180, (a1Deg * Math.PI) / 180);
  ctx.stroke();
}

function fillHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number,
  color = ORANGE
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let k = 0; k <= 50; k++) {
    const t = (2 * Math.PI * k) / 50;
    const x = 16 * Math.sin(t) ** 3;
    const y = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );
    if (k === 0) ctx.moveTo(cx + x * s, cy + y * s);
    else ctx.lineTo(cx + x * s, cy + y * s);
  }
  ctx.closePath();
  ctx.fill();
}

function fillStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rOut: number,
  rIn: number,
  rot: number,
  color = ORANGE
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let k = 0; k < 10; k++) {
    const r = k % 2 === 0 ? rOut : rIn;
    const ang = rot + (k * Math.PI) / 5 - Math.PI / 2;
    const x = cx + r * Math.cos(ang);
    const y = cy + r * Math.sin(ang);
    if (k === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function strokeSpiral(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  maxR: number,
  rot: number,
  width: number
) {
  ctx.strokeStyle = ORANGE;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  const steps = 64;
  const turns = 2.5;
  for (let k = 0; k <= steps; k++) {
    const u = k / steps;
    const ang = u * turns * 2 * Math.PI - rot;
    const rad = u * maxR;
    const x = cx + Math.cos(ang) * rad;
    const y = cy + Math.sin(ang) * rad;
    if (k === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

export function drawVisorFace(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  spec: VisorFaceSpec,
  t: number
) {
  ctx.clearRect(0, 0, W, H);
  const p = (t * 0.7) % 1;
  const phase = t * 4.2;

  const lx = W * 0.34;
  const rx = W * 0.66;
  const cy = H * 0.47;
  const dx =
    spec.eye === "idle" || spec.eye === "focus" ? Math.sin(t * 1.6) * (W * 0.025) : 0;
  const dy =
    spec.eye === "happy_bounce" ? Math.sin(phase) * (H * 0.02) : 0;
  const blink = spec.eye === "idle" && (t % 3.6) > 3.42 ? 0.14 : 1;

  for (const [side, baseX] of [
    [-1, lx + dx],
    [1, rx + dx],
  ] as const) {
    const y = cy + dy;
    switch (spec.eye) {
      case "idle":
        fillRoundedRect(ctx, baseX, y, W * 0.21, Math.max(8, H * 0.24 * blink), W * 0.055);
        break;
      case "angry": {
        fillRoundedRect(ctx, baseX, y, W * 0.23, H * 0.2, W * 0.05);
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "#000";
        ctx.beginPath();
        const hw = W * 0.125;
        const yt = y - H * 0.115;
        const yi = y - H * 0.015;
        if (side === -1) {
          ctx.moveTo(baseX - hw, yt);
          ctx.lineTo(baseX + hw, yt);
          ctx.lineTo(baseX + hw, yi);
        } else {
          ctx.moveTo(baseX - hw, yt);
          ctx.lineTo(baseX + hw, yt);
          ctx.lineTo(baseX - hw, yi);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        break;
      }
      case "dizzy":
        strokeSpiral(ctx, baseX, y + H * 0.01, W * 0.12, t * 5, W * 0.028);
        break;
      case "happy_arc":
      case "happy_bounce":
        strokeArc(ctx, baseX, y + H * 0.03, W * 0.095, 195, 345, W * 0.038);
        break;
      case "love":
        fillHeart(ctx, baseX, y, (W / 256) * 1.8 * (1 + 0.1 * Math.sin(phase)));
        break;
      case "wink_r":
        if (side === -1) {
          fillRoundedRect(ctx, baseX, y, W * 0.21, H * 0.24, W * 0.055);
        } else {
          fillRoundedRect(ctx, baseX, y + H * 0.02, W * 0.21, H * 0.045, W * 0.022);
        }
        break;
      case "wink_l":
        if (side === 1) {
          fillRoundedRect(ctx, baseX, y, W * 0.21, H * 0.24, W * 0.055);
        } else {
          fillRoundedRect(ctx, baseX, y + H * 0.02, W * 0.21, H * 0.045, W * 0.022);
        }
        break;
      case "sleepy":
        fillRoundedRect(ctx, baseX, y + H * 0.03, W * 0.21, H * 0.042, W * 0.02);
        break;
      case "surprised": {
        const pop = 1 + 0.07 * Math.sin(phase);
        fillRoundedRect(ctx, baseX, y - H * 0.01, W * 0.19 * pop, H * 0.28 * pop, W * 0.075);
        break;
      }
      case "focus":
        fillRoundedRect(ctx, baseX, y, W * 0.23, H * 0.11, W * 0.035);
        break;
      case "star":
        fillStar(ctx, baseX, y, W * 0.115, W * 0.05, t * 1.4);
        break;
      case "sad": {
        strokeArc(
          ctx,
          baseX,
          y + H * 0.015,
          W * 0.09,
          side === -1 ? 200 : 215,
          side === -1 ? 325 : 340,
          W * 0.036
        );
        const ty = y + H * 0.08 + p * (H * 0.15);
        ctx.fillStyle = ORANGE_BRIGHT;
        ctx.beginPath();
        ctx.ellipse(baseX, ty, W * 0.02, H * 0.028, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case "x_eyes":
        ctx.strokeStyle = ORANGE;
        ctx.lineWidth = W * 0.036;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(baseX - W * 0.07, y - H * 0.07);
        ctx.lineTo(baseX + W * 0.07, y + H * 0.07);
        ctx.moveTo(baseX + W * 0.07, y - H * 0.07);
        ctx.lineTo(baseX - W * 0.07, y + H * 0.07);
        ctx.stroke();
        break;
      case "cool":
        fillRoundedRect(ctx, baseX, y, W * 0.25, H * 0.16, W * 0.04);
        if (side === -1) {
          fillRoundedRect(ctx, W * 0.5, y - H * 0.03, W * 0.14, H * 0.032, W * 0.015);
        }
        break;
      case "pixel":
        for (const gx of [-W * 0.06, 0, W * 0.06]) {
          for (const gy of [-H * 0.06, 0, H * 0.06]) {
            if (!(Math.abs(gx) > 0 && Math.abs(gy) > 0)) {
              fillRoundedRect(ctx, baseX + gx, y + gy, W * 0.048, H * 0.048, 3);
            }
          }
        }
        break;
    }
  }

  // Mouth / FX
  const mx = W * 0.5;
  const my = H * 0.72;
  switch (spec.fx) {
    case "none":
      break;
    case "smile":
      strokeArc(ctx, mx, my - H * 0.02, W * 0.065, 18, 162, W * 0.028);
      break;
    case "cat":
      strokeArc(ctx, mx - W * 0.048, my - H * 0.02, W * 0.048, 10, 170, W * 0.026);
      strokeArc(ctx, mx + W * 0.048, my - H * 0.02, W * 0.048, 10, 170, W * 0.026);
      break;
    case "talk": {
      const mh = H * (0.032 + 0.065 * Math.abs(Math.sin(t * 10)));
      fillRoundedRect(ctx, mx, my, W * 0.16, mh, W * 0.025);
      break;
    }
    case "o_mouth":
      fillRoundedRect(ctx, mx, my, W * 0.085, H * 0.085, W * 0.035);
      break;
    case "flat":
      fillRoundedRect(ctx, mx, my, W * 0.15, H * 0.032, W * 0.016);
      break;
    case "blush":
      strokeArc(ctx, mx, my - H * 0.02, W * 0.055, 20, 160, W * 0.026);
      fillRoundedRect(ctx, W * 0.18, H * 0.62, W * 0.09, H * 0.04, W * 0.02, ORANGE_DIM);
      fillRoundedRect(ctx, W * 0.82, H * 0.62, W * 0.09, H * 0.04, W * 0.02, ORANGE_DIM);
      break;
    case "tongue":
      strokeArc(ctx, mx, my - H * 0.025, W * 0.068, 10, 170, W * 0.028);
      fillRoundedRect(ctx, mx + W * 0.018, my + H * 0.025, W * 0.06, H * 0.075, W * 0.03, ORANGE_BRIGHT);
      break;
  }
}
