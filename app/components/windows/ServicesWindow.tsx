"use client";

import { services } from "@/app/content/site";

export default function ServicesWindow() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <h2 className="pixel" style={{ fontSize: 16, margin: 0 }}>
        Services &amp; pricing
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 12,
        }}
      >
        {services.map((s) => (
          <div key={s.title} className="os-tile" style={{ padding: 12, height: "auto" }}>
            <div className="pixel" style={{ fontSize: 11, marginBottom: 6 }}>
              {s.title}
            </div>
            <div style={{ color: "var(--os-fg-dim)", marginBottom: 8 }}>
              {s.price}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {s.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p style={{ color: "var(--os-fg-dim)", margin: 0 }}>
        Fixed scope, two refinement rounds, production files included. Ask for a
        quote via the Contact window.
      </p>
    </div>
  );
}
