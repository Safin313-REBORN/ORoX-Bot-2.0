"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ShopAccordionItem {
  id: string;
  title: string;
  defaultOpen?: boolean;
  content: React.ReactNode;
}

export function ShopAccordion({ items }: { items: ShopAccordionItem[] }) {
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    items.forEach((it) => {
      if (it.defaultOpen) initial[it.id] = true;
    });
    return initial;
  });

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mt-[30px] border-t border-[rgba(255,255,255,0.09)]">
      {items.map((item) => {
        const isOpen = Boolean(openIds[item.id]);
        return (
          <div
            key={item.id}
            className="border-b border-[rgba(255,255,255,0.09)]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="w-full flex justify-between items-center py-[20px] text-[17px] font-medium tracking-[-0.02em] text-left text-[#F3F3F0] cursor-pointer"
            >
              <span>{item.title}</span>
              <span
                aria-hidden="true"
                className={`text-[24px] text-[#8B8B92] transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-[22px] text-[#8B8B92] text-[15px] grid gap-[8px]">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
