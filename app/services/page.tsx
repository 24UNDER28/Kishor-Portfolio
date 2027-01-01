import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ServicesList from "@/components/Services";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Growth marketing services with defined scope and starting prices. Prices are placeholders until confirmed.",
  alternates: { canonical: "/services" },
};

const steps = [
  {
    title: "Discovery call",
    body: "A short conversation about your goals, current channels and constraints. You leave with a clear view of what would help.",
  },
  {
    title: "Written scope",
    body: "A one-page plan with the work, timeline, responsibilities and price. Nothing starts until you approve it.",
  },
  {
    title: "Build, test, review",
    body: "Work runs in agreed sprints with a regular readout. Decisions are based on the numbers you agreed to track.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container-site">
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-4">Services</p>
            <h1 className="display-1">Three ways to work together</h1>
            <p className="lead mt-6">
              Each offer has a defined scope and a starting price. Prices are placeholders until confirmed. Not sure
              which fits? Book a call and we will work it out.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Service offers" className="section pt-10 md:pt-16">
        <div className="container-site">
          <ServicesList />
        </div>
      </section>

      <section className="section border-y border-border bg-surface">
        <div className="container-site">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-4">How it works</p>
            <h2 className="display-2">From first call to first readout</h2>
          </Reveal>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 0.06}
                className={`card p-6 md:p-8 3xl:p-10 ${
                  index === steps.length - 1 ? "sm:max-lg:col-span-2" : ""
                }`}
              >
                <p className="eyebrow">Step {index + 1}</p>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="display-2">Not sure which service fits?</h2>
              <p className="lead mt-5">A free call is the fastest way to find out.</p>
            </div>
            <Button href="/contact" showArrow>
              Book a call
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
