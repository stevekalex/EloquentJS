// Predict-then-run probes for Chapter 2. Write your guess in notes.md FIRST,
// then run: node --test chapter-02-program_structure/probes.js
import { test } from "node:test";
import assert from "node:assert/strict";

test("bindings grasp values, they don't contain them (shared reference)", () => {
  const a = { n: 1 };
  const b = a;
  b.n = 2;
  assert.equal(a.n, 2); // two tentacles, one value
});

test("const fixes the binding, not the value", () => {
  const xs = [1];
  xs.push(2);
  assert.deepEqual(xs, [1, 2]);
  assert.throws(() => { eval("const c = 1; c = 2;"); }, TypeError);
});

test("uninitialised binding is undefined", () => {
  let x;
  assert.equal(x, undefined);
});

test("expression statements with no side effect do nothing", () => {
  assert.doesNotThrow(() => eval("1; !false;"));
});

test("while tests before the body; do-while after", () => {
  let whileRuns = 0, doRuns = 0;
  while (false) whileRuns++;
  do { doRuns++; } while (false);
  assert.deepEqual([whileRuns, doRuns], [0, 1]);
});

test("switch falls through without break", () => {
  const seen = [];
  switch ("sunny") {
    case "sunny": seen.push("sunny");
    case "cloudy": seen.push("cloudy"); break;
    case "rainy": seen.push("rainy");
  }
  assert.deepEqual(seen, ["sunny", "cloudy"]);
});

test("for with empty test needs break", () => {
  let found;
  for (let n = 20; ; n++) { if (n % 7 === 0) { found = n; break; } }
  assert.equal(found, 21);
});

test("Number() of junk is NaN; test with Number.isNaN, not ===", () => {
  assert.ok(Number.isNaN(Number("parrot")));
  assert.equal(NaN === NaN, false); // === says NaN is not itself (assert.equal uses Object.is)
});

test("a call that returns a value is an expression", () => {
  assert.equal(Math.min(2, 4) + 100, 102);
});
