import test from "node:test";
import assert from "node:assert/strict";
import { formatDuration } from "../src/lib/format";
import { totalityDestinations } from "../src/lib/eclipse/destinations";

test("formatDuration rounds seconds correctly", () => {
  assert.equal(formatDuration(339.53199999999998), "5 min 40s");
  assert.equal(formatDuration(168.18299999999999), "2 min 48s");
  assert.equal(formatDuration(264.321000000000026), "4 min 24s");
});

test("formatDuration handles whole minutes", () => {
  assert.equal(formatDuration(180), "3 min");
  assert.equal(formatDuration(3600), "60 min");
});

test("formatDuration handles seconds only", () => {
  assert.equal(formatDuration(30), "30s");
  assert.equal(formatDuration(59.9), "1 min");
});

test("formatDuration returns null for null input", () => {
  assert.equal(formatDuration(null), null);
});

test("longest totality destination is Sfax (computed maximum)", () => {
  const longest = totalityDestinations()[0];
  assert.equal(longest.destination.slug, "sfax");
  const totalSec = Math.round(longest.centralDurationSeconds ?? 0);
  assert.equal(totalSec, 340);
});
