import test from "node:test";
import assert from "node:assert/strict";
import { readStoredArray, writeStoredArray, daysUntil, getLocalDateString } from "../src/utils/campusStorage.js";

function memoryStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
  };
}

test("readStoredArray safely handles missing, malformed, and non-array data", () => {
  assert.deepEqual(readStoredArray(memoryStorage(), "items"), []);
  assert.deepEqual(readStoredArray(memoryStorage({ items: "{" }), "items"), []);
  assert.deepEqual(readStoredArray(memoryStorage({ items: "{}" }), "items"), []);
});

test("writeStoredArray persists JSON arrays and rejects non-arrays", () => {
  const storage = memoryStorage();
  writeStoredArray(storage, "items", [{ title: "Revision" }]);
  assert.deepEqual(readStoredArray(storage, "items"), [{ title: "Revision" }]);
  assert.throws(() => writeStoredArray(storage, "items", {}), TypeError);
});

test("daysUntil returns signed calendar-day differences and rejects invalid dates", () => {
  assert.equal(daysUntil("2026-12-10", "2026-12-05"), 5);
  assert.equal(daysUntil("2026-12-04", "2026-12-05"), -1);
  assert.equal(daysUntil("invalid", "2026-12-05"), null);
});

test("getLocalDateString returns a YYYY-MM-DD local date", () => {
  assert.match(getLocalDateString(new Date("2026-12-05T12:00:00")), /^\d{4}-\d{2}-\d{2}$/);
});
