"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import {
  RAIL_MOTION,
  advanceRail,
  cardEmphasis,
  flingVelocity,
  nearestLoopTarget,
  type RailPhysics,
} from "@/lib/rail";
import type { Project } from "@/lib/data";

/**
 * Infinite auto-sliding rail for the Selected work section.
 *
 * The motion is a single scalar `offset` (px) plus a `velocity` (px/s) driven by
 * one rAF loop; the track is one `translate3d` away from them and each card gets
 * a scale/opacity from its distance to the centre. The resulting feel — constant
 * drift, ease to a stop on hover, momentum that settles back into the drift —
 * mirrors the Framer "team card carousel" reference. See
 * docs/work-carousel-animation.md for the analysis, and lib/rail.ts for the
 * physics (kept pure so it can be tested).
 *
 * The list is rendered several times and the offset wraps on the width of ONE
 * copy, which is what makes the loop seamless: at the wrap point the pixels are
 * identical, so nothing ever fades, snaps or resets.
 */

interface WorkCarouselProps {
  projects: Project[];
  /** Overrides the auto-slide speed (px/s). */
  speed?: number;
  className?: string;
}

interface RailState extends RailPhysics {
  /** Card width + gap, px. */
  step: number;
  cardWidth: number;
  viewportWidth: number;
  reduced: boolean;
  /** Pointer x at drag start. */
  dragStartX: number;
  /** Offset at drag start (kept in sync when the offset wraps mid-drag). */
  dragStartOffset: number;
  /** Largest absolute pointer movement of the current drag. */
  moved: number;
  samples: { t: number; x: number }[];
}

const createState = (): RailState => ({
  offset: 0,
  velocity: 0,
  target: null,
  dragging: false,
  visible: false,
  hovering: false,
  focused: false,
  pauseUntil: 0,
  setWidth: 0,
  step: 0,
  cardWidth: 0,
  viewportWidth: 0,
  reduced: false,
  dragStartX: 0,
  dragStartOffset: 0,
  moved: 0,
  samples: [],
});

