import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { hero, site } from "@/lib/data";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-12 md:pt-20 lg:pt-24">
      {/* Decorative backdrop: soft glow and oversized wordmark. Hidden from assistive tech. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[80%]">
        <div className="hero-glow absolute inset-0" />
        <span className="hero-wordmark absolute left-1/2 top-[12%] -translate-x-1/2">{site.shortName}</span>
      </div>

      <div className="container-site relative text-center">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow mb-6">{hero.eyebrow}</p>
          <h1 id="hero-title" className="display-1">
            {hero.statement}
          </h1>
          <p className="lead mx-auto mt-6 max-w-2xl">{hero.sub}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={hero.primaryCta.href} showArrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mx-auto mt-16 max-w-4xl md:mt-20">
          <figure>
            <div className="overflow-hidden rounded-[28px] border border-border bg-surface shadow-[0_24px_60px_-32px_rgba(23,33,28,0.35)]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                width={1200}
                height={800}
                priority
                sizes="(min-width: 1024px) 896px, 100vw"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 text-sm text-muted">{hero.caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
