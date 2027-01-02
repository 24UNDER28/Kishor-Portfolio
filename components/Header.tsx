"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    // Move focus into the menu for keyboard users.
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Layered header/hero stacking (see .hero-home in globals.css):
          sticky bar spacer + background (z-[1]) < homepage hero (z-2) <
          fixed menu header (z-[3], below).
        Sticky/fixed elements always create stacking contexts, so the bar
        and the menu must be separate elements for the hero to sit between
        them — inside one sticky <header> the menu could never paint above
        the hero. The spacer reserves the bar's flow height (h-16/sm:h-20,
        matched by the fixed header's menu bar) and carries its
        background; it is decorative (aria-hidden), the semantic <header>
        with the menu overlays the same box. */}
      <div aria-hidden="true" className="sticky top-0 z-[1] h-16 sm:h-20">
        <div className="absolute inset-0 border-b border-border bg-background/90 backdrop-blur-md" />
      </div>
      <header className="fixed inset-x-0 top-0 z-[3]">
        <div className="container-site flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link
          href="/"
          className="group inline-flex min-w-0 items-center gap-2 sm:gap-2.5 text-lg font-semibold tracking-tight text-foreground"
          aria-label={`${site.name} — home`}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-accent-hover sm:h-9 sm:w-9 sm:text-base">
            K
          </span>
          <span className="truncate font-heading text-lg font-medium sm:text-xl">{site.shortName} Shahi</span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex xl:gap-10">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors duration-200 ${
                  active ? "text-accent" : "text-foreground hover:text-accent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href={site.bookingUrl} className="btn btn-primary min-h-11 px-6 py-2.5 text-sm">
            Book a call
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-accent hover:text-accent lg:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            ref={menuRef}
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
            className="border-t border-border bg-background lg:hidden"
          >
            <nav aria-label="Mobile" className="container-site flex flex-col py-6">
              {nav.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center border-b border-border font-heading text-xl ${
                      active ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={site.bookingUrl}
                className="btn btn-primary mt-6 w-full"
                onClick={() => setOpen(false)}
              >
                Book a call
              </Link>
            </nav>
          </motion.div>
        ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
