"use client";

import { useState } from "react";
import { getArticle } from "@/app/content/articles";

export default function ArticleWindow({ slug }: { slug?: string }) {
  const a = slug ? getArticle(slug) : undefined;
  const [copied, setCopied] = useState(false);

  if (!a) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="pixel" style={{ fontSize: 12 }}>
          ARTICLE NOT FOUND
        </div>
        <p style={{ margin: 0 }}>No such file: {slug ?? "?"}</p>
      </div>
    );
  }

  function copyLink() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    void navigator.clipboard?.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <article style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h2 className="pixel" style={{ fontSize: 15, margin: 0 }}>
        {a.title}
      </h2>
      <div style={{ color: "var(--os-fg-dim)" }}>{a.date}</div>
      <div>
        {a.tags.map((t) => (
          <span key={t} className="os-tag">
            {t}
          </span>
        ))}
      </div>
      {a.body.map((para, i) => (
        <p key={i} style={{ margin: 0 }}>
          {para}
        </p>
      ))}
      <hr className="os-hr" />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="os-btn" onClick={copyLink}>
          {copied ? "COPIED ✓" : "COPY LINK"}
        </button>
        <button className="os-btn" onClick={copyLink}>
          SHARE X
        </button>
        <button className="os-btn" onClick={copyLink}>
          SHARE IN
        </button>
      </div>
    </article>
  );
}
