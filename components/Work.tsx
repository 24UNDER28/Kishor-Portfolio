import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, site, type Project } from "@/lib/data";
import ProjectVisual from "./ProjectVisual";

/**
 * Selected work — pinned horizontal scroll on desktop (GSAP
 * ScrollTrigger, owned by Providers), vertical stack on mobile and
 * for reduced-motion/no-JS. DOM order is the reading order regardless.
 */
export default function Work() {
  return (
    <section id="work" className="work-pin relative overflow-hidden bg-night" aria-label="Selected work">
      <div className="work-track flex flex-col lg:h-screen lg:w-max lg:flex-row lg:items-center">
        {/* Intro panel */}
        <div className="work-panel flex shrink-0 flex-col justify-center px-5 py-24 sm:px-8 lg:h-full lg:w-[40vw] lg:px-12">
          <p data-reveal className="type-data text-amber">01 — SELECTED WORK</p>
          <h2 className="type-display-2 mt-6 text-paper">
            <span className="mask-line"><span data-line-inner>Work that</span></span>
            <span className="mask-line"><span data-line-inner>moved <em className="type-serif-italic text-cobalt-bright">numbers,</em></span></span>
            <span className="mask-line"><span data-line-inner>not just pixels.</span></span>
          </h2>
          <p data-reveal className="mt-7 max-w-[46ch] leading-7 text-muted-foreground">
            Four builds, each shipped under a performance budget and measured
            on real devices. Keep scrolling — the gallery runs sideways.
            <span className="mt-4 hidden items-center gap-2 text-paper lg:flex">
              Scroll <ArrowRight size={16} className="text-amber" aria-hidden />
            </span>
          </p>
          <p data-reveal className="mt-8 text-sm text-muted-foreground">
            Full case studies on request —{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-cobalt-bright underline-offset-4 hover:underline">
              ask for the numbers
            </a>
          </p>
        </div>

        {projects.map((p, i) => (
          <ProjectPanel key={p.title} project={p} index={i} />
        ))}

        {/* End panel */}
        <div className="work-panel flex shrink-0 flex-col items-start justify-center px-5 py-24 sm:px-8 lg:h-full lg:w-[34vw] lg:px-12">
          <p className="type-serif-italic text-3xl text-cobalt-bright">your project here?</p>
          <a
            href="#contact"
            data-cursor="SAY HI"
            className="group mt-6 inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 font-display text-lg font-bold text-paper transition-colors hover:border-amber hover:text-amber"
          >
            Start a conversation
            <ArrowUpRight size={20} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <p className="type-data mt-10 text-muted-foreground">2024 — 2026 · SELECTED WORK</p>
        </div>
      </div>

      {/* Progress rail (desktop pin only visually; harmless on mobile) */}
      <div className="pointer-events-none absolute inset-x-5 bottom-8 hidden lg:block" aria-hidden>
        <div className="h-px w-full bg-white/10">
          <div data-work-progress className="h-full origin-left scale-x-0 bg-amber" />
        </div>
      </div>
    </section>
  );
}

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const visual = (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/10">
      <div data-h-inner className="absolute inset-[-6%]">
        <ProjectVisual kind={project.visual} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
      <span className="type-data absolute left-4 top-4 rounded-full border border-white/15 bg-night/70 px-3 py-1.5 text-paper backdrop-blur-sm">
        {project.year}
      </span>
      <span className="type-data absolute bottom-4 right-4 rounded-full bg-amber px-3 py-1.5 font-bold text-night">
        {project.metric}
      </span>
    </div>
  );

  return (
    <article className="work-panel group relative shrink-0 px-5 py-14 sm:px-8 lg:flex lg:h-full lg:w-[60vw] lg:flex-col lg:justify-center lg:px-10">
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -top-2 right-4 select-none font-display text-[7rem] font-extrabold leading-none opacity-40 lg:top-6 lg:text-[10rem]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div data-cursor="VIEW" data-reveal>
        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.title} — view live`}>
            {visual}
          </a>
        ) : (
          visual
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-3xl font-extrabold tracking-tight text-paper sm:text-4xl">
          {project.title}
        </h3>
        <p className="type-data text-muted-foreground">{project.client.toUpperCase()}</p>
      </div>

      <p className="mt-3 max-w-[58ch] leading-7 text-muted-foreground">{project.outcome}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-paper/80">
            {tech}
          </span>
        ))}
        {!project.href && (
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(`Case study request: ${project.title}`)}`}
            className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-cobalt-bright underline-offset-4 hover:underline"
          >
            Request case study
            <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
