/**
 * Scroll-linked pose maths for the Services sticky card stack.
 *
 * Sticky positioning is handled by CSS. This module only calculates the
 * subtle scale and fade applied to cards as later cards cover them, keeping
 * the motion deterministic and easy to test.
 */

export const STACK_MOTION = {
  /** Vertical peek left between successive sticky cards. */
  stickyOffsetPx: 16,
  /** Scale removed for each card behind the front card at the end of the stack. */
  scaleStep: 0.035,
  /** Opacity removed for each card behind the front card at the end of the stack. */
  opacityStep: 0.04,
} as const;

export interface StackCardPose {
  scale: number;
  opacity: number;
}

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

/**
 * Return the pose for a card at a given stack scroll progress (0–1).
 *
 * A card starts at full size. As subsequent cards arrive, it recedes by one
 * scale/opacity step per card behind the front. The last card stays at full
 * size because it is the card currently being read. Values are clamped so
 * scrolling before or after the stack cannot produce invalid transforms.
 */
export function stackCardPose(progress: number, index: number, count: number): StackCardPose {
  const total = Math.max(1, Math.floor(count));
  const cardIndex = Math.min(Math.max(0, Math.floor(index)), total - 1);
  const depth = total - cardIndex - 1;
  const start = cardIndex / total;
  const localProgress = start === 1 ? 0 : clamp01((progress - start) / (1 - start));
  const recession = localProgress * depth;

  return {
    scale: 1 - recession * STACK_MOTION.scaleStep,
    opacity: 1 - recession * STACK_MOTION.opacityStep,
  };
}
