"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { services, type Service } from "@/lib/data";
import { STACK_MOTION, stackCardPose } from "@/lib/servicesStack";

const pad = (value: number) => String(value).padStart(2, "0");

interface ServiceCardProps {
  service: Service;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduced: boolean;
}

function ServiceCard({ service, index, count, progress, reduced }: ServiceCardProps) {
  const scale = useTransform(
    progress,
    (latest) => stackCardPose(latest, index, count).scale,
  );
  const opacity = useTransform(
    progress,
    (latest) => stackCardPose(latest, index, count).opacity,
  );
  const titleId = `service-${service.id}-title`;

  return (
    <motion.article
      aria-labelledby={titleId}
      data-service-index={index}
      initial={false}
      style={{
        top: `calc(var(--services-sticky-top) + ${index * STACK_MOTION.stickyOffsetPx}px)`,
        zIndex: index + 1,
        scale: reduced ? 1 : scale,
        opacity: reduced ? 1 : opacity,
      }}
      className="card services-stack__card w-full p-5 shadow-[0_24px_60px_-32px_rgba(23,33,28,0.4)] xs:p-6 sm:p-8 lg:p-10 3xl:p-12"
    >
      <div className="grid flex-1 grid-rows-[auto_minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-12 3xl:gap-16">
        <div>
          <p className="eyebrow">
            {pad(index + 1)} <span className="text-muted">/ {pad(count)}</span>
          </p>
          <h3 id={titleId} className="mt-5 text-2xl xs:text-3xl md:text-4xl lg:text-5xl 3xl:text-6xl">
            {service.name}
          </h3>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {service.description}
          </p>
        </div>

        <div className="flex flex-col lg:border-l lg:border-border lg:pl-10">
          <ul className="mt-8 flex flex-col gap-3 pb-8 text-[0.9375rem] text-foreground lg:mt-0 lg:pb-0 md:text-base">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto border-t border-border pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Starting price
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2 font-heading text-xl md:text-2xl 3xl:text-3xl">
              {service.price}
              {service.placeholder ? (
                <span className="placeholder-pill">Placeholder</span>
              ) : null}
            </p>
            {service.unit ? <p className="text-sm text-muted">{service.unit}</p> : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Full-width service cards that stick below the header and stack as the page
 * scrolls. The scroll progress only adds a small scale/opacity treatment to
 * cards that are being covered; the cards themselves stay in document order.
 */
export default function ServicesList() {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end start"],
  });

  return (
    <div ref={stackRef} className="services-stack">
      {services.map((service, index) => (
        <ServiceCard
          key={service.id}
          service={service}
          index={index}
          count={services.length}
          progress={scrollYProgress}
          reduced={reduced}
        />
      ))}
    </div>
  );
}
