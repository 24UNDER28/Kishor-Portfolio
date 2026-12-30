import type { Metadata } from "next";
import DesktopShell from "@/app/DesktopShell";
import { site, timeline, clients, testimonials, faq } from "@/app/content/site";

export const metadata: Metadata = {
  title: "About — Kishor Shahi Thakuri",
  description: site.tagline,
};

export default function AboutPage() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>About {site.owner}</h1>
        <p>
          {site.role} in {site.location}. {site.tagline}
        </p>
        <h2>Timeline</h2>
        <ul>
          {timeline.map((t) => (
            <li key={t.title}>
              {t.year}: {t.title} — {t.place}
            </li>
          ))}
        </ul>
        <h2>Clients</h2>
        <ul>
          {clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h2>FAQ</h2>
        <dl>
          {faq.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
        <h2>Testimonials</h2>
        {testimonials.map((t) => (
          <blockquote key={t.name}>
            {t.quote} — {t.name}, {t.role}
          </blockquote>
        ))}
      </div>
    </>
  );
}
