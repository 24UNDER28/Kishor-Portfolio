import { processSteps, testimonial } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import TopoLines from "./TopoLines";

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="How a project runs"
          intro="Four stages, no surprises. You always know what is happening, what it costs in time, and what “done” looks like."
        />

        <ol data-reveal-group className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-ink pt-6">
              <p className="type-data text-cobalt">Step {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>

        <figure
          data-reveal
          className="relative mt-20 overflow-hidden rounded-[2rem] border border-cobalt/15 bg-cobalt-tint/50 p-8 sm:p-12 lg:p-16"
        >
          <TopoLines className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 text-cobalt opacity-40" />
          <blockquote className="relative max-w-4xl">
            <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-[2rem]">
              “{testimonial.quote}”
            </p>
          </blockquote>
          <figcaption className="relative mt-9 flex items-center gap-4">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-full bg-cobalt font-display text-base font-bold text-white"
            >
              {testimonial.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")}
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">{testimonial.name}</span>
              <span className="block text-sm text-muted-foreground">{testimonial.role}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
