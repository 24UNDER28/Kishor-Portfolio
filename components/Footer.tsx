import { ArrowUp } from "lucide-react";
import { nav, site } from "@/lib/data";
import LiveClock from "./LiveClock";
import Year from "./Year";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="mx-auto w-full max-w-[100rem] px-5 pt-14 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border border-white/25 font-display text-base font-extrabold text-paper">
              K<span className="text-cobalt-bright">.</span>
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-paper">{site.name}</p>
              <p className="text-xs text-muted-foreground">© <Year /> All rights reserved.</p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-paper">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <LiveClock />
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-11 place-items-center rounded-full border border-white/20 text-paper transition-colors hover:border-amber hover:bg-amber hover:text-night"
            >
              <ArrowUp size={17} aria-hidden />
            </a>
          </div>
        </div>

        <p className="type-data mt-10 border-t border-white/10 pt-6 text-muted-foreground">
          {site.coordinates} · ELEV. {site.elevation} · BUILT WITH NEXT.JS, GSAP, LENIS &amp; FRAMER MOTION
        </p>
      </div>

      {/* Giant crawling name */}
      <div aria-hidden className="pointer-events-none mt-4 overflow-hidden pb-2">
        <p
          data-footer-name
          className="whitespace-nowrap font-display text-[13.5vw] font-extrabold uppercase leading-[0.85] tracking-tight text-paper/[0.13] will-change-transform"
        >
          {site.name} — {site.name} —
        </p>
      </div>
    </footer>
  );
}
