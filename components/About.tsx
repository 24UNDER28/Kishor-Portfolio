import { Accessibility, Gauge, LineChart, Waves, type LucideIcon } from "lucide-react";
import { about, principles } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const icons: LucideIcon[] = [Gauge, Waves, Accessibility, LineChart];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading title={about.heading} />
            <div data-reveal-group className="mt-8 space-y-5">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[58ch] leading-7 text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul data-reveal-group>
            {principles.map((principle, i) => {
              const Icon = icons[i] ?? Gauge;
              return (
                <li
                  key={principle.title}
                  className="flex gap-5 border-t border-line py-8 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-8"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cobalt-tint text-cobalt">
                    <Icon size={20} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-[62ch] leading-7 text-muted-foreground">{principle.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
