import { ArrowUpRight } from "lucide-react";
import { projects, site, type Project } from "@/lib/data";
import ProjectVisual from "./ProjectVisual";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project, offset }: { project: Project; offset: boolean }) {
  const visual = (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-line ${
        project.href ? "" : ""
      }`}
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]">
        <ProjectVisual kind={project.visual} />
      </div>
      <span className="type-data absolute left-4 top-4 rounded-full border border-line bg-paper/90 px-3 py-1.5 text-ink-2 backdrop-blur-sm">
        {project.year}
      </span>
      <span
        aria-hidden
        className="absolute right-4 top-4 grid size-11 translate-y-1 place-items-center rounded-full bg-ink text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
      >
        <ArrowUpRight size={18} />
      </span>
    </div>
  );

  return (
    <article data-reveal className={`group ${offset ? "lg:mt-24" : ""}`}>
      {project.href ? (
        <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.title} — view live`}>
          {visual}
        </a>
      ) : (
        visual
      )}

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-2xl font-bold tracking-tight text-ink">{project.title}</h3>
        <p className="text-sm text-muted-foreground">{project.client}</p>
      </div>

      <p className="mt-3 max-w-[62ch] leading-7 text-muted-foreground">{project.outcome}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-2"
          >
            {tech}
          </span>
        ))}
        <span className="type-data ml-auto text-cobalt">{project.metric}</span>
      </div>

      {!project.href && (
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent(`Case study request: ${project.title}`)}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cobalt underline-offset-4 hover:underline"
        >
          Request the case study
          <ArrowUpRight size={14} aria-hidden />
        </a>
      )}
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="Selected work"
          intro={
            <>
              A few recent builds. Each shipped under a strict performance budget and measured
              on real devices — ask for the full case study and I will send the numbers, not
              just screenshots.
            </>
          }
        />

        <div className="mt-14 grid gap-x-10 gap-y-16 lg:grid-cols-2 lg:gap-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} offset={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
