import { ArrowUp } from "lucide-react";
import { nav, site } from "@/lib/data";
import LiveClock from "./LiveClock";
import Year from "./Year";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-ink font-display text-lg font-bold text-white">
              K
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-ink">{site.name}</p>
              <p className="text-xs text-muted-foreground">© <Year /> All rights reserved.</p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <LiveClock />
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <ArrowUp size={17} aria-hidden />
            </a>
          </div>
        </div>

        <p className="type-data border-t border-line pt-6 text-muted-foreground">
          {site.coordinates} · Elev. {site.elevation} · Built with Next.js, GSAP, Lenis &amp;
          Framer Motion
        </p>
      </div>
    </footer>
  );
}
