"use client";

import * as React from "react";
import Image from "next/image";
import { useT } from "@/lib/i18n";

const SHOWCASE_IMAGES = [
  "/images/showcase/expressions.jpg",
  "/images/showcase/touch.jpg",
  "/images/showcase/changeable-body.jpg",
  "/images/showcase/qr-pairing.jpg",
  "/images/showcase/fast-charge.jpg",
] as const;

export function ShowcaseSection() {
  const { t } = useT();

  return (
    <section id="showcase" className="scroll-mt-24 py-[56px] sm:py-[96px]">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-[24px]">
        {/* 5 alternating zig-zag topic rows */}
        <div className="space-y-12 sm:space-y-24">
          {SHOWCASE_IMAGES.map((imgSrc, index) => {
            const item = t.showcase.items[index];
            const reverseOnDesktop = index % 2 === 1;

            return (
              <article
                key={imgSrc}
                data-showcase-row={index}
                className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-16"
              >
                <div
                  data-showcase-media={index}
                  className={`group relative aspect-[16/9] overflow-hidden rounded-[20px] sm:rounded-[24px] border border-white/10 bg-[#121214] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${reverseOnDesktop ? "md:order-2" : "md:order-1"
                    }`}
                >
                  <Image
                    src={imgSrc}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div
                  data-showcase-copy={index}
                  className={reverseOnDesktop ? "md:order-1" : "md:order-2"}
                >
                  <p className="mono mb-3 text-[#F9840A]">{item.tag}</p>
                  <h3 className="text-[clamp(26px,3.2vw,40px)] font-semibold tracking-[-0.035em] leading-[1.1] text-[#F3F3F0]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-[#8B8B92] sm:text-[16px]">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
