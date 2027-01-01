import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WorkCarousel from "@/components/WorkCarousel";
import ServicesList from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import NoteCard from "@/components/NoteCard";
import FaqAccordion from "@/components/FaqAccordion";
import { closingCta, faqs, notes, projects, site } from "@/lib/data";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = projects.slice(0, 4);
  const latest = notes.slice(0, 3);

  return (
    <>
      <Hero />

      <section aria-labelledby="work-title" className="section">
        <div className="container-site">
          <SectionHeading
            id="work-title"
            eyebrow="Selected work"
            title="Recent projects and what they changed"
            intro="Case-study details are placeholders until verified results can be shared."
            action={
              <Link href="/work" className="link-underline text-sm font-semibold">
                View all work
              </Link>
            }
          />
        </div>
        <WorkCarousel projects={featured} />
      </section>

      <section id="services" aria-labelledby="services-title" className="section scroll-mt-24 border-y border-border bg-surface">
        <div className="container-site">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="Three ways to work together"
            intro="Each offer has a defined scope. Prices shown are starting points."
          />
          <ServicesList />
        </div>
      </section>

      <section aria-labelledby="testimonials-title" className="section">
        <div className="container-site">
          <SectionHeading
            id="testimonials-title"
            eyebrow="Testimonials"
            title="What clients say"
            intro="Quotes will be added once they are verified and approved for publication."
          />
          <Testimonials />
        </div>
      </section>

      <section aria-labelledby="notes-title" className="section border-t border-border bg-surface">
        <div className="container-site">
          <SectionHeading
            id="notes-title"
            eyebrow="Latest notes"
            title="Practical thinking on growth"
            action={
              <Link href="/notes" className="link-underline text-sm font-semibold">
                All notes
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1">
            {latest.map((note) => (
              <NoteCard key={note.slug} note={note} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">FAQ</p>
            <h2 id="faq-title" className="display-2">
              Questions, answered
            </h2>
            <p className="lead mt-5">
              Still unsure? Send a note and I will reply with a clear next step.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="cta-title" className="pb-20 md:pb-28">
        <div className="container-site">
          <Reveal className="relative overflow-hidden rounded-[28px] bg-accent px-5 py-12 text-white xs:px-8 sm:px-10 md:px-16 md:py-20 3xl:px-20 3xl:py-24">
            <p className="eyebrow mb-5 text-white/85">{closingCta.eyebrow}</p>
            <h2 id="cta-title" className="display-2 max-w-3xl text-white">
              {closingCta.heading}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">{closingCta.body}</p>
            <div className="mt-10">
              <Link
                href={closingCta.button.href}
                className="btn w-full bg-white text-accent hover:bg-accent-soft hover:text-accent-hover xs:w-auto"
              >
                {closingCta.button.label}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
