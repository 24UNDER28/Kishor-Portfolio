"use client";

import { site, timeline, clients, testimonials, faq } from "@/app/content/site";

export default function AboutWindow({
  onOpenRoute,
}: {
  onOpenRoute: (r: string) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <h2 className="pixel" style={{ fontSize: 16, margin: 0 }}>
        About
      </h2>
      <p style={{ margin: 0 }}>
        {site.owner} — {site.role.toLowerCase()} in {site.location}.{" "}
        {site.tagline}
      </p>

      <div className="pixel" style={{ fontSize: 10 }}>
        TIMELINE
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {timeline.map((t) => (
          <div key={t.title} style={{ display: "flex", gap: 10 }}>
            <span style={{ color: "var(--os-fg-dim)", minWidth: 110 }}>
              {t.year}
            </span>
            <span>
              {t.title} — {t.place}
            </span>
          </div>
        ))}
      </div>

      <hr className="os-hr" />
      <div className="pixel" style={{ fontSize: 10 }}>
        CLIENTS
      </div>
      <div>
        {clients.map((c) => (
          <span key={c} className="os-tag">
            {c}
          </span>
        ))}
      </div>

      <hr className="os-hr" />
      <div className="pixel" style={{ fontSize: 10 }}>
        TESTIMONIALS
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {testimonials.map((t) => (
          <blockquote key={t.name} style={{ margin: 0 }}>
            <p style={{ margin: 0 }}>“{t.quote}”</p>
            <div style={{ color: "var(--os-fg-dim)" }}>
              — {t.name}, {t.role}
            </div>
          </blockquote>
        ))}
      </div>

      <hr className="os-hr" />
      <div className="pixel" style={{ fontSize: 10 }}>
        FAQ
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {faq.map((f) => (
          <div key={f.q}>
            <div className="pixel" style={{ fontSize: 10 }}>
              Q: {f.q}
            </div>
            <div style={{ color: "var(--os-fg-dim)" }}>{f.a}</div>
          </div>
        ))}
      </div>

      <hr className="os-hr" />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {site.social.map((s) => (
          <a key={s.label} className="os-btn" href={s.href} target="_blank" rel="noreferrer">
            {s.label}
          </a>
        ))}
        <button className="os-btn" onClick={() => onOpenRoute("/contact")}>
          CONTACT
        </button>
      </div>
    </div>
  );
}
