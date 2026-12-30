"use client";

import { useEffect, useState } from "react";
import { useOS } from "@/app/os/store";
import { site } from "@/app/content/site";

const LINES = [
  "NOSTALGIA-PC BIOS v1.02",
  "CPU: PHOSPHOR 8088    MEMORY: 640K OK",
  "DETECTING DRIVES ... A: C:",
  `USER: ${site.owner.toUpperCase()}`,
  "LOADING OS ......... DONE",
];

export default function BootScreen() {
  const { actions } = useOS();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown < LINES.length) {
      const t = setTimeout(() => setShown((s) => s + 1), 280);
      return () => clearTimeout(t);
    }
  }, [shown]);

  useEffect(() => {
    const onKey = () => actions.boot();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [actions]);

  return (
    <div
      className="os-boot"
      onClick={actions.boot}
      role="button"
      tabIndex={0}
      aria-label="Power on"
    >
      <div className="os-boot-lines">
        {LINES.slice(0, shown).join("\n")}
        {shown < LINES.length ? <span className="caret" /> : null}
      </div>
      {shown >= LINES.length && (
        <div className="os-boot-prompt caret">
          PRESS ANY KEY / CLICK TO POWER ON
        </div>
      )}
    </div>
  );
}
