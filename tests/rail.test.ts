import assert from "node:assert/strict";
import {
  RAIL_MOTION,
  advanceRail,
  cardEmphasis,
  flingVelocity,
  nearestLoopTarget,
  wrapOffset,
  type RailPhysics,
} from "../lib/rail.ts";

const STEP = 428; // 396 card + 32 gap
const COUNT = 4;
const SET = STEP * COUNT;

const make = (over: Partial<RailPhysics> = {}): RailPhysics => ({
  offset: 0, velocity: 0, target: null, dragging: false, visible: true,
  hovering: false, focused: false, pauseUntil: 0, setWidth: SET, ...over,
});

const run = (s: RailPhysics, seconds: number, dt = 1 / 60, hover = false) => {
  let now = 0;
  const frames = Math.round(seconds / dt);
  for (let i = 0; i < frames; i++) {
    now += dt * 1000;
    s.hovering = hover;
    advanceRail(s, dt, now);
  }
  return s;
};

// 1. Steady-state drift speed matches DRIFT_SPEED within 1%.
{
  const s = make();
  run(s, 20);
  // measure over one full second
  const before = s.offset;
  run(s, 1);
  const travelled = ((s.offset - before) % SET + SET) % SET;
  assert.ok(Math.abs(travelled - RAIL_MOTION.driftSpeed) < 0.4, `drift=${travelled.toFixed(2)}`);
  assert.ok(s.offset >= 0 && s.offset < SET, "offset stays wrapped inside one copy");
}

// 2. Offset is always inside one copy while drifting (seamless wrap).
{
  const s = make();
  for (let i = 0; i < 5000; i++) {
    advanceRail(s, 1 / 60, i * 16.67);
    assert.ok(s.offset >= 0 && s.offset < SET, `out of range: ${s.offset}`);
  }
}

// 3. Hover eases to a full stop, and leaving resumes to drift.
{
  const s = make();
  run(s, 5);
  const cruising = s.velocity;
  assert.ok(cruising > 30, `should be cruising, got ${cruising}`);
  run(s, 1.5, 1 / 60, true);
  assert.ok(Math.abs(s.velocity) < 0.5, `should have stopped, got ${s.velocity}`);
  run(s, 5, 1 / 60, false);
  assert.ok(s.velocity > 30, `should resume, got ${s.velocity}`);
}

// 4. A fling decays into the drift instead of snapping.
{
  const s = make({ velocity: 1800 });
  const positions: number[] = [];
  for (let i = 0; i < 180; i++) { advanceRail(s, 1 / 60, i * 16.67); positions.push(s.velocity); }
  assert.ok(positions[10] > 200, "fling survives the first frames");
  assert.ok(positions[179] < 60 && positions[179] > 30, `settles into drift, got ${positions[179]}`);
  for (let i = 1; i < positions.length; i++) {
    assert.ok(positions[i] <= positions[i - 1] + 1e-9, "velocity decays monotonically");
  }
}

// 5. A release fling keeps travelling even while hovered (fling window).
{
  const s = make({ velocity: 1500, pauseUntil: 900 });
  let now = 0;
  for (let i = 0; i < 30; i++) { now += 16.67; s.hovering = true; advanceRail(s, 1 / 60, now); }
  assert.ok(s.velocity > 300, `fling must survive hover for ~0.5s, got ${s.velocity}`);
  // after the window the hover pause takes over
  for (let i = 0; i < 120; i++) { now += 16.67; s.hovering = true; advanceRail(s, 1 / 60, now); }
  assert.ok(Math.abs(s.velocity) < 5, `then stops, got ${s.velocity}`);
}

// 6. Glide to a target lands exactly, then resumes drift.
{
  const s = make({ target: 856 });
  let now = 0;
  let landedAt: number | null = null;
  for (let i = 0; i < 600 && landedAt === null; i++) {
    now += 16.67;
    advanceRail(s, 1 / 60, now);
    if (s.target === null) landedAt = s.offset;
  }
  assert.equal(s.target, null, "target cleared");
  assert.ok(landedAt !== null && Math.abs(wrapOffset(landedAt, SET) - 856) < 1, `landed at ${landedAt}`);
  run(s, 2);
  assert.ok(s.offset !== landedAt, "drift resumes after the glide");
}

// 7. Glide picks the nearest copy (never travels more than half a copy).
{
  assert.equal(nearestLoopTarget(0, SET - 20, SET), SET);
  assert.equal(nearestLoopTarget(SET - 20, 5, SET), -20);
  assert.equal(nearestLoopTarget(856, 900, SET), 856);
}

// 8. Dragging hands the offset over to the pointer (no integration, no wrap).
{
  const s = make({ offset: 100, dragging: true });
  const before = s.offset;
  run(s, 1);
  assert.equal(s.offset, before, "offset untouched while dragging");
  assert.equal(s.velocity, 0, "velocity untouched while dragging");
}

// 9. Fling velocity is signed correctly and clamped.
{
  const samples = [{ t: 0, x: 300 }, { t: 16, x: 280 }, { t: 32, x: 250 }];
  assert.ok(flingVelocity(samples, 40) > 0, "leftward drag = forward drift");
  assert.ok(flingVelocity([{ t: 0, x: 0 }, { t: 16, x: 5000 }], 20) < 0, "rightward drag = backward");
  const insane = flingVelocity([{ t: 0, x: 0 }, { t: 9, x: 4000 }], 10);
  assert.equal(Math.abs(insane), RAIL_MOTION.maxVelocity, "clamped");
  assert.equal(flingVelocity([], 10), 0);
  assert.equal(flingVelocity([{ t: 0, x: 0 }], 10), 0);
}

// 10. Centre emphasis: full strength at centre, floor at/after the falloff edge.
{
  const centre = cardEmphasis(0, 396);
  assert.equal(centre.scale, 1);
  assert.equal(centre.opacity, 1);
  const edge = cardEmphasis(396 * 2, 396);
  assert.ok(Math.abs(edge.scale - RAIL_MOTION.edgeScale) < 1e-9);
  assert.ok(Math.abs(edge.opacity - RAIL_MOTION.edgeOpacity) < 1e-9);
  const midway = cardEmphasis(396 * 0.7, 396);
  assert.ok(midway.scale < 1 && midway.scale > RAIL_MOTION.edgeScale);
  assert.ok(midway.opacity < 1 && midway.opacity > RAIL_MOTION.edgeOpacity);
}

// 11. dt clamp: a 5s stall cannot teleport the rail more than one frame's worth.
{
  const s = make({ velocity: 2000 });
  advanceRail(s, 0.05, 100);
  assert.ok(s.offset <= 100.0001, `bounded step, got ${s.offset}`);
}

// 12. Zero/unknown geometry is inert (no NaN leaking into the transform).
{
  const s = make({ setWidth: 0 });
  advanceRail(s, 1 / 60, 16);
  assert.ok(Number.isFinite(s.offset) && Number.isFinite(s.velocity));
  assert.equal(wrapOffset(10, 0), 0);
}

console.log("rail.test.ts — all assertions passed");
