"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/data";
import Magnetic from "./Magnetic";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-500 ${
        scrolled || open ? "border-b border-ink/10 bg-canvas/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      {/* Scroll progress (GSAP scrub, data-progress) */}
      <div data-progress aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-cobalt-deep via-cobalt to-amber" />

      <div className="mx-auto flex h-[4.25rem] w-full max-w-[100rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${site.name} — home`} data-cursor="TOP">
          <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-ink/20 font-display text-base font-extrabold text-ink transition-colors duration-300 group-hover:border-cobalt-deep group-hover:bg-cobalt-deep group-hover:text-white">
            K<span className="text-cobalt-deep transition-colors group-hover:text-white">.</span>
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-ink">{site.name}</span>
            <span className="hidden text-[11px] text-muted-foreground sm:block">{site.role}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-right scale-x-0 bg-amber transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 text-xs font-medium text-muted-foreground xl:flex">
            <span className="size-2 animate-pulse-dot rounded-full bg-success" />
            {site.availability}
          </span>
          <span className="hidden sm:inline-block">
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cobalt-deep hover:text-white"
              >
                Start a project
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </Magnetic>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-ink/15 text-ink md:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="border-t border-ink/10 bg-canvas/95 px-5 pb-8 pt-4 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <m.li
                  key={item.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, type: "spring", stiffness: 320, damping: 26 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-ink/10 py-4 font-display text-3xl font-extrabold tracking-tight text-ink"
                  >
                    {item.label}
                    <ArrowUpRight size={22} className="text-cobalt-deep" aria-hidden />
                  </a>
                </m.li>
              ))}
            </ul>
            <p className="type-data mt-6 text-muted-foreground">
              {site.location} · {site.coordinates}
            </p>
            <a href={`mailto:${site.email}`} className="mt-3 block text-sm font-medium text-cobalt-deep underline underline-offset-4">
              {site.email}
            </a>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
