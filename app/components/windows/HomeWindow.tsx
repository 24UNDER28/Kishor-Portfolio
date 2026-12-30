"use client";

import { useEffect, useState } from "react";
import { site } from "@/app/content/site";

function useTypewriter(text: string, speed = 26) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export default function HomeWindow({
  onOpenRoute,
}: {
  onOpenRoute: (r: string) => void;
}) {
  const intro = useTypewriter(site.tagline);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h1 className="pixel" style={{ fontSize: 22, margin: 0 }}>
        {site.owner}
      </h1>
      <div style={{ color: "var(--os-fg-dim)" }}>
        {site.role} · {site.location}
      </div>
      <p style={{ minHeight: "3em", margin: 0 }}>
        {intro}
        <span className="caret" />
      </p>
      <div className="pixel" style={{ fontSize: 10 }}>
        {site.now}
      </div>
      <div className="pixel" style={{ fontSize: 10, color: "var(--os-fg-dim)" }}>
        {site.availability}
      </div>
      <hr className="os-hr" />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="os-btn" onClick={() => onOpenRoute("/work")}>
          OPEN WORK
        </button>
        <button className="os-btn" onClick={() => onOpenRoute("/about")}>
          ABOUT
        </button>
        <button className="os-btn" onClick={() => onOpenRoute("/contact")}>
          CONTACT
        </button>
      </div>
      <p style={{ color: "var(--os-fg-dim)", margin: 0 }}>
        Open an icon to see a page.
      </p>
    </div>
  );
}
