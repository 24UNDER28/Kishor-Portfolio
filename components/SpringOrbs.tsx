"use client";

import { Component, type ReactNode } from "react";
import { Motion, spring, presets } from "react-motion";

/**
 * react-motion spring ornaments — mount-once entrance physics.
 *
 * Why mount-once only: react-motion (0.5.x) updates destinations from
 * `componentWillReceiveProps`, a lifecycle React 19 removed, so
 * continuously-retargeted springs would stall. Entrance springs whose
 * destination is fixed at mount are unaffected — exactly this use case.
 * Continuous spring physics (cursor, magnetic pull) lives in
 * Framer Motion, the maintained successor to this spring model.
 *
 * Loaded client-only (next/dynamic ssr:false in Hero) and wrapped in an
 * error boundary: if the legacy library ever fails, the hero simply
 * renders without ornaments.
 */
class OrbBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SpringOrbs() {
  return (
    <OrbBoundary>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Cobalt orb — well-damped spring entrance (settles cleanly) */}
        <Motion
          defaultStyle={{ x: -90, y: 60, s: 0.55, o: 0 }}
          style={{
            x: spring(0, presets.gentle),
            y: spring(0, presets.gentle),
            s: spring(1, { stiffness: 150, damping: 22 }),
            o: spring(1, { stiffness: 90, damping: 22 }),
          }}
        >
          {({ x, y, s, o }) => (
            <div
              className="absolute right-[8%] top-[16%] size-44 rounded-full bg-cobalt/35 blur-2xl sm:size-64"
              style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, opacity: o }}
            />
          )}
        </Motion>

        {/* Amber spark orb — gentle preset */}
        <Motion
          defaultStyle={{ x: 70, y: -30, s: 0.4, o: 0 }}
          style={{
            x: spring(0, presets.gentle),
            y: spring(0, presets.gentle),
            s: spring(1, presets.gentle),
            o: spring(1, { stiffness: 70, damping: 20 }),
          }}
        >
          {({ x, y, s, o }) => (
            <div
              className="absolute bottom-[22%] left-[4%] size-24 rounded-full bg-amber/30 blur-xl sm:size-36"
              style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, opacity: o }}
            />
          )}
        </Motion>

        {/* Outline ring that springs to a 24° rest angle */}
        <Motion
          defaultStyle={{ r: -140, s: 0.7 }}
          style={{ r: spring(24, { stiffness: 60, damping: 14 }), s: spring(1, { stiffness: 70, damping: 16 }) }}
        >
          {({ r, s }) => (
            <div
              className="absolute left-[38%] top-[8%] hidden size-28 rounded-full border border-cobalt-bright/40 lg:block"
              style={{ transform: `rotate(${r}deg) scale(${s})` }}
            />
          )}
        </Motion>
      </div>
    </OrbBoundary>
  );
}
