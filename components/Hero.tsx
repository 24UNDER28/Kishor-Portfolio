import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import { hero } from "@/lib/data";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-12 md:pt-20 lg:pt-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow mb-6">{hero.eyebrow}</p>
          <h1 id="hero-title" className="display-1">
            {hero.statement}
          </h1>
          <p className="lead mt-6 max-w-xl">{hero.sub}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={hero.primaryCta.href} showArrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6">
          <figure className="relative">
            <div className="overflow-hidden rounded-[28px] border border-border bg-surface">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                width={1200}
                height={800}
                priority
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 90vw, 100vw"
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