export default function WorkCarousel({ projects, speed = RAIL_MOTION.driftSpeed, className }: WorkCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef<RailState>(createState());
  const [copies, setCopies] = useState(3);

  /** Writes the track transform + per-card emphasis for the current offset. */
  const paint = useCallback(() => {
    const s = state.current;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-s.offset}px, 0, 0)`;
    }
    if (s.reduced || s.setWidth <= 0) return;

    const centre = s.viewportWidth / 2;
    const count = projects.length;

    itemRefs.current.forEach((el, index) => {
      if (!el) return;
      const copy = Math.floor(index / count);
      const slot = index % count;
      const cardCentre = copy * s.setWidth + slot * s.step + s.cardWidth / 2 - s.offset;
      const { scale, opacity } = cardEmphasis(cardCentre - centre, s.cardWidth);
      el.style.transform = `scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
    });
  }, [projects.length]);

  /** Measures the rail and decides how many copies are needed to fill it. */
  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const first = itemRefs.current[0];
    if (!viewport || !track || !first) return;

    const s = state.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // offsetWidth (not getBoundingClientRect) so our own scale transform can
    // never feed back into the measurement.
    const cardWidth = first.offsetWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = cardWidth + gap || 1;
    const setWidth = step * projects.length;

    s.reduced = reduced;
    s.cardWidth = cardWidth;
    s.step = step;
    s.setWidth = setWidth;
    s.viewportWidth = viewport.clientWidth;

    // Two copies past the viewport (plus one for safety) is enough for the
    // offset to wrap at any point without ever exposing an edge.
    const needed = Math.max(3, Math.ceil(viewport.clientWidth / setWidth) + 2);
    setCopies(reduced ? 1 : needed);
    paint();
  }, [paint, projects.length]);

  useEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    if (trackRef.current) observer.observe(trackRef.current);
    // Card widths change once the webfonts land.
    document.fonts?.ready.then(measure).catch(() => {});

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMediaChange = () => {
      if (media.matches) {
        const s = state.current;
        s.reduced = true;
        s.target = null;
        s.velocity = 0;
        s.offset = 0;
        trackRef.current?.style.removeProperty("transform");
        itemRefs.current.forEach((el) => {
          el?.style.removeProperty("transform");
          el?.style.removeProperty("opacity");
        });
      }
      measure();
    };
    media.addEventListener("change", onMediaChange);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", onMediaChange);
    };
  }, [measure]);

  // No drift while the section is off screen.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        state.current.visible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // The animation loop.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.current.reduced = true;
      return;
    }

    const s = state.current;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      // Clamp dt so a backgrounded tab cannot teleport the rail on return.
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;

      if (s.setWidth > 0) {
        advanceRail(s, dt, now, speed);
        paint();
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paint, speed]);

  const glideToIndex = useCallback((index: number) => {
    const s = state.current;
    if (s.setWidth <= 0 || s.reduced) return;
    const desired = index * s.step + s.cardWidth / 2 - s.viewportWidth / 2;
    s.target = nearestLoopTarget(desired, s.offset, s.setWidth);
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (s.reduced) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    s.dragging = true;
    s.target = null;
    s.moved = 0;
    s.dragStartX = event.clientX;
    s.dragStartOffset = s.offset;
    s.samples = [{ t: event.timeStamp, x: event.clientX }];
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = event.clientX - s.dragStartX;
    s.moved = Math.max(s.moved, Math.abs(dx));

    // Wrap the dragged offset into one copy — and move the drag anchor by the
    // same amount so `offset = dragStartOffset - dx` keeps holding. Without
    // this a very long drag could run past the copies that were rendered.
    let next = s.dragStartOffset - dx;
    if (s.setWidth > 0) {
      const wrapped = ((next % s.setWidth) + s.setWidth) % s.setWidth;
      s.dragStartOffset -= next - wrapped;
      next = wrapped;
    }
    s.offset = next;
    s.samples.push({ t: event.timeStamp, x: event.clientX });
    if (s.samples.length > 6) s.samples.shift();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.velocity = flingVelocity(s.samples, event.timeStamp);
    // Let the fling keep travelling for a moment, even under the cursor.
    s.pauseUntil = event.timeStamp + RAIL_MOTION.flingWindow;
    s.samples = [];
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    // A drag must never open a case study.
    if (state.current.moved > 6) {
      event.preventDefault();
      event.stopPropagation();
      state.current.moved = 0;
    }
  };

  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const s = state.current;
    if (s.reduced || s.setWidth <= 0) return;
    // Only take over gestures that are clearly horizontal; vertical scrolling
    // stays with the page.
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    s.target = null;
    s.offset = s.offset + event.deltaX;
    s.velocity = Math.min(
      Math.max(event.deltaX * 10, -RAIL_MOTION.maxVelocity),
      RAIL_MOTION.maxVelocity,
    );
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const s = state.current;
    if (s.reduced) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const base = s.target ?? s.offset;
    s.target = nearestLoopTarget(base + direction * s.step, s.offset, s.setWidth);
  };

  const onFocusCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    const s = state.current;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-rail-index]");
    if (!card) return;
    s.focused = true;
    if (card.dataset.railCopy !== "0") return;
    glideToIndex(Number(card.dataset.railIndex));
  };

  const onBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    state.current.focused = false;
  };

  const items = Array.from({ length: copies * projects.length }, (_, index) => index);

  return (
    <div className={className}>
      <div
        ref={viewportRef}
        className="work-carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label="Selected work — auto-sliding, drag, or use the arrow keys"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") state.current.hovering = true;
        }}
        onPointerLeave={() => {
          state.current.hovering = false;
        }}
        onClickCapture={onClickCapture}
        onWheel={onWheel}
        onKeyDown={onKeyDown}
        onFocusCapture={onFocusCapture}
        onBlurCapture={onBlurCapture}
      >
        <div ref={trackRef} className="work-carousel__track">
          {items.map((index) => {
            const slot = index % projects.length;
            const copy = Math.floor(index / projects.length);
            const project = projects[slot];
            return (
              <div
                key={`${project.id}-${copy}`}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="work-carousel__item"
                data-rail-index={slot}
                data-rail-copy={copy}
                aria-hidden={copy > 0 ? true : undefined}
                inert={copy > 0 ? true : undefined}
              >
                <ProjectCard project={project} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="container-site">
        <p className="mt-6 text-xs text-muted">
          Auto-slides. Drag, scroll sideways, or focus a card and press ← → to browse.
        </p>
      </div>
    </div>
  );
}
