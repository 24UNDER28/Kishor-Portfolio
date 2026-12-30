"use client";

import { useRef, type ReactNode } from "react";
import { useOS, TASKBAR_H } from "@/app/os/store";
import type { OSWindowState } from "@/app/os/types";

export default function WindowFrame({
  win,
  focused,
  children,
  onClose,
}: {
  win: OSWindowState;
  focused: boolean;
  children: ReactNode;
  onClose: () => void;
}) {
  const { actions, viewport } = useOS();
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  function onPointerDown(e: React.PointerEvent) {
    if (win.maximized) return;
    if ((e.target as HTMLElement).closest(".os-win-btn")) return;
    actions.focusWindow(win.id);
    drag.current = { dx: e.clientX - win.rect.x, dy: e.clientY - win.rect.y };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current || win.maximized) return;
    let x = e.clientX - drag.current.dx;
    let y = e.clientY - drag.current.dy;
    x = Math.max(0, Math.min(x, Math.max(0, viewport.w - win.rect.w)));
    y = Math.max(
      0,
      Math.min(y, Math.max(0, viewport.h - TASKBAR_H - win.rect.h))
    );
    actions.moveWindow(win.id, Math.round(x), Math.round(y));
  }
  function onPointerUp(e: React.PointerEvent) {
    drag.current = null;
    try {
      (e.currentTarget as Element).releasePointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  }

  const style = {
    left: win.rect.x,
    top: win.rect.y,
    width: win.rect.w,
    height: win.rect.h,
    zIndex: win.z,
  } as const;

  return (
    <section
      className={`os-window ${focused ? "focused" : ""} ${
        win.minimized ? "minimized" : ""
      }`}
      style={style}
      onPointerDown={() => actions.focusWindow(win.id)}
      aria-label={win.title}
    >
      <header
        className="os-titlebar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <span className="os-titlebar-glyph" aria-hidden>
          🗔
        </span>
        <span className="os-titlebar-title">{win.title}</span>
        <div className="os-win-btns">
          <button
            className="os-win-btn"
            aria-label="Minimize"
            onClick={(e) => {
              e.stopPropagation();
              actions.minimizeWindow(win.id);
            }}
          >
            _
          </button>
          <button
            className="os-win-btn"
            aria-label={win.maximized ? "Restore" : "Maximize"}
            onClick={(e) => {
              e.stopPropagation();
              actions.toggleMaximize(win.id);
            }}
          >
            {win.maximized ? "❐" : "□"}
          </button>
          <button
            className="os-win-btn"
            aria-label="Close"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            ×
          </button>
        </div>
      </header>
      <div className="os-window-body">{children}</div>
    </section>
  );
}
