import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { hero } from "@/lib/data";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="page-hero relative overflow-hidden">
      {/* Decorative backdrop: soft brand glow only. Hidden from assistive tech. */}
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[80%]" />

      <div className="container-site relative text-center">
        <Reveal className="mx-auto max-w-5xl 3xl:max-w-6xl 4xl:max-w-7xl">
          <p className="eyebrow mb-6 md:mb-8">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero-title">
            {hero.statement}
          </h1>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 xs:flex-row xs:items-center md:mt-14">
            <Button href={hero.primaryCta.href} showArrow className="w-full xs:w-auto">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary" className="w-full xs:w-auto">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
