import test from "node:test";
import assert from "node:assert/strict";
import { endpointModule } from "../scripts/endpoint.mjs";
test("requires an endpoint", () => assert.throws(() => endpointModule("")));
test("generates the configured WebSocket module", () => {
  assert.match(endpointModule("wss://example.netlify.app/ws"), /wss:\/\/example\.netlify\.app\/ws/);
});
test("accepts local development endpoints", () => assert.match(endpointModule("ws://localhost:8894/ws"), /localhost:8894/));
test("rejects unsupported endpoint schemes", () => assert.throws(() => endpointModule("https://example.com/ws")));
