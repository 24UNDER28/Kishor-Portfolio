import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero, site } from "@/lib/data";
import Magnetic from "./Magnetic";
import TopoLines from "./TopoLines";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-20 lg:pt-44">
      {/* Faint contour backdrop — texture, not decoration for its own sake */}
      <TopoLines className="pointer-events-none absolute -right-56 -top-40 h-[42rem] w-[42rem] text-ink opacity-[0.35] sm:-right-32" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-7">
          <p data-hero-fade className="max-w-[52ch] text-[15px] font-medium leading-6 text-muted-foreground">
            {hero.intro}
          </p>

          <h1 className="type-display-1 mt-6 text-ink">
            {hero.lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span data-hero-line-inner className="block will-change-transform">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="type-lead mt-7 max-w-[58ch] text-muted-foreground">
            {hero.sub}
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cobalt"
              >
                See selected work
                <ArrowDown size={16} aria-hidden />
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-surface px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-cobalt hover:text-cobalt"
            >
              Start a project
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>

          <dl
            data-hero-fade
            className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4"
          >
            {hero.stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-[1.65rem] font-bold leading-none tracking-tight text-ink">
                  {s.value}
                </dd>
                <dt className="mt-2 text-[13px] leading-snug text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Signature visual: contour panel with monogram */}
        <div data-hero-fade className="lg:col-span-5">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] border border-line bg-cobalt-tint/40 sm:aspect-[16/10] lg:aspect-[4/5]">
            <div data-parallax="8" className="absolute inset-0 scale-110">
              <TopoLines className="h-full w-full text-ink" />
            </div>

            <span className="type-data absolute left-5 top-5 rounded-full border border-line bg-paper/90 px-3 py-1.5 text-ink-2 backdrop-blur-sm">
              {site.coordinates}
            </span>

            <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
              <span className="font-display text-[8.5rem] font-extrabold leading-none tracking-tighter text-ink sm:text-[10rem]">
                K<span className="text-cobalt">.</span>
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ink">{site.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{site.role} — {site.location}</p>
              </div>
              <p className="type-data shrink-0 text-right text-muted-foreground">
                Elev. {site.elevation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
