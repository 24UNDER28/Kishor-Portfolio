import { Accessibility, Gauge, LineChart, Waves, type LucideIcon } from "lucide-react";
import { about, principles } from "@/lib/data";

const icons: LucideIcon[] = [Gauge, Waves, Accessibility, LineChart];
const cardTones = [
  "bg-night-3",
  "bg-[#14224d]",
  "bg-cobalt-deep",
  "bg-[#1d2b12]",
];

export default function About() {
  const words = about.statement.split(" ");
  return (
    <section id="about" className="relative scroll-mt-24 py-24 lg:py-36" aria-label="About">
      <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <p data-reveal className="type-data text-amber">02 — ABOUT</p>

        {/* Scroll-scrubbed word fill */}
        <p
          data-word-fill
          className="mt-10 max-w-6xl font-display text-3xl font-bold leading-[1.18] tracking-tight text-paper sm:text-5xl lg:text-6xl"
        >
          {words.map((w, i) => (
            <span key={i} className="wfill">
              {w}{" "}
            </span>
          ))}
        </p>

        <div data-reveal-group className="mt-12 grid max-w-4xl gap-5 text-muted-foreground sm:grid-cols-2">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="leading-7">
              {p}
            </p>
          ))}
        </div>

        {/* Sticky stacking principle cards */}
        <h3 data-reveal className="type-display-2 mt-24 text-paper">
          <span className="mask-line"><span data-line-inner>Four rules,</span></span>
          <span className="mask-line"><span data-line-inner>zero <em className="type-serif-italic text-cobalt-bright">shortcuts.</em></span></span>
        </h3>

        <div className="mt-14">
          {principles.map((principle, i) => {
            const Icon = icons[i] ?? Gauge;
            return (
              <article
                key={principle.title}
                data-stack-card
                style={{ top: `calc(5.5rem + ${i * 14}px)` }}
                className={`sticky mb-6 flex flex-col gap-6 rounded-[1.75rem] border border-white/10 p-8 text-paper shadow-[0_-20px_60px_rgba(0,0,0,0.45)] sm:p-12 lg:flex-row lg:items-center lg:justify-between ${cardTones[i]}`}
              >
                <div className="flex items-start gap-6">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-amber">
                    <Icon size={26} aria-hidden />
                  </span>
                  <div>
                    <p className="type-data text-white/50">RULE {String(i + 1).padStart(2, "0")}</p>
                    <h4 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {principle.title}
                    </h4>
                  </div>
                </div>
                <p className="max-w-[52ch] leading-7 text-paper/75 lg:text-right">{principle.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
