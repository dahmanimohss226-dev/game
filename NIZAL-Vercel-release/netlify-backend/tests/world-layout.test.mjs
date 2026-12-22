import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MAPS } from "../public/customize.js";
import { WORLD_WIDTH, WORLD_HEIGHT, scaleMapLayout } from "../public/world-layout.js";

test("all nine maps share the same scaled client and server layout", () => {
  const server = readFileSync(new URL("../netlify/server/index.mjs", import.meta.url), "utf8");
  const raw = JSON.parse(server.match(/^const MAPS = (.+);$/m)[1]);
  assert.equal(WORLD_WIDTH, 4800);
  assert.equal(WORLD_HEIGHT, 3200);
  assert.equal(MAPS.length, 9);
  assert.equal(new Set(MAPS.map(m => m.id)).size, 9);
  for (const map of MAPS) {
    const expected = scaleMapLayout({ ...raw[map.id], id: map.id });
    assert.deepEqual(map.walls, expected.walls, map.id);
    assert.deepEqual(map.pickups, expected.pickups, map.id);
    for (const [x, y, w, h] of map.walls) {
      assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= WORLD_WIDTH && y + h <= WORLD_HEIGHT, map.id);
    }
    for (const [x, y] of map.pickups) {
      assert.ok(x >= 0 && y >= 0 && x < WORLD_WIDTH && y < WORLD_HEIGHT, map.id);
    }
  }
});
