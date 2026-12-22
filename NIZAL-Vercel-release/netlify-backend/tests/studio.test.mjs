import test from "node:test";
import assert from "node:assert/strict";

const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
};
globalThis.document = { documentElement: { classList: { toggle() {} } } };
const { settings, recordSession } = await import("../public/studio.js");

test("defaults are usable without saved preferences", () => {
  assert.equal(settings.quality, "high");
  assert.equal(settings.volume, 75);
  assert.equal(settings.shake, true);
});

test("sessions accumulate observed totals and experience", () => {
  recordSession(3, 2, 125);
  recordSession(1, 1, 60);
  const p = JSON.parse(storage.get("nizal.studio.profile"));
  assert.deepEqual(p, { sessions: 2, kills: 4, deaths: 3, seconds: 185, xp: 130 });
  assert.equal(JSON.parse(storage.get("nizal.studio.history")).length, 2);
});

test("history stays bounded and invalid totals are clamped", () => {
  for (let i = 0; i < 25; i++) recordSession(-1, NaN, -2);
  const p = JSON.parse(storage.get("nizal.studio.profile"));
  assert.equal(p.kills, 4);
  assert.equal(p.deaths, 3);
  assert.equal(JSON.parse(storage.get("nizal.studio.history")).length, 20);
});
