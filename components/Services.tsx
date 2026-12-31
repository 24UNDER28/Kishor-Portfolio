import Reveal from "@/components/Reveal";
import { services } from "@/lib/data";

export default function ServicesList() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {services.map((service, index) => (
        <Reveal as="li" key={service.id} delay={index * 0.06} className="card flex h-full flex-col p-6 md:p-8">
          <p className="eyebrow">0{index + 1}</p>
          <h3 className="mt-4 text-2xl">{service.name}</h3>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{service.description}</p>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-foreground">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto border-t border-border pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Starting price</p>
            <p className="mt-2 flex flex-wrap items-center gap-2 font-heading text-xl">
              {service.price}
              {service.placeholder ? <span className="placeholder-pill">Placeholder</span> : null}
            </p>
            {service.unit ? <p className="text-sm text-muted">{service.unit}</p> : null}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
