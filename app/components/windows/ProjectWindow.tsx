"use client";

import type { CSSProperties } from "react";
import { getProject } from "@/app/content/projects";

export default function ProjectWindow({
  slug,
  onOpenRoute,
}: {
  slug?: string;
  onOpenRoute: (r: string) => void;
}) {
  const p = slug ? getProject(slug) : undefined;
  if (!p) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="pixel" style={{ fontSize: 12 }}>
          PROJECT NOT FOUND
        </div>
        <p style={{ margin: 0 }}>
          The file <code>{slug ?? "?"}</code> does not exist on this disk.
        </p>
        <button className="os-btn" onClick={() => onOpenRoute("/work")}>
          ← BACK TO WORK
        </button>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div
        className="os-tile"
        style={
          {
            height: 150,
            "--tile-a": p.palette[0],
            "--tile-b": p.palette[1],
          } as CSSProperties
        }
      >
        <span className="os-tile-label">{p.category}</span>
      </div>
      <h2 className="pixel" style={{ fontSize: 16, margin: 0 }}>
        {p.title}
      </h2>
      <div style={{ color: "var(--os-fg-dim)" }}>
        {p.client} · {p.year} · {p.role}
      </div>
      <p style={{ margin: 0 }}>{p.summary}</p>
      <div>
        {p.tags.map((t) => (
          <span key={t} className="os-tag">
            {t}
          </span>
        ))}
      </div>
      <hr className="os-hr" />
      <div className="pixel" style={{ fontSize: 10 }}>
        GALLERY
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: 10,
        }}
      >
        {p.gallery.map((g, i) => (
          <div
            key={i}
            className="os-tile"
            style={
              {
                height: 90,
                "--tile-a": p.palette[0],
                "--tile-b": p.palette[1],
              } as CSSProperties
            }
          >
            <span className="os-tile-label">
              {g.kind === "video" ? "▶ " : "▣ "}
              {g.label}
            </span>
          </div>
        ))}
      </div>
      <button className="os-btn" onClick={() => onOpenRoute("/work")}>
        ← WORK
      </button>
    </div>
  );
}
