"use client";

import * as React from "react";
import { FACE_PACK, type FacePackItem } from "@/lib/robot/facePack";
import { useRobotStore } from "@/store/robotStore";

export function FacePackSection() {
  const { setMood } = useRobotStore();
  const [selected, setSelected] = React.useState<FacePackItem>(FACE_PACK[0]);

  const handleSelect = (item: FacePackItem) => {
    setSelected(item);
    if (item.mood) {
      setMood(item.mood);
    }
  };

  return (
    <section id="faces" className="py-[90px]">
      <div className="mx-auto max-w-[1200px] px-[28px]">
        <p className="mono text-[#FF7B00]">1.3″ RGB Face Pack</p>
        <h2 className="text-[clamp(34px,5vw,62px)] font-medium tracking-[-0.05em] leading-[0.98] mt-3">
          Twelve expressive faces.
        </h2>
        <p className="mt-3 max-w-[520px] text-[16px] text-[#8B8B92]">
          Tap any animated face below to preview it live inside ORoX&apos;s
          signature orange-rimmed visor.
        </p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 items-center">
          {/* Live ORoX 1.3" Visor Preview */}
          <div className="mx-auto w-full max-w-[340px] rounded-[42px] bg-[#2b2b2d] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-white/10">
            <div className="rounded-[30px] border-[4px] border-[#FF8408] bg-black p-4 shadow-[0_0_24px_rgba(255,132,8,0.28)]">
              <div className="aspect-square w-full overflow-hidden rounded-[22px] bg-black flex items-center justify-center">
                <img
                  src={selected.gif}
                  alt={`ORoX ${selected.label} face animation`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between px-1">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF8408]">
                  {selected.label}
                </p>
                <p className="mt-0.5 text-xs text-[#8B8B92]">{selected.desc}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-[#8B8B92]">
                .GIF
              </span>
            </div>
          </div>

          {/* 12 Animated Face GIF Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {FACE_PACK.map((item) => {
              const active = selected.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`group flex flex-col items-center rounded-2xl border p-3 transition-all cursor-pointer ${
                    active
                      ? "border-[#FF8408] bg-[#161618] shadow-[0_0_20px_rgba(255,132,8,0.18)]"
                      : "border-white/10 bg-[#121214]/80 hover:border-white/25 hover:bg-[#17171a]"
                  }`}
                >
                  <div className="w-full aspect-square overflow-hidden rounded-xl border border-[#FF8408]/35 bg-black p-1">
                    <img
                      src={item.gif}
                      alt={item.label}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span
                    className={`mt-2 font-mono text-[10px] uppercase tracking-wider ${
                      active ? "text-[#FF8408]" : "text-[#8B8B92] group-hover:text-[#F3F3F0]"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
