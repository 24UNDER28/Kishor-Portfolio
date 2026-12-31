/**
 * Pure motion maths for the auto-sliding Selected-work rail.
 *
 * Kept out of the React component so the behaviour is deterministic, unit
 * testable and documented in one place. The reference analysis and the rationale
 * for every number live in docs/work-carousel-animation.md.
 */

export const RAIL_MOTION = {
  /** Auto-slide speed, px/s. One ~428px card slot roughly every 11s. */
  driftSpeed: 38,
  /** Time constant (s) for easing back into the drift after a flick. */
  resumeTau: 0.65,
  /** Time constant (s) for easing to a stop on hover / focus / out of view. */
  pauseTau: 0.22,
  /** Time constant (s) for gliding to an explicit target (focus, arrow keys). */
  glideTau: 0.17,
  /** Largest fling velocity we accept, px/s. */
  maxVelocity: 4200,
  /** Card scale at the far edge of the centre-emphasis falloff. */
  edgeScale: 0.945,
  /** Card opacity at the far edge of the centre-emphasis falloff. */
  edgeOpacity: 0.62,
  /** How far (in card widths) the centre-emphasis falloff reaches. */
  falloff: 1.4,
  /** How long (ms) a release fling overrides the hover pause. */
  flingWindow: 900,
} as const;

export interface RailPhysics {
  /** Horizontal offset of the track, px. */
  offset: number;
  /** px/s. */
  velocity: number;
  /** Offset the rail is gliding towards, or `null` for free running. */
  target: number | null;
  /** True while a pointer drag owns the offset. */
  dragging: boolean;
  /** False while the rail is below/above the fold. */
  visible: boolean;
  /** True while a mouse hovers the rail. */
  hovering: boolean;
  /** True while a card inside the rail has focus. */
  focused: boolean;
  /** Timestamp (ms) until which a release fling ignores the hover pause. */
  pauseUntil: number;
  /** Width of ONE copy of the list, px — the wrap period. */
  setWidth: number;
}

/** Wraps a free-running offset into `[0, setWidth)`. */
export function wrapOffset(offset: number, setWidth: number) {
  if (setWidth <= 0) return 0;
  return ((offset % setWidth) + setWidth) % setWidth;
}

/**
 * The equivalent of `target` that is closest to `offset`. Because the list is
 * repeated, target + k·setWidth is the same pixel position; picking the nearest
 * one means a glide never travels further than half a copy.
 */
export function nearestLoopTarget(target: number, offset: number, setWidth: number) {
  if (setWidth <= 0) return target;
  let best = target;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (let k = -2; k <= 2; k += 1) {
    const candidate = target + k * setWidth;
    const distance = Math.abs(candidate - offset);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = candidate;
    }
  }
  return best;
}

/**
 * Advances the rail by `dt` seconds. Mutates and returns `state` (the render
 * loop must not allocate per frame).
 */
export function advanceRail(
  state: RailPhysics,
  dt: number,
  now: number,
  speed: number = RAIL_MOTION.driftSpeed,
): RailPhysics {
  if (state.setWidth <= 0) return state;

  if (state.target !== null) {
    // Explicit glide: ease towards the target, then hand control back to drift.
    const next = state.offset + (state.target - state.offset) * (1 - Math.exp(-dt / RAIL_MOTION.glideTau));
    state.velocity = dt > 0 ? (next - state.offset) / dt : 0;
    state.offset = next;
    if (Math.abs(state.target - state.offset) < 0.5) {
      state.offset = state.target;
      state.target = null;
      state.velocity = 0;
    }
    return state;
  }

  if (!state.dragging) {
    const flinging = now < state.pauseUntil;
    const atRest = state.visible && (flinging || (!state.hovering && !state.focused));
    const desired = atRest ? speed : 0;
    const tau = atRest ? RAIL_MOTION.resumeTau : RAIL_MOTION.pauseTau;
    state.velocity += (desired - state.velocity) * (1 - Math.exp(-dt / tau));
    state.offset = wrapOffset(state.offset + state.velocity * dt, state.setWidth);
  }

  return state;
}

/** Centre-emphasis for a card whose centre is `distance` px from the rail centre. */
export function cardEmphasis(distance: number, cardWidth: number) {
  const reach = cardWidth * RAIL_MOTION.falloff || 1;
  const t = Math.min(Math.abs(distance) / reach, 1);
  return {
    scale: 1 - (1 - RAIL_MOTION.edgeScale) * t,
    opacity: 1 - (1 - RAIL_MOTION.edgeOpacity) * t,
  };
}

/** Velocity of a fling, from pointer samples taken over the last 120ms. */
export function flingVelocity(samples: { t: number; x: number }[], now: number) {
  const recent = samples.filter((sample) => now - sample.t < 120);
  if (recent.length < 2) return 0;
  const first = recent[0];
  const last = recent[recent.length - 1];
  const elapsed = (last.t - first.t) / 1000;
  if (elapsed <= 0.008) return 0;
  const velocity = -(last.x - first.x) / elapsed;
  return Math.min(Math.max(velocity, -RAIL_MOTION.maxVelocity), RAIL_MOTION.maxVelocity);
}
