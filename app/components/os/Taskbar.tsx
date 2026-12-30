"use client";

import { useEffect, useState } from "react";
import { useOS } from "@/app/os/store";
import { site, desktopIcons } from "@/app/content/site";
import type { ThemeName } from "@/app/os/types";

const THEMES: { id: ThemeName; label: string }[] = [
  { id: "amber", label: "AMBER" },
  { id: "green", label: "GREEN" },
  { id: "blue", label: "BLUE" },
  { id: "white", label: "WHITE" },
];

export default function Taskbar({
  onOpenRoute,
}: {
  onOpenRoute: (r: string) => void;
}) {
  const { windows, focusedId, theme, sound, actions } = useOS();
  const [startOpen, setStartOpen] = useState(false);
  const [now, setNow] = useState("");

  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  function nav(r: string) {
    setStartOpen(false);
    onOpenRoute(r);
  }

  function downloadCv() {
    const blob = new Blob([site.cv], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kishor-cv.txt";
    a.click();
    URL.revokeObjectURL(url);
    setStartOpen(false);
  }

  return (
    <>
      {startOpen && (
        <div
          role="menu"
          style={{
            position: "absolute",
            left: 8,
            bottom: 44,
            zIndex: 9500,
            background: "var(--os-panel)",
            border: "2px solid var(--os-fg)",
            boxShadow: "0 0 26px var(--os-glow)",
            minWidth: 230,
            padding: 8,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div className="pixel" style={{ fontSize: 9, color: "var(--os-fg-dim)", padding: "2px 4px" }}>
              PROGRAMS
            </div>
            {desktopIcons
              .filter((i) => i.id !== "cv")
              .map((ic) => (
                <button
                  key={ic.id}
                  className="os-btn"
                  style={{ textAlign: "left" }}
                  onClick={() => nav(ic.route)}
                >
                  {ic.glyph} {ic.label}
                </button>
              ))}
            <hr className="os-hr" />
            <div className="pixel" style={{ fontSize: 9, color: "var(--os-fg-dim)", padding: "2px 4px" }}>
              SCREEN
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  className={`os-btn ${theme === t.id ? "active" : ""}`}
                  onClick={() => actions.setTheme(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <hr className="os-hr" />
            <button className="os-btn" onClick={() => actions.setSound(!sound)}>
              SOUND: {sound ? "ON" : "OFF"}
            </button>
            <button className="os-btn" onClick={downloadCv}>
              DOWNLOAD CV
            </button>
          </div>
        </div>
      )}
      <div className="os-taskbar">
        <button
          className={`os-btn ${startOpen ? "active" : ""}`}
          onClick={() => setStartOpen((s) => !s)}
          aria-haspopup="menu"
        >
          ⊞ START
        </button>
        <button
          className="os-btn"
          onClick={() => actions.showDesktop()}
          title="Show desktop"
        >
          🗔
        </button>
        <div style={{ display: "flex", gap: 6, overflow: "auto", flex: 1 }}>
          {windows.map((w) => (
            <button
              key={w.id}
              className={`os-task-btn ${
                focusedId === w.id && !w.minimized ? "active" : ""
              }`}
              onClick={() => actions.focusWindow(w.id)}
            >
              {w.title}
            </button>
          ))}
        </div>
        <button
          className="os-btn"
          onClick={() => actions.setSound(!sound)}
          title="Toggle sound"
        >
          {sound ? "🔊" : "🔇"}
        </button>
        <span className="os-clock">{now}</span>
      </div>
    </>
  );
}
