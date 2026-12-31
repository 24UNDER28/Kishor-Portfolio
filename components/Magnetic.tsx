"use client";

import { useRef, type ReactNode, type MouseEvent, useSyncExternalStore } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";

const subscribeNoop = () => () => {};
function finePointer() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * A pointer-fine-only magnetic pull for primary CTAs.
 * Springs (Framer Motion) answer the pointer with a critically damped
 * return; nothing moves on touch or when reduced motion is preferred.
 */
export default function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribeNoop, finePointer, () => false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 200, damping: 20, mass: 0.35 });

  function onMove(e: MouseEvent) {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    x.set(Math.max(-18, Math.min(18, dx)));
    y.set(Math.max(-14, Math.min(14, dy)));
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <m.div
      ref={ref}
      style={enabled ? { x: sx, y: sy } : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block will-change-transform"
    >
      {children}
    </m.div>
  );
}
