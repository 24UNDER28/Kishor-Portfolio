/**
 * Pure motion maths for the Services stacked-card deck.
 *
 * The reference (https://stackedcard.framer.website/, a Framer "Stacked Card"
 * showcase) is a deck, not a rail: one card sits in front and the rest peek
 * out behind it, each pushed down and shrunk by a fixed step. On every beat
 * the front card *drops* — it slides horizontally off to the left, slightly
 * rotated, fading as it leaves — while the next card scales up into its
 * place and every card behind it moves one step up the cascade. The dropped
 * card is recycled to the very back of the deck, which is what makes the
 * show loop forever.
 *
 * The Framer bundle is compiled, so its millisecond values are not readable
 * from the page; the numbers below reproduce the observable mechanics (dwell,
 * cascade scale/spacing, horizontal drop-off) and are all in one place so the
 * feel can be tuned against the reference by eye. See
 * docs/services-stack-animation.md for the full analysis.
 */

export const STACK_MOTION = {
  /** How long a card rests in front before the deck auto-advances, ms. */
  dwellMs: 3200,
  /** Duration of every shuffle (drop-out, scale-up, settle), s. */
  transitionSeconds: 0.72,
  /** How much each card behind the front one shrinks (per depth step). */
  scaleStep: 0.06,
  /** How far each card behind the front one drops, px per depth step. */
  spacing: 20,
  /** Extra dimming per depth step, so the back of the deck recedes. */
  opacityStep: 0.04,
  /** Rotation (deg) the front card picks up as it slides away to the left. */
  exitRotateDeg: -4,
  /** How far past the card's own width the drop travels before it has faded. */
  exitTravel: 1.18,
  /** Pointer travel, px, that turns a drag into a step instead of a snap-back. */
  swipeThresholdPx: 64,
  /** Flick velocity, px/s, that also turns a drag into a step. */
  swipeVelocity: 500,
} as const;

/** The deck's ease-out curve — the same cubic-bezier the site's Reveal uses. */
export const STACK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface StackPose {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  zIndex: number;
}

/**
 * Pose of the card `depth` steps behind the front (0 = in front).
 * Scale and spacing are linear per step — the cascade is even, exactly like
 * a paper deck: each layer peeks the same amount past the one in front.
 */
export function stackPose(depth: number, count: number): StackPose {
  const d = Math.max(depth, 0);
  return {
    x: 0,
    y: d * STACK_MOTION.spacing,
    scale: Math.max(1 - d * STACK_MOTION.scaleStep, 0.7),
    rotate: 0,
    opacity: Math.max(1 - d * STACK_MOTION.opacityStep, 0.75),
    zIndex: count - d,
  };
}

/** Rotates the deck by `steps` (positive = front card drops to the back). */
export function rotateOrder(order: readonly number[], steps: number): number[] {
  if (order.length === 0) return [];
  const n = order.length;
  const shift = ((steps % n) + n) % n;
  return [...order.slice(shift), ...order.slice(0, shift)];
}

/** Which way a released drag should step the deck, if either. */
export function decideSwipe(offsetX: number, velocityX: number): "next" | "prev" | null {
  if (offsetX <= -STACK_MOTION.swipeThresholdPx || velocityX <= -STACK_MOTION.swipeVelocity) {
    return "next";
  }
  if (offsetX >= STACK_MOTION.swipeThresholdPx || velocityX >= STACK_MOTION.swipeVelocity) {
    return "prev";
  }
  return null;
}
