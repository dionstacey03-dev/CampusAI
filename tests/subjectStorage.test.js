import test from "node:test";
import assert from "node:assert/strict";
import { readSubjectsFromStorage } from "../src/utils/subjectStorage.js";

const defaults = [{ id: 1, name: "Default", code: "DEF", progress: 10, resources: 2 }];
function storage(value) {
  return { getItem: () => value };
}

test("uses defaults when storage is empty or malformed", () => {
  assert.equal(readSubjectsFromStorage(storage(null), defaults), defaults);
  assert.equal(readSubjectsFromStorage(storage("{broken"), defaults), defaults);
  assert.equal(readSubjectsFromStorage(storage('{"not":"an array"}'), defaults), defaults);
});

test("normalizes saved subjects and clamps invalid metrics", () => {
  const saved = JSON.stringify([
    { id: 4, name: "  Mathematics ", code: "math", progress: 150, resources: -2 },
    { name: "Programming", code: "pf", progress: "unknown", resources: 2.8 },
    { name: "", code: "bad" },
    null,
  ]);
  assert.deepEqual(readSubjectsFromStorage(storage(saved), defaults), [
    { id: 4, icon: "📚", name: "Mathematics", code: "MATH", description: "", progress: 100, resources: 0 },
    { id: 1, icon: "📚", name: "Programming", code: "PF", description: "", progress: 0, resources: 2 },
  ]);
});
