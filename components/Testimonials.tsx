import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((item, index) => (
        <Reveal
          as="li"
          key={item.id}
          delay={index * 0.06}
          className={`card flex h-full flex-col p-6 md:p-8 3xl:p-10 ${
            index === testimonials.length - 1 ? "sm:max-lg:col-span-2" : ""
          }`}
        >
          <figure className="flex h-full flex-col">
            <span aria-hidden="true" className="font-heading text-5xl leading-none text-accent">
              “
            </span>
            <blockquote className="mt-4 flex-1 text-[1.0625rem] leading-relaxed text-foreground">
              <p>{item.quote}</p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-dashed border-muted/60 bg-background text-xs text-muted"
              >
                Photo
              </span>
              <div>
                <p className="flex flex-wrap items-center gap-2 font-semibold">
                  {item.name}
                  {item.placeholder ? <span className="placeholder-pill">Placeholder</span> : null}
                </p>
                <p className="text-sm text-muted">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </ul>
  );
}
