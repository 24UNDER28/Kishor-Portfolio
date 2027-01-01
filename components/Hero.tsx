import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { hero } from "@/lib/data";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-hero hero-home relative overflow-hidden"
    >
      {/* Decorative backdrop: soft brand glow only. Hidden from assistive tech. */}
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[80%]" />

      <div className="container-site relative text-center">
        <Reveal className="mx-auto max-w-5xl 3xl:max-w-6xl 4xl:max-w-7xl">
          <p className="eyebrow mb-6 md:mb-8">{hero.eyebrow}</p>
          <div className="flex flex-col items-stretch justify-center gap-3 xs:flex-row xs:items-center">
            <Button href={hero.primaryCta.href} showArrow className="w-full xs:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" className="w-full xs:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <p className="subheading mx-auto mt-6 max-w-3xl font-semibold text-foreground xs:text-2xl md:mt-8 md:text-3xl 3xl:text-4xl">
            {hero.subheading}
          </p>
        </Reveal>
      </div>

      {/*
        Portfolio name as a full-width text marquee along the bottom of the
        hero (see .hero-marquee in globals.css). The heading's accessible
        name is the statement once; the duplicated, scrolling track inside
        is decorative and hidden from assistive tech.
      */}
      <h1 id="hero-title" className="hero-title hero-marquee" aria-label={hero.statement}>
        <span className="hero-marquee__track" aria-hidden="true">
          <span className="hero-marquee__chunk">{hero.statement}</span>
          <span className="hero-marquee__chunk">{hero.statement}</span>
        </span>
      </h1>
    </section>
  );
}
