"use client";

import type { CSSProperties } from "react";
import { projects } from "@/app/content/projects";

export default function WorkWindow({
  onOpenRoute,
}: {
  onOpenRoute: (r: string) => void;
}) {
  return (
    <div>
      <div className="pixel" style={{ fontSize: 11, marginBottom: 12 }}>
        C:\WORK\ ({projects.length} items)
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: 12,
        }}
      >
        {projects.map((p) => (
          <button
            key={p.slug}
            onClick={() => onOpenRoute(`/work/${p.slug}`)}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              color: "inherit",
              textAlign: "left",
            }}
          >
            <div
              className="os-tile"
              style={
                {
                  height: 120,
                  "--tile-a": p.palette[0],
                  "--tile-b": p.palette[1],
                } as CSSProperties
              }
            >
              <span className="os-tile-label">{p.category}</span>
            </div>
            <div className="pixel" style={{ fontSize: 9, marginTop: 6 }}>
              {p.title}
            </div>
            <div style={{ color: "var(--os-fg-dim)" }}>
              {p.client} · {p.year}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
