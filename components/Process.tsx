import { processSteps, testimonial } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-24 lg:py-36" aria-label="Process">
      <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <p data-reveal className="type-data text-amber">04 — PROCESS</p>
        <h2 className="type-display-2 mt-6 text-paper">
          <span className="mask-line"><span data-line-inner>From brief</span></span>
          <span className="mask-line"><span data-line-inner>to <em className="type-serif-italic text-cobalt-bright">bloody brilliant.</em></span></span>
        </h2>

        <div className="relative mt-16">
          {/* Scroll-drawn progress line */}
          <div aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-white/10 lg:block">
            <div data-draw-line className="h-full origin-left scale-x-0 bg-gradient-to-r from-cobalt via-cobalt-bright to-amber" />
          </div>

          <ol data-reveal-group className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative pt-2 lg:pt-10">
                <span
                  aria-hidden
                  className="absolute -top-px left-0 hidden -translate-y-1/2 lg:block"
                >
                  <span data-draw-dot className="block size-3 rounded-full border-2 border-night bg-amber" />
                </span>
                <p className="text-outline-cobalt font-display text-6xl font-extrabold leading-none">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-paper">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <figure
          data-reveal
          className="relative mt-24 overflow-hidden rounded-[2rem] border border-cobalt/25 bg-gradient-to-br from-cobalt-deep/40 via-night-2 to-night-3 p-8 sm:p-12 lg:p-16"
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-cobalt/25 blur-[90px]" />
          <p className="type-data relative text-amber">KIND WORDS</p>
          <blockquote className="relative mt-6 max-w-4xl">
            <p className="type-serif-italic text-3xl leading-snug text-paper sm:text-[2.6rem]">
              “{testimonial.quote}”
            </p>
          </blockquote>
          <figcaption className="relative mt-9 flex items-center gap-4">
            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-cobalt font-display text-base font-extrabold text-white">
              {testimonial.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
            <span>
              <span className="block text-sm font-semibold text-paper">{testimonial.name}</span>
              <span className="block text-sm text-muted-foreground">{testimonial.role}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
