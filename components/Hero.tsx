import { ArrowDown, ArrowUpRight } from "lucide-react";
import { hero, site } from "@/lib/data";
import Magnetic from "./Magnetic";
import Orbs from "./Orbs";
import TopoLines from "./TopoLines";

function RotatingBadge() {
  return (
    <div className="relative size-28 shrink-0" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="size-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" fill="none" />
        </defs>
        <text className="fill-muted-foreground font-mono" fontSize="8.2" letterSpacing="2.2">
          <textPath href="#badge-circle">OPEN TO WORK • KATHMANDU • WORLDWIDE •</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <ArrowDown size={20} className="text-amber" />
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-28 sm:pt-36">
      {/* ─── Atmosphere layers ─── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div data-mouse-layer="12" className="absolute -right-40 -top-32 h-[38rem] w-[38rem]">
          <TopoLines className="h-full w-full text-paper opacity-25" />
        </div>
        <div
          data-mouse-layer="34"
          data-parallax="16"
          className="absolute right-[12%] top-[6%] size-[26rem] rounded-full bg-cobalt/20 blur-[110px]"
        />
        <div
          data-parallax="12"
          className="absolute -left-32 bottom-[10%] size-80 rounded-full bg-amber/10 blur-[100px]"
        />
        <span
          data-mouse-layer="44"
          className="text-outline absolute -right-6 top-24 hidden select-none font-display text-[24rem] font-extrabold leading-none opacity-25 lg:block"
        >
          K
        </span>
        {/* Column hairlines */}
        <div className="mx-auto flex h-full max-w-[100rem] justify-between px-5 sm:px-8 lg:px-12">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="h-full w-px bg-white/[0.04]" />
          ))}
        </div>
      </div>

      <Orbs />

      <div className="relative mx-auto w-full max-w-[100rem] px-5 sm:px-8 lg:px-12">
        {/* Meta strip */}
        <div data-hero-fade className="type-data flex items-center justify-between gap-4 text-muted-foreground">
          <span>FOLIO — VOL. 02 ©2026</span>
          <span className="hidden md:inline">BASED IN {site.location.toUpperCase()} — WORKING WORLDWIDE</span>
          <span className="flex items-center gap-2 text-paper">
            <span className="size-2 animate-pulse-dot rounded-full bg-amber" />
            {site.availability.toUpperCase()}
          </span>
        </div>

        {/* Massive headline */}
        <h1 className="mt-10 sm:mt-14">
          <span className="sr-only">{site.name} — {site.role}</span>
          <span aria-hidden="true" className="block">
            <span className="mask-line type-display-1 text-paper">
              <span data-hero-line-inner>Creative</span>
            </span>
            <span className="mask-line type-display-1 relative">
              <span data-hero-line-inner>
                <span className="text-outline">Developer</span>
                <span
                  data-mouse-layer="10"
                  className="type-serif-italic absolute -bottom-2 right-[2%] text-[0.34em] normal-case text-cobalt-bright sm:right-[10%]"
                >
                  &amp; animator
                </span>
              </span>
            </span>
          </span>
        </h1>

        <p data-hero-fade className="mt-8 font-display text-xl font-bold tracking-tight text-paper sm:text-2xl">
          {site.name}
          <span className="text-cobalt-bright">.</span>
          <span className="type-serif-italic ml-3 text-[0.95em] font-normal text-muted-foreground">
            websites with a pulse
          </span>
        </p>

        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
          <div data-hero-fade className="lg:col-span-5">
            <p className="type-lead max-w-[52ch] text-muted-foreground">{hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-cobalt px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cobalt-deep"
                >
                  See the work
                  <ArrowDown size={16} aria-hidden />
                </a>
              </Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-paper transition-colors duration-300 hover:border-amber hover:text-amber"
              >
                Start a project
                <ArrowUpRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div data-hero-fade className="flex items-end justify-between gap-8 lg:col-span-7 lg:justify-end lg:gap-16">
            <dl className="type-data space-y-2 text-muted-foreground">
              <div className="flex gap-3"><dt className="w-20 text-white/40">COORD</dt><dd>{site.coordinates}</dd></div>
              <div className="flex gap-3"><dt className="w-20 text-white/40">ELEV</dt><dd>{site.elevation}</dd></div>
              <div className="flex gap-3"><dt className="w-20 text-white/40">STACK</dt><dd>GSAP · MOTION · LENIS</dd></div>
            </dl>
            <RotatingBadge />
          </div>
        </div>

        {/* Measured stats with animated counters */}
        <dl
          data-hero-fade
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 lg:grid-cols-4"
        >
          {hero.stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-4xl font-extrabold tracking-tight text-paper sm:text-5xl">
                <span data-count={s.value}>0</span>
                <span className="text-cobalt-bright">{s.suffix}</span>
              </dd>
              <dt className="mt-2 max-w-[22ch] text-[13px] leading-snug text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
