import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected growth marketing work by Kishor Shahi. Case-study details are placeholders until verified results are available.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-4">Work</p>
            <h1 className="display-1">Selected growth work</h1>
            <p className="lead mt-6">
              Each case study will cover the starting point, what was tested, and what changed. All outcome
              text below is a placeholder until verified numbers can be shared.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Case studies" className="section pt-12 md:pt-16">
        <div className="container-site">
          <div className="flex flex-col gap-16 md:gap-24 3xl:gap-32">
            {projects.map((project, index) => (
              <Reveal
                as="article"
                key={project.id}
                className={`grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-12 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <div id={project.id} className="scroll-mt-28 lg:col-span-7">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-border bg-accent-soft">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(min-width: 2560px) 1000px, (min-width: 1920px) 840px, (min-width: 1536px) 740px, (min-width: 1024px) 60vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <p className="eyebrow">{project.category}</p>
                  <h2 className="display-2 mt-4">{project.title}</h2>
                  <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted">
                    <span className="font-semibold text-foreground">Outcome: </span>
                    {project.outcome}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.scope.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8">
                    <span className="placeholder-pill">Placeholder case study</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
