"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";

const subscribeNoop = () => () => {};
function clientEnabled() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Spring-trailed cursor ring (Framer Motion). Grows into a labelled
 * disc over [data-cursor] targets (work panels show "VIEW").
 * Fine-pointer devices only; hidden for reduced motion.
 * The native cursor stays visible — this is an accent, not a replacement.
 */
export default function Cursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const enabled = useSyncExternalStore(subscribeNoop, clientEnabled, () => false);
  const hasMoved = useRef(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  // Critically damped: tight following with no lingering oscillation.
  const sx = useSpring(mx, { stiffness: 500, damping: 38, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 500, damping: 38, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      // First pointer event jumps straight to the cursor instead of
      // streaking in from the (-100, -100) off-screen resting position.
      if (!hasMoved.current) {
        hasMoved.current = true;
        mx.jump(e.clientX);
        my.jump(e.clientY);
      } else {
        mx.set(e.clientX);
        my.set(e.clientY);
      }
      setVisible(true);
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor || null);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [mx, my, enabled]);

  if (!enabled) return null;

  return (
    <m.div
      data-cursor-ring
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[95]"
    >
      <m.div
        animate={{
          width: label ? 84 : 34,
          height: label ? 84 : 34,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          default: { type: "spring", stiffness: 420, damping: 30, mass: 0.6 },
          opacity: { duration: 0.18, ease: "easeOut" },
        }}
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${
          label ? "bg-amber text-night" : "border border-paper/70 mix-blend-difference"
        }`}
      >
        {label && <span className="font-mono text-[10px] font-bold tracking-[0.18em]">{label}</span>}
      </m.div>
    </m.div>
  );
}
