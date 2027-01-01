"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
    <section id="showcase" className="py-[72px] sm:py-[96px]">
      <div className="mx-auto max-w-[1080px] px-[24px]">
        {/* Intro callout card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
          className="showcase-card mx-auto mb-[64px] sm:mb-[84px] flex max-w-[780px] flex-col items-center gap-4 rounded-[24px] border border-white/12 bg-[#121214]/90 px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.4)] sm:flex-row sm:gap-5"
        >
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#F9840A]/30 bg-[#0A0A0B] p-1.5 shadow-[0_0_24px_rgba(249,132,10,0.2)]">
            <img
              src="/images/robot-front.png"
              alt="ORoX"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="text-center text-[14px] leading-relaxed text-[#cfcfd4] sm:text-start sm:text-[15px]">
            {t.showcase.intro}
          </p>
        </motion.div>

        {/* 5 alternating zig-zag topic rows */}
        <div className="space-y-16 sm:space-y-24">
          {SHOWCASE_IMAGES.map((imgSrc, index) => {
            const item = t.showcase.items[index];
            const reverseOnDesktop = index % 2 === 1;

            return (
              <motion.article
                key={imgSrc}
                data-showcase-row={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16"
              >
                <div
                  data-showcase-media={index}
                  className={`group relative aspect-[16/9] overflow-hidden rounded-[24px] border border-white/10 bg-[#121214] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${
                    reverseOnDesktop ? "md:order-2" : "md:order-1"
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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
