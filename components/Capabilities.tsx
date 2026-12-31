"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import { capabilities } from "@/lib/data";

/**
 * Spring accordion (Framer Motion): height animates on a spring,
 * the plus icon rotates to an ×. One row open at a time.
 */
export default function Capabilities() {
  const [open, setOpen] = useState<number | null>(0);
  const lastRefresh = useRef(0);

  // Accordion height changes shift everything below — ScrollTrigger must
  // re-measure while the height spring runs and once it settles. Throttle
  // live updates (~12fps) because refresh() is costly with an active pin.
  function onHeightUpdate() {
    const now = performance.now();
    if (now - lastRefresh.current < 80) return;
    lastRefresh.current = now;
    window.dispatchEvent(new Event("resize"));
  }

  useEffect(() => {
    const notify = () => window.dispatchEvent(new Event("portfolio:refresh"));
    const raf = requestAnimationFrame(notify);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  return (
    <section id="capabilities" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-24 lg:py-36" aria-label="Capabilities">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[30rem] -translate-x-1/2 rounded-full bg-cobalt/10 blur-[130px]" />
      <div className="relative mx-auto w-full max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <p data-reveal className="type-data text-amber">03 — CAPABILITIES</p>
        <h2 className="type-display-2 mt-6 text-paper">
          <span className="mask-line"><span data-line-inner>The full <em className="type-serif-italic text-cobalt-bright">arsenal,</em></span></span>
          <span className="mask-line"><span data-line-inner>one <span className="text-outline">click</span> deep.</span></span>
        </h2>
        <p data-reveal className="mt-6 max-w-[56ch] leading-7 text-muted-foreground">
          Every runtime dependency earns its bytes; build-time tools (Omniroute,
          Graphify, 21st Dev, Agent Skills, Ponytail) never ship to visitors.
          Open a row to see how each layer is actually built.
        </p>

        <div className="mt-14 border-t border-white/10">
          {capabilities.map((row, i) => {
            const isOpen = open === i;
            return (
              <div key={row.group} data-reveal className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`cap-panel-${i}`}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left sm:py-9"
                >
                  <span className="flex items-baseline gap-5 sm:gap-10">
                    <span className="type-data text-cobalt-bright">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`font-display text-3xl font-extrabold tracking-tight transition-colors duration-300 sm:text-5xl ${
                        isOpen ? "text-amber" : "text-paper group-hover:text-cobalt-bright"
                      }`}
                    >
                      {row.group}
                    </span>
                  </span>
                  <m.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="grid size-12 shrink-0 place-items-center rounded-full border border-white/20 text-paper"
                  >
                    <Plus size={20} aria-hidden />
                  </m.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`cap-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 210, damping: 28, mass: 0.8 }}
                      onUpdate={onHeightUpdate}
                      onAnimationComplete={() => window.dispatchEvent(new Event("portfolio:refresh"))}
                      className="overflow-hidden"
                    >
                      <ul className="flex flex-wrap gap-2.5 pb-10 pl-10 sm:pl-[4.5rem]">
                        {row.items.map((item, j) => (
                          <m.li
                            key={item}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.08 + j * 0.05, type: "spring", stiffness: 300, damping: 24 }}
                            className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-paper/90"
                          >
                            {item}
                          </m.li>
                        ))}
                      </ul>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
