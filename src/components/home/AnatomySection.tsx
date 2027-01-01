"use client";

import * as React from "react";
import type { AnchorName } from "@/lib/robot/OroxRobot";
import { useT } from "@/lib/i18n";

const VB_W = 640;
const VB_H = 420;

interface CalloutSpec {
  key: string;
  id: AnchorName;
  dot: [number, number];
  points: Array<[number, number]>;
  labelX: number;
  labelY: number;
  align: "left" | "right";
  maxWidthPx?: number;
}

const FRONT_CALLOUTS: CalloutSpec[] = [
  {
    key: "front-touch",
    id: "touch",
    dot: [320, 74],
    points: [
      [320, 74],
      [292, 38],
      [214, 38],
    ],
    labelX: 204,
    labelY: 38,
    align: "right",
    maxWidthPx: 180,
  },
  {
    key: "front-speaker-l",
    id: "speaker",
    dot: [208, 168],
    points: [
      [208, 168],
      [186, 134],
      [164, 134],
    ],
    labelX: 154,
    labelY: 134,
    align: "right",
    maxWidthPx: 140,
  },
  {
    key: "front-speaker-r",
    id: "speaker",
    dot: [432, 168],
    points: [
      [432, 168],
      [454, 134],
      [476, 134],
    ],
    labelX: 486,
    labelY: 134,
    align: "left",
    maxWidthPx: 140,
  },
  {
    key: "front-display",
    id: "display",
    dot: [266, 184],
    points: [
      [266, 184],
      [220, 224],
      [164, 224],
    ],
    labelX: 154,
    labelY: 224,
    align: "right",
    maxWidthPx: 140,
  },
  {
    key: "front-wireless",
    id: "wireless",
    dot: [256, 240],
    points: [
      [256, 240],
      [224, 294],
      [194, 294],
    ],
    labelX: 184,
    labelY: 294,
    align: "right",
    maxWidthPx: 168,
  },
  {
    key: "front-body",
    id: "body",
    dot: [334, 294],
    points: [
      [334, 294],
      [444, 294],
    ],
    labelX: 454,
    labelY: 294,
    align: "left",
    maxWidthPx: 170,
  },
];

const BACK_CALLOUTS: CalloutSpec[] = [
  {
    key: "back-motion",
    id: "motion",
    dot: [254, 152],
    points: [
      [254, 152],
      [214, 92],
      [184, 92],
    ],
    labelX: 174,
    labelY: 92,
    align: "right",
    maxWidthPx: 156,
  },
  {
    key: "back-mic",
    id: "mic",
    dot: [248, 176],
    points: [
      [248, 176],
      [214, 200],
      [176, 200],
    ],
    labelX: 166,
    labelY: 200,
    align: "right",
    maxWidthPx: 150,
  },
  {
    key: "back-usbc",
    id: "usbc",
    dot: [274, 222],
    points: [
      [274, 222],
      [214, 286],
      [164, 286],
    ],
    labelX: 154,
    labelY: 286,
    align: "right",
    maxWidthPx: 155,
  },
  {
    key: "back-battery",
    id: "battery",
    dot: [352, 128],
    points: [
      [352, 128],
      [404, 86],
      [446, 86],
    ],
    labelX: 456,
    labelY: 86,
    align: "left",
    maxWidthPx: 170,
  },
  {
    key: "back-motor",
    id: "motor",
    dot: [386, 178],
    points: [
      [386, 178],
      [456, 178],
    ],
    labelX: 466,
    labelY: 178,
    align: "left",
    maxWidthPx: 160,
  },
  {
    key: "back-power",
    id: "power",
    dot: [374, 222],
    points: [
      [374, 222],
      [414, 274],
      [452, 274],
    ],
    labelX: 462,
    labelY: 274,
    align: "left",
    maxWidthPx: 162,
  },
];

function RobotSilhouetteDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <radialGradient id={`${prefix}-glow`} cx="50%" cy="46%" r="48%">
        <stop offset="0%" stopColor="#FF7A18" stopOpacity="0.18" />
        <stop offset="55%" stopColor="#FF7A18" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#FF7A18" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${prefix}-shell`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3B3C44" />
        <stop offset="52%" stopColor="#2A2B31" />
        <stop offset="100%" stopColor="#1D1E23" />
      </linearGradient>
      <linearGradient id={`${prefix}-torso`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#32333A" />
        <stop offset="100%" stopColor="#1C1D22" />
      </linearGradient>
      <linearGradient id={`${prefix}-ear`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF9626" />
        <stop offset="55%" stopColor="#FF6B00" />
        <stop offset="100%" stopColor="#DF4E00" />
      </linearGradient>
      <linearGradient id={`${prefix}-rim`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF9420" />
        <stop offset="100%" stopColor="#F25600" />
      </linearGradient>
      <linearGradient id={`${prefix}-visor`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#141519" />
        <stop offset="100%" stopColor="#090A0D" />
      </linearGradient>
      <filter id={`${prefix}-eye-glow`} x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

function RobotBase({
  prefix,
  highlightBody,
  highlightSpeaker,
}: {
  prefix: string;
  highlightBody: boolean;
  highlightSpeaker: boolean;
}) {
  return (
    <g>
      {/* Subtle studio backdrop halo */}
      <ellipse cx="320" cy="212" rx="185" ry="155" fill={`url(#${prefix}-glow)`} />
      {/* Soft ground shadow */}
      <ellipse cx="320" cy="370" rx="68" ry="10" fill="rgba(0,0,0,0.42)" />

      {/* Left & Right stubby arms */}
      <ellipse
        cx="260"
        cy="288"
        rx="16"
        ry="25"
        transform="rotate(28 260 288)"
        fill={`url(#${prefix}-torso)`}
        stroke={highlightBody ? "#FF8408" : "#141519"}
        strokeWidth={highlightBody ? "2.6" : "2"}
      />
      <ellipse
        cx="380"
        cy="288"
        rx="16"
        ry="25"
        transform="rotate(-28 380 288)"
        fill={`url(#${prefix}-torso)`}
        stroke={highlightBody ? "#FF8408" : "#141519"}
        strokeWidth={highlightBody ? "2.6" : "2"}
      />

      {/* Torso with rounded arch feet */}
      <path
        d="M276 244 C264 260, 260 296, 262 332 C264 358, 276 367, 294 367 C307 367, 311 353, 320 353 C329 353, 333 367, 346 367 C364 367, 376 358, 378 332 C380 296, 376 260, 364 244 Z"
        fill={`url(#${prefix}-torso)`}
        stroke={highlightBody ? "#FF8408" : "#141519"}
        strokeWidth={highlightBody ? "2.8" : "2"}
        strokeLinejoin="round"
      />

      {/* Left & Right Orange Ear Pods (Speakers) */}
      <rect
        x="204"
        y="128"
        width="26"
        height="80"
        rx="13"
        fill={`url(#${prefix}-ear)`}
        stroke={highlightSpeaker ? "#FFD089" : "#221000"}
        strokeWidth={highlightSpeaker ? "2.8" : "1.8"}
      />
      <rect
        x="410"
        y="128"
        width="26"
        height="80"
        rx="13"
        fill={`url(#${prefix}-ear)`}
        stroke={highlightSpeaker ? "#FFD089" : "#221000"}
        strokeWidth={highlightSpeaker ? "2.8" : "1.8"}
      />

      {/* Rounded squircle head shell */}
      <rect
        x="224"
        y="72"
        width="192"
        height="184"
        rx="74"
        fill={`url(#${prefix}-shell)`}
        stroke="#16171B"
        strokeWidth="2.5"
      />
      {/* Subtle top specular rim highlight */}
      <path
        d="M276 80 Q320 74 364 80"
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

interface DiagramCardProps {
  view: "front" | "back";
  title: string;
  badge: string;
  callouts: CalloutSpec[];
  selected: AnchorName;
  onSelect: (id: AnchorName, view: "front" | "back") => void;
  partLabels: Record<AnchorName, string>;
}

function DiagramCard({
  view,
  title,
  badge,
  callouts,
  selected,
  onSelect,
  partLabels,
}: DiagramCardProps) {
  const prefix = `orox-anat-${view}`;
  const uniquePartIds = React.useMemo(() => {
    const seen = new Set<AnchorName>();
    return callouts
      .map((c) => c.id)
      .filter((id) => {
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      });
  }, [callouts]);

  return (
    <div className="anatomy-card relative rounded-[22px] sm:rounded-[28px] border border-[rgba(255,255,255,0.09)] bg-[#121214]/90 p-3 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.35)]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F9840A]/30 bg-[#F9840A]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F9840A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
          {title}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E76]">
          {badge}
        </span>
      </div>

      {/* LTR canvas keeps leader-line coordinates pixel-exact even in Arabic RTL */}
      <div
        dir="ltr"
        className="relative mx-auto w-full max-w-[640px] aspect-[640/420] select-none"
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          role="img"
          aria-label={`ORoX ${title} anatomy diagram`}
          className="h-full w-full overflow-visible"
        >
          <RobotSilhouetteDefs prefix={prefix} />

          <RobotBase
            prefix={prefix}
            highlightBody={selected === "body"}
            highlightSpeaker={selected === "speaker"}
          />

          {view === "front" ? (
            <g>
              {/* Glowing orange visor rim */}
              <rect
                x="244"
                y="98"
                width="152"
                height="132"
                rx="46"
                fill={`url(#${prefix}-rim)`}
                opacity={selected === "display" ? 1 : 0.94}
              />
              {/* Dark glossy screen interior */}
              <rect
                x="252"
                y="106"
                width="136"
                height="116"
                rx="40"
                fill={`url(#${prefix}-visor)`}
              />
              {/* Subtle visor glass reflection */}
              <path
                d="M276 116 Q320 110 362 116"
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Signature orange rounded-square eyes */}
              <g filter={`url(#${prefix}-eye-glow)`}>
                <rect x="285" y="156" width="32" height="33" rx="8" fill="#FF6B00" />
                <rect x="323" y="156" width="32" height="33" rx="8" fill="#FF6B00" />
              </g>
            </g>
          ) : (
            <g>
              {/* Battery + Charging Board recessed bay */}
              <rect
                x="264"
                y="102"
                width="112"
                height="50"
                rx="8"
                fill="#222328"
                stroke={selected === "battery" ? "#FF8408" : "#15161A"}
                strokeWidth={selected === "battery" ? "2.4" : "1.8"}
              />
              <rect
                x="270"
                y="108"
                width="100"
                height="38"
                rx="5"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />

              {/* Motion sensor subtle mark (upper-left back) */}
              <circle
                cx="254"
                cy="152"
                r="5"
                fill={selected === "motion" ? "#FF8408" : "#18191D"}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />

              {/* Microphone recessed pill (mid-left back) */}
              <rect
                x="236"
                y="165"
                width="28"
                height="22"
                rx="8"
                fill="#1D1E23"
                stroke={selected === "mic" ? "#FF8408" : "#121317"}
                strokeWidth={selected === "mic" ? "2.2" : "1.6"}
              />
              <rect x="245" y="173" width="10" height="6" rx="3" fill="#0B0C0E" />

              {/* USB-C recessed port (lower-left back) */}
              <rect
                x="258"
                y="211"
                width="36"
                height="20"
                rx="7"
                fill="#18191D"
                stroke={selected === "usbc" ? "#FF8408" : "#101114"}
                strokeWidth={selected === "usbc" ? "2.2" : "1.6"}
              />
              <rect x="265" y="218" width="22" height="6" rx="3" fill="#0A0B0D" />
              <rect x="269" y="220" width="14" height="2" rx="1" fill="#6E7078" />

              {/* Power ON/OFF slide switch (lower-right back) */}
              <rect
                x="354"
                y="213"
                width="34"
                height="18"
                rx="9"
                fill="#17181C"
                stroke={selected === "power" ? "#FF8408" : "#101114"}
                strokeWidth={selected === "power" ? "2.2" : "1.6"}
              />
              <circle
                cx="377"
                cy="222"
                r="6.2"
                fill={selected === "power" ? "#FF7A18" : "#3B3C44"}
                stroke="#111216"
                strokeWidth="1"
              />
            </g>
          )}

          {/* Bent orange leader lines + glowing anchor dots */}
          {callouts.map((c) => {
            const active = selected === c.id;
            const poly = c.points.map(([x, y]) => `${x},${y}`).join(" ");
            return (
              <g
                key={c.key}
                className="cursor-pointer"
                onMouseEnter={() => onSelect(c.id, view)}
                onClick={() => onSelect(c.id, view)}
              >
                <polyline
                  points={poly}
                  fill="none"
                  stroke={active ? "#FF9420" : "#FF6B1A"}
                  strokeWidth={active ? "2.8" : "2"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={active ? 1 : 0.78}
                />
                {active && (
                  <circle
                    cx={c.dot[0]}
                    cy={c.dot[1]}
                    r="10"
                    fill="#FF6B1A"
                    opacity="0.25"
                  />
                )}
                <circle
                  cx={c.dot[0]}
                  cy={c.dot[1]}
                  r={active ? "5.2" : "4.2"}
                  fill={active ? "#FF9420" : "#FF6B1A"}
                  stroke="#121214"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>

        {/* Interactive HTML callout label buttons aligned to SVG endpoints */}
        {callouts.map((c) => {
          const active = selected === c.id;
          const label = partLabels[c.id];
          return (
            <button
              key={c.key}
              type="button"
              dir="auto"
              data-anatomy-part={c.id}
              data-anatomy-callout={c.key}
              aria-pressed={active}
              onMouseEnter={() => onSelect(c.id, view)}
              onFocus={() => onSelect(c.id, view)}
              onClick={() => onSelect(c.id, view)}
              style={{
                left: `${(c.labelX / VB_W) * 100}%`,
                top: `${(c.labelY / VB_H) * 100}%`,
                maxWidth: c.maxWidthPx
                  ? `${(c.maxWidthPx / VB_W) * 100}%`
                  : undefined,
                transform:
                  c.align === "right"
                    ? "translate(-100%, -50%)"
                    : "translate(0%, -50%)",
              }}
              className={`anatomy-label absolute px-1 sm:px-1.5 py-0.5 text-[9px] sm:text-[12px] md:text-[13px] font-medium leading-[1.15] transition-colors cursor-pointer ${
                label.length <= 10 ? "whitespace-nowrap" : ""
              } ${
                c.align === "right" ? "text-right" : "text-left"
              } ${
                active
                  ? "text-[#FF8408]"
                  : "text-[#E5E5E7] hover:text-[#FF8408]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Mobile-friendly interactive part chips */}
      <div className="mt-3 flex flex-wrap gap-1.5 sm:hidden">
        {uniquePartIds.map((partId) => {
          const active = selected === partId;
          return (
            <button
              key={partId}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(partId, view)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#FF6B1A] text-white"
                  : "border border-[rgba(255,255,255,0.12)] bg-white/[0.03] text-[#C8C8CE] hover:border-[#FF6B1A]/50"
              }`}
            >
              {partLabels[partId]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AnatomySection() {
  const { t } = useT();
  const [selected, setSelected] = React.useState<AnchorName>("display");
  const [activeView, setActiveView] = React.useState<"front" | "back">("front");

  const handleSelect = React.useCallback(
    (id: AnchorName, view: "front" | "back") => {
      setSelected(id);
      setActiveView(view);
    },
    []
  );

  const partLabels = React.useMemo(() => {
    const out = {} as Record<AnchorName, string>;
    (Object.keys(t.anatomy.parts) as AnchorName[]).forEach((k) => {
      out[k] = t.anatomy.parts[k].label;
    });
    return out;
  }, [t]);

  const activePart = t.anatomy.parts[selected];

  return (
    <section id="anatomy" className="scroll-mt-24 py-[64px] sm:py-[100px]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-[28px]">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono text-[#F9840A]">{t.anatomy.eyebrow}</p>
            <h2 className="text-[clamp(28px,7.5vw,68px)] font-medium tracking-[-0.05em] leading-[0.98] mt-3">
              {t.anatomy.heading}
            </h2>
          </div>
          <p className="max-w-[380px] text-xs sm:text-sm text-[#8B8B92]">
            {t.anatomy.disclaimer}
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <DiagramCard
            view="front"
            title={t.anatomy.frontView}
            badge="1.2 · A"
            callouts={FRONT_CALLOUTS}
            selected={selected}
            onSelect={handleSelect}
            partLabels={partLabels}
          />
          <DiagramCard
            view="back"
            title={t.anatomy.backView}
            badge="1.2 · B"
            callouts={BACK_CALLOUTS}
            selected={selected}
            onSelect={handleSelect}
            partLabels={partLabels}
          />
        </div>

        {/* Selected component detail bar */}
        <div
          data-testid="anatomy-summary"
          className="anatomy-card mt-6 flex flex-col gap-3 rounded-2xl border border-[rgba(255,255,255,0.09)] bg-[#121214]/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#F9840A]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F9840A]">
              {activeView === "back"
                ? t.anatomy.backBadge
                : t.anatomy.frontBadge}
            </span>
            <h3 className="text-base font-semibold text-[#F3F3F0]">
              {activePart.label}
            </h3>
            <span className="rounded-full border border-[rgba(255,255,255,0.12)] px-2.5 py-0.5 font-mono text-[10px] text-[#8B8B92]">
              {activePart.status}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#8B8B92] sm:max-w-[560px]">
            {activePart.desc}
          </p>
        </div>
      </div>
    </section>
  );
}
