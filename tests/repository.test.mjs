import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const page = await readFile(
  new URL("../app/page.tsx", import.meta.url),
  "utf8",
);
const api = await readFile(
  new URL("../app/api/realm/route.ts", import.meta.url),
  "utf8",
);
test("ships the interactive learning realm", () => {
  for (const x of [
    "Realm Map",
    "The First Request",
    "Break the system",
    "Test your knowledge",
    "Blueprint",
  ])
    assert.match(page, new RegExp(x));
});
test("models all core architecture landmarks", () => {
  for (const x of [
    "CDN",
    "API Gateway",
    "Load Balancer",
    "Redis Cache",
    "Message Queue",
    "Primary Database",
  ])
    assert.match(page, new RegExp(x));
});
test("mock realm telemetry is deterministic", () => {
  assert.match(api, /requestsPerSecond: 4240/);
  assert.match(api, /Response\.json/);
});
