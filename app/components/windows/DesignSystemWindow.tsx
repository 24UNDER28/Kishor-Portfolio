"use client";

import type { CSSProperties } from "react";
import { useOS } from "@/app/os/store";
import type { ThemeName } from "@/app/os/types";

const THEMES: ThemeName[] = ["amber", "green", "blue", "white"];

export default function DesignSystemWindow() {
  const { theme, actions } = useOS();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <h2 className="pixel" style={{ fontSize: 15, margin: 0 }}>
        Design system
      </h2>

      <div className="pixel" style={{ fontSize: 10 }}>
        SCREEN COLOUR
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {THEMES.map((t) => (
          <button
            key={t}
            className={`os-btn ${theme === t ? "active" : ""}`}
            onClick={() => actions.setTheme(t)}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      <hr className="os-hr" />
      <div className="pixel" style={{ fontSize: 10 }}>
        TYPE
      </div>
      <div className="pixel" style={{ fontSize: 16 }}>
        Press Start 2P — headings
      </div>
      <div style={{ fontSize: 22 }}>VT323 — body &amp; terminal text 0123456789</div>

      <hr className="os-hr" />
      <div className="pixel" style={{ fontSize: 10 }}>
        CONTROLS
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button className="os-btn">DEFAULT</button>
        <button className="os-btn active">ACTIVE</button>
        <span className="os-tag">TAG</span>
        <span className="os-tag">CHIP</span>
      </div>
      <input className="os-input" placeholder="input field" readOnly />

      <hr className="os-hr" />
      <div className="pixel" style={{ fontSize: 10 }}>
        TILES
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <div className="os-tile" style={{ height: 70, flex: 1, "--tile-a": "#ffb000", "--tile-b": "#3a2400" } as CSSProperties} />
        <div className="os-tile" style={{ height: 70, flex: 1, "--tile-a": "#4db2ff", "--tile-b": "#062033" } as CSSProperties} />
      </div>
    </div>
  );
}
