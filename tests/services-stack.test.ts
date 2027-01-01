import assert from "node:assert/strict";
import { STACK_MOTION, stackCardPose } from "../lib/servicesStack.ts";

// 1. Before the stack starts, every card is full size and fully opaque.
{
  for (let index = 0; index < 3; index++) {
    const pose = stackCardPose(0, index, 3);
    assert.equal(pose.scale, 1);
    assert.equal(pose.opacity, 1);
  }
}

// 2. At the end, earlier cards recede by one step per card behind them while
//    the last card remains full size for reading.
{
  const first = stackCardPose(1, 0, 3);
  const second = stackCardPose(1, 1, 3);
  const last = stackCardPose(1, 2, 3);

  assert.ok(Math.abs(first.scale - (1 - STACK_MOTION.scaleStep * 2)) < 1e-9);
  assert.ok(Math.abs(first.opacity - (1 - STACK_MOTION.opacityStep * 2)) < 1e-9);
  assert.ok(Math.abs(second.scale - (1 - STACK_MOTION.scaleStep)) < 1e-9);
  assert.ok(Math.abs(second.opacity - (1 - STACK_MOTION.opacityStep)) < 1e-9);
  assert.equal(last.scale, 1);
  assert.equal(last.opacity, 1);
  assert.ok(first.scale < second.scale && second.scale < last.scale);
}

// 3. Progress is clamped at both ends, including for a single-card stack.
{
  assert.deepEqual(stackCardPose(-1, 0, 3), stackCardPose(0, 0, 3));
  assert.deepEqual(stackCardPose(2, 0, 3), stackCardPose(1, 0, 3));
  assert.deepEqual(stackCardPose(0.5, 0, 1), { scale: 1, opacity: 1 });
}

// 4. Invalid indexes are contained rather than producing negative depths or
//    transforms outside the intended range.
{
  assert.deepEqual(stackCardPose(0.5, -10, 3), stackCardPose(0.5, 0, 3));
  assert.deepEqual(stackCardPose(0.5, 99, 3), stackCardPose(0.5, 2, 3));
  assert.deepEqual(stackCardPose(0.5, 0, 0), { scale: 1, opacity: 1 });
  assert.ok(STACK_MOTION.stickyOffsetPx > 0);
}

console.log("services-stack.test.ts — all assertions passed");
