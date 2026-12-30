"use client";

import { articles } from "@/app/content/articles";

export default function JournalWindow({
  onOpenRoute,
}: {
  onOpenRoute: (r: string) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="pixel" style={{ fontSize: 11 }}>
        C:\JOURNAL\ ({articles.length} posts)
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {articles.map((a) => (
          <button
            key={a.slug}
            onClick={() => onOpenRoute(`/journal/${a.slug}`)}
            style={{
              background: "none",
              border: "none",
              borderBottom: "2px dashed var(--os-fg-dim)",
              padding: "0 0 10px 0",
              cursor: "pointer",
              color: "inherit",
              textAlign: "left",
            }}
          >
            <div className="pixel" style={{ fontSize: 11 }}>
              {a.title}
            </div>
            <div style={{ color: "var(--os-fg-dim)" }}>{a.date}</div>
            <div>{a.excerpt}</div>
            <div>
              {a.tags.map((t) => (
                <span key={t} className="os-tag">
                  {t}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
