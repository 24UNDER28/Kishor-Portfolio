import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { hero } from "@/lib/data";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-12 md:pt-20 lg:pt-24">
      {/* Decorative backdrop: soft brand glow only. Hidden from assistive tech. */}
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[80%]" />

      <div className="container-site relative text-center">
        <Reveal className="mx-auto max-w-5xl py-16 md:py-24 lg:py-28">
          <p className="eyebrow mb-8">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero-title">
            {hero.statement}
          </h1>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-14">
            <Button href={hero.primaryCta.href} showArrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
