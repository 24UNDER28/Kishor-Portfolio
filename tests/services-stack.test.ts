import assert from "node:assert/strict";
import {
  STACK_MOTION,
  decideSwipe,
  rotateOrder,
  stackPose,
} from "../lib/servicesStack.ts";

// 1. Front pose is the identity; the cascade steps down evenly behind it.
{
  const front = stackPose(0, 3);
  assert.equal(front.x, 0);
  assert.equal(front.y, 0);
  assert.equal(front.scale, 1);
  assert.equal(front.opacity, 1);

  const one = stackPose(1, 3);
  const two = stackPose(2, 3);
  assert.equal(one.y, STACK_MOTION.spacing);
  assert.equal(two.y, STACK_MOTION.spacing * 2);
  assert.ok(Math.abs(one.scale - (1 - STACK_MOTION.scaleStep)) < 1e-9);
  assert.ok(Math.abs(two.scale - (1 - STACK_MOTION.scaleStep * 2)) < 1e-9);
  assert.ok(front.zIndex > one.zIndex && one.zIndex > two.zIndex, "front card on top");
  assert.ok(one.opacity < 1 && two.opacity < one.opacity, "back of deck recedes");
}

// 2. Rotating the deck is a pure permutation — the dropped card recycles to
//    the back and nothing is lost or duplicated, however often it loops.
{
  let order = [0, 1, 2];
  for (let i = 0; i < 9; i++) {
    order = rotateOrder(order, 1);
    assert.deepEqual([...order].sort(), [0, 1, 2]);
  }
  assert.deepEqual(order, [0, 1, 2], "three drops = full loop back to start");
  assert.deepEqual(rotateOrder([0, 1, 2], -1), [2, 0, 1], "backwards step");
  assert.deepEqual(rotateOrder([0, 1, 2], 4), [1, 2, 0], "steps wrap");
  assert.deepEqual(rotateOrder([], 1), []);
}

// 3. Swipe decision: distance or a fast flick steps the deck; a short
//    tug snaps back (null).
{
  assert.equal(decideSwipe(-STACK_MOTION.swipeThresholdPx, 0), "next");
  assert.equal(decideSwipe(0, -STACK_MOTION.swipeVelocity), "next");
  assert.equal(decideSwipe(STACK_MOTION.swipeThresholdPx, 0), "prev");
  assert.equal(decideSwipe(0, STACK_MOTION.swipeVelocity), "prev");
  assert.equal(decideSwipe(-20, -120), null);
  assert.equal(decideSwipe(0, 0), null);
}

// 4. Timing constants stay sane (a shuffle speed, never an instant swap,
//    when motion is allowed).
{
  assert.ok(STACK_MOTION.dwellMs >= 2000, "dwell long enough to read the front card");
  assert.ok(STACK_MOTION.transitionSeconds > 0.4 && STACK_MOTION.transitionSeconds < 1.5);
  assert.ok(STACK_MOTION.scaleStep > 0 && STACK_MOTION.scaleStep <= 0.2);
}

console.log("services-stack.test.ts — all assertions passed");
