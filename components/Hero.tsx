import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { hero } from "@/lib/data";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-hero hero-home relative overflow-hidden"
    >
      {/* Decorative backdrop: soft brand glow, animated vertical hairlines, and
          an animated noise grain over both. Hidden from assistive tech.
          .hero-noise is oversized in CSS (see globals.css) so its jitter
          animation never exposes an edge. */}
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[80%]" />
      <div aria-hidden="true" className="hero-lines pointer-events-none absolute inset-0">
        <span className="hero-lines__line" />
        <span className="hero-lines__line" />
        <span className="hero-lines__line" />
        <span className="hero-lines__line" />
        <span className="hero-lines__line" />
      </div>
      <div aria-hidden="true" className="hero-noise pointer-events-none absolute" />

      <div className="container-site relative text-center">
        <Reveal className="mx-auto max-w-5xl 3xl:max-w-6xl 4xl:max-w-7xl">
          <p className="eyebrow mb-6 md:mb-8">{hero.eyebrow}</p>
          {/*
            Sub-heading above the buttons, at 2.5x its previous hero sizes
            (base ~1.25rem → 3.125rem, xs 1.5rem → 3.75rem, md 1.875rem →
            4.6875rem, 3xl 2.25rem → 5.625rem). The global .subheading
            size is unchanged — this scale is hero-only, via utilities.
          */}
          <p className="subheading mx-auto max-w-6xl font-semibold leading-[1.15] text-foreground text-[3.125rem] xs:text-[3.75rem] md:text-[4.6875rem] 3xl:text-[5.625rem]">
            {hero.subheading}
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 xs:flex-row xs:items-center md:mt-8">
            <Button href={hero.primaryCta.href} showArrow className="w-full xs:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" className="w-full xs:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </div>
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
