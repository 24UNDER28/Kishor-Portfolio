import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, growth marketing specialist. Background and experience details are placeholders.`,
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Measure the outcome, not the activity",
    body: "Every channel is tied to one business result and a baseline before budget moves.",
  },
  {
    title: "Fewer, better experiments",
    body: "A short list of clear hypotheses beats a long list of half-run tests.",
  },
  {
    title: "Plain-English reporting",
    body: "Decisions come with a recommendation, the evidence behind it, and what would change my mind.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-4">About</p>
            <h1 className="display-1">I help growth teams make clearer decisions.</h1>
            <p className="lead mt-6 max-w-2xl">
              I work with founders and in-house teams to choose the channels worth scaling, fix the leaks
              between acquisition and revenue, and build reporting that people trust.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="card flex flex-col justify-between gap-8 p-6 sm:p-8 3xl:p-10 lg:col-span-5">
            <div>
              <p className="eyebrow">Based in</p>
              <p className="mt-3 font-heading text-2xl">Kathmandu, Nepal</p>
              <p className="mt-2 text-sm text-muted">Working remotely with teams across time zones.</p>
            </div>
            <div className="rounded-xl border border-dashed border-border p-5">
              <p className="placeholder-pill">Placeholder</p>
              <p className="mt-3 text-sm text-muted">
                [Portrait photo — placeholder. Add a real, approved photo with descriptive alt text.]
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-y border-border bg-surface">
        <div className="container-site">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-4">How I work</p>
            <h2 className="display-2">Three principles</h2>
          </Reveal>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 0.06}
                className={`card p-6 md:p-8 3xl:p-10 ${
                  index === principles.length - 1 ? "sm:max-lg:col-span-2" : ""
                }`}
              >
                <p className="eyebrow">0{index + 1}</p>
                <h3 className="mt-4 text-2xl">{item.title}</h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow mb-4">Experience</p>
            <h2 className="display-2">Background</h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-6">
            <p className="text-[1.0625rem] leading-relaxed text-foreground">
              [Career history, roles and sectors — placeholder. Add verified details only.]
            </p>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-foreground">
              [Certifications, tools and specialisms — placeholder.]
            </p>
            <div className="mt-10">
              <Button href="/contact" showArrow>
                Book a call
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
