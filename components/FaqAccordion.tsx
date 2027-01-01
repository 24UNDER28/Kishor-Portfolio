"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { FaqItem } from "@/lib/data";

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();
  const reduced = useReducedMotion();

  return (
    <div className="divide-y divide-border rounded-[20px] border border-border bg-surface">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full min-h-14 items-center justify-between gap-4 px-5 py-5 text-left font-heading text-base text-foreground transition-colors duration-200 hover:text-accent xs:text-lg sm:gap-6 sm:px-6 md:px-8 md:text-xl"
              >
                <span className="flex flex-wrap items-center gap-3">
                  {item.question}
                  {item.placeholder ? <span className="placeholder-pill">Placeholder</span> : null}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  size={20}
                  className={`shrink-0 text-accent transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
            >
              {isOpen ? (
                <motion.p
                  initial={reduced ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
                  className="px-5 pb-6 text-[0.9375rem] leading-relaxed text-muted sm:px-6 md:px-8"
                >
                  {item.answer}
                </motion.p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
