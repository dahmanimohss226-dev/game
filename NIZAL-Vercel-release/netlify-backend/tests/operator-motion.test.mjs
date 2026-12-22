import test from "node:test";
import assert from "node:assert/strict";
import { advanceOperatorMotion } from "../public/operator-motion.js";

test("steps advance with distance and settle after stopping", () => {
  const start = advanceOperatorMotion(null, 0, 0, 0);
  const walking = advanceOperatorMotion(start, 10, 0, 16);
  assert.ok(Math.abs(walking.phase - .9) < 1e-9);
  assert.equal(walking.moving, true);
  const stopped = advanceOperatorMotion(walking, 10, 0, 150);
  assert.equal(stopped.moving, false);
});

test("large jumps do not animate a walk across the map", () => {
  const start = advanceOperatorMotion(null, 0, 0, 0);
  const jump = advanceOperatorMotion(start, 900, 0, 20);
  assert.equal(jump.phase, 0);
  assert.equal(jump.moving, false);
});
