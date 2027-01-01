import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-accent">
      <Link
        href={`/work#${project.id}`}
        className="flex h-full flex-col focus-visible:rounded-[20px]"
        aria-label={`${project.category}: ${project.title} (placeholder case study)`}
      >
        <div className="image-zoom relative aspect-[4/3] bg-accent-soft">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 2560px) 480px, (min-width: 1920px) 440px, (min-width: 1024px) 396px, (min-width: 640px) 360px, 78vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5 xs:p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow">{project.category}</p>
            {project.placeholder ? <span className="placeholder-pill">Placeholder</span> : null}
          </div>
          <h3 className="text-2xl">{project.title}</h3>
          <p className="mt-auto pt-4 text-sm leading-relaxed text-muted">
            <span className="font-semibold text-foreground">Outcome: </span>
            {project.outcome}
          </p>
        </div>
      </Link>
    </article>
  );
}
