"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import {
  STACK_EASE,
  STACK_MOTION,
  decideSwipe,
  rotateOrder,
  stackPose,
} from "@/lib/servicesStack";

/**
 * Services as an auto-sliding stacked deck — the animation from the Framer
 * "Stacked Card" showcase (https://stackedcard.framer.website/).
 *
 * Cards cascade behind the front card (each shrunk and dropped by a step).
 * Every beat the front card drops: it slides horizontally off to the left,
 * rotating a few degrees and fading out, while the next card scales up into
 * place. The dropped card then recycles to the back of the deck — hidden
 * behind the others, so the snap is invisible — and the deck loops forever.
 * See docs/services-stack-animation.md and lib/servicesStack.ts.
 *
 * Cards share one grid cell, so the deck is as tall as the tallest service
 * and every card stretches to the same height. Auto-play pauses on hover,
 * focus, drag and off-screen; with reduced motion there is no auto-play and
 * stepping is instant.
 */

type CardAnimate = {
  x: number | number[];
  y: number;
  scale: number;
  rotate: number | number[];
  opacity: number | number[];
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function ServicesList() {
  const count = services.length;
  const reduced = useReducedMotion() ?? false;

  /** Front-to-back order of service indexes; order[0] is the front card. */
  const [order, setOrder] = useState<number[]>(() => services.map((_, index) => index));
  /** The card currently sliding off to the left (null between beats). */
  const [exiting, setExiting] = useState<{ index: number; fromX: number } | null>(null);
  /** The card currently sliding in from the left (previous-step only). */
  const [entering, setEntering] = useState<number | null>(null);
  /** Card snapping, with no animation, into its recycled back-of-deck pose. */
  const [snapIndex, setSnapIndex] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);
  /** Service the screen-reader status line last announced (manual steps only,
      so auto-play beats don't talk over the reader; synced on focus). */
  const [announcedIndex, setAnnouncedIndex] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  /** Deck width (== card width), for sizing the drop-off travel. */
  const [cardWidth, setCardWidth] = useState(640);
  const busy = exiting !== null || entering !== null || snapIndex !== null;
  const frontIndex = order[0] ?? 0;

  const transitionSeconds = reduced ? 0 : STACK_MOTION.transitionSeconds;

  const advance = useCallback(
    (fromX = 0, announce = false) => {
      if (count < 2 || exiting || entering || snapIndex !== null) return;
      if (announce) setAnnouncedIndex(order[1] ?? order[0]);
      setExiting({ index: order[0], fromX });
      setOrder((prev) => rotateOrder(prev, 1));
    },
    [count, entering, exiting, order, snapIndex],
  );

  const goPrev = useCallback(
    (announce = false) => {
      if (count < 2 || exiting || entering || snapIndex !== null) return;
      if (announce) setAnnouncedIndex(order[order.length - 1]);
      setEntering(order[order.length - 1]);
      setOrder((prev) => rotateOrder(prev, -1));
    },
    [count, entering, exiting, order, snapIndex],
  );

  /** Jumps the deck so `index` comes to the front, by the shorter way round. */
  const goTo = useCallback(
    (index: number) => {
      if (count < 2 || busy) return;
      const depth = order.indexOf(index);
      if (depth <= 0) return;
      setAnnouncedIndex(index);
      if (depth === 1) {
        advance();
      } else if (depth === count - 1) {
        goPrev();
      } else if (depth <= count - depth) {
        setExiting({ index: order[0], fromX: 0 });
        setOrder((prev) => rotateOrder(prev, depth));
      } else {
        setEntering(index);
        setOrder((prev) => rotateOrder(prev, depth - count));
      }
    },
    [advance, busy, count, goPrev, order],
  );

  // Auto-play: dwell on the front card, then drop to the next. The timer is
  // re-armed only once the deck is idle, visible and not being read/dragged.
  useEffect(() => {
    if (reduced || count < 2 || busy || hovered || focused || dragging || !inView) return;
    const id = window.setTimeout(advance, STACK_MOTION.dwellMs);
    return () => window.clearTimeout(id);
  }, [advance, busy, count, dragging, focused, hovered, inView, reduced]);

  // No auto-play while the deck is off screen.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Track the deck width so the drop-off travel can be sized in px.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      setCardWidth(entry.contentRect.width || 640);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const onCardComplete = (index: number) => {
    if (exiting?.index === index) {
      // The drop has finished off-screen left; recycle the card to the back
      // of the deck with a zero-length transition (see snapIndex above).
      setExiting(null);
      setSnapIndex(index);
    } else if (entering === index) {
      setEntering(null);
    } else if (snapIndex === index) {
      setSnapIndex(null);
    }
  };

  const onDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setDragging(false);
    const decision = decideSwipe(info.offset.x, info.velocity.x);
    // The drag was elastic (constraints at 0), so the card itself only
    // travelled part of the pointer's distance — continue the drop from
    // where the card actually is.
    if (decision === "next") advance(info.offset.x * 0.85, true);
    else if (decision === "prev") goPrev(true);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      advance(0, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev(true);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(count - 1);
    }
  };

  return (
    <div
      className="services-stack mx-auto w-full max-w-[680px]"
      onFocusCapture={() => {
        setFocused(true);
        setAnnouncedIndex(frontIndex);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <div
        ref={stageRef}
        className="services-stack__stage rounded-[var(--radius-card)] outline-offset-4"
        role="group"
        aria-roledescription="carousel"
        aria-label="Services — auto-sliding card stack. Drag, or use the arrow keys"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
      >
        {/* One shared grid cell: the deck takes the tallest card's height and
            every card stretches to it, whatever its depth. */}
        <div className="grid">
          {services.map((service, index) => {
            const depth = Math.max(order.indexOf(index), 0);
            const pose = stackPose(depth, count);
            const isExiting = exiting?.index === index;
            const isEntering = entering === index;
            const travel = cardWidth * STACK_MOTION.exitTravel;
            const fromX = isExiting ? exiting.fromX : 0;

            let animateTarget: CardAnimate;
            if (isExiting) {
              animateTarget = {
                x: [fromX, fromX - (travel - fromX) * 0.55, -travel],
                y: 0,
                scale: 1,
                rotate: [0, STACK_MOTION.exitRotateDeg / 2, STACK_MOTION.exitRotateDeg],
                opacity: [1, 1, 0],
              };
            } else if (isEntering) {
              animateTarget = {
                x: [-travel, -travel * 0.45, 0],
                y: 0,
                scale: 1,
                rotate: [STACK_MOTION.exitRotateDeg, STACK_MOTION.exitRotateDeg / 2, 0],
                opacity: [0, 1, 1],
              };
            } else {
              animateTarget = pose;
            }

            const isFront = depth === 0 && !isExiting && !isEntering;
            const hidden = depth > 0 && !isEntering;

            return (
              <motion.article
                key={service.id}
                data-service-index={index}
                data-depth={depth}
                aria-hidden={hidden || undefined}
                inert={hidden || undefined}
                initial={false}
                animate={animateTarget}
                transition={
                  snapIndex === index && !isExiting && !isEntering
                    ? { duration: 0 }
                    : { duration: transitionSeconds, ease: STACK_EASE }
                }
                onAnimationComplete={() => onCardComplete(index)}
                drag={isFront && !busy && !reduced && count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.85}
                dragMomentum={false}
                onDragStart={() => setDragging(true)}
                onDragEnd={onDragEnd}
                style={{ zIndex: isExiting || isEntering ? count + 1 : pose.zIndex }}
                className={`card services-stack__card flex h-full flex-col p-7 [grid-area:1/1] md:p-10 ${
                  depth === 0
                    ? "shadow-[0_28px_60px_-24px_rgba(23,33,28,0.35)]"
                    : "shadow-[0_16px_40px_-20px_rgba(23,33,28,0.25)]"
                } ${isFront && !reduced ? "cursor-grab active:cursor-grabbing" : ""}`}
              >
                <p className="eyebrow">0{index + 1}</p>
                <h3 className="mt-4 text-3xl md:text-4xl">{service.name}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted md:text-lg md:leading-relaxed">
                  {service.description}
                </p>
                <ul className="mt-8 flex flex-col gap-3 text-[0.9375rem] text-foreground md:text-base">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-10">
                  <div className="border-t border-border pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Starting price
                    </p>
                    <p className="mt-2 flex flex-wrap items-center gap-2 font-heading text-xl md:text-2xl">
                      {service.price}
                      {service.placeholder ? (
                        <span className="placeholder-pill">Placeholder</span>
                      ) : null}
                    </p>
                    {service.unit ? <p className="text-sm text-muted">{service.unit}</p> : null}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => goPrev(true)}
          disabled={busy || count < 2}
          aria-label="Previous service"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft aria-hidden="true" size={18} />
        </button>

        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="text-sm tabular-nums text-muted">
            {pad(frontIndex + 1)} / {pad(count)}
          </span>
          <div className="flex items-center gap-2">
            {services.map((service, index) => {
              const active = index === frontIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => goTo(index)}
                  disabled={busy || count < 2}
                  aria-label={`Show ${service.name}`}
                  aria-current={active || undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 disabled:cursor-not-allowed ${
                    active ? "w-8 bg-accent" : "w-2.5 bg-border hover:bg-accent/50"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => advance(0, true)}
          disabled={busy || count < 2}
          aria-label="Next service"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowRight aria-hidden="true" size={18} />
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-muted">
        Auto-slides. Drag the card, or focus the stack and press ← → to browse.
      </p>

      {/* Announce manual steps to screen readers (auto-play beats stay
          silent); the cards behind the front one are aria-hidden/inert,
          so this is the readable copy. */}
      <p className="sr-only" role="status">
        Now showing: {services[announcedIndex]?.name} — service {announcedIndex + 1} of {count}.
      </p>
    </div>
  );
}
