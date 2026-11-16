import { test, mock } from "node:test";
import assert from "node:assert/strict";
import * as ex from "./exercises.js";

test("2.1 Looping a triangle", () => {
  assert.equal(ex.loopTriangle(3), "#\n##\n###");
  assert.equal(ex.loopTriangle(7).split("\n").length, 7);
  assert.equal(ex.loopTriangle(7).split("\n").at(-1), "#######");
});
test("2.1 loopTriangle: edge cases and shape", () => {
  assert.equal(ex.loopTriangle(0), "");
  assert.equal(ex.loopTriangle(1), "#");
  assert.equal(ex.loopTriangle(2), "#\n##");
  assert.ok(!ex.loopTriangle(5).endsWith("\n"), "no trailing newline");
  assert.ok(!ex.loopTriangle(5).includes(" "), "no stray spaces");
});

// fizzBuzz prints rather than returns, so capture console.log output.
const captureLogs = (fn) => {
  const spy = mock.method(console, "log", () => {});
  try {
    fn();
    return spy.mock.calls.map((c) => c.arguments[0]);
  } finally {
    spy.mock.restore();
  }
};

test("2.2 FizzBuzz: prints one line per number, 1 to n", () => {
  assert.equal(captureLogs(() => ex.fizzBuzz(100)).length, 100);
});

test("2.2 FizzBuzz: plain numbers", () => {
  const out = captureLogs(() => ex.fizzBuzz(15));
  assert.deepEqual([out[0], out[1], out[3], out[6]], [1, 2, 4, 7]);
});

test("2.2 FizzBuzz: multiples of 3 -> Fizz", () => {
  const out = captureLogs(() => ex.fizzBuzz(15));
  assert.deepEqual([out[2], out[5], out[8], out[11]], ["Fizz", "Fizz", "Fizz", "Fizz"]);
});

test("2.2 FizzBuzz: multiples of 5 (not 3) -> Buzz", () => {
  const out = captureLogs(() => ex.fizzBuzz(15));
  assert.deepEqual([out[4], out[9]], ["Buzz", "Buzz"]);
});

test("2.2 FizzBuzz: multiples of 15 -> FizzBuzz", () => {
  const out = captureLogs(() => ex.fizzBuzz(30));
  assert.deepEqual([out[14], out[29]], ["FizzBuzz", "FizzBuzz"]);
});
const lines = (n) => ex.chessboard(n).split("\n");

test("2.3 Chessboard: returns a string of n lines, each n characters wide", () => {
  assert.equal(typeof ex.chessboard(8), "string");
  for (const n of [1, 2, 5, 8]) {
    const rows = lines(n);
    assert.equal(rows.length, n, `n=${n}: row count`);
    for (const r of rows) assert.equal(r.length, n, `n=${n}: row width`);
  }
});

test("2.3 Chessboard: only '#' and ' ' characters, no trailing newline", () => {
  const board = ex.chessboard(8);
  assert.match(board, /^[# \n]+$/);
  assert.ok(!board.endsWith("\n"));
});

test("2.3 Chessboard: checkerboard pattern (neighbours differ)", () => {
  const rows = lines(8);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if (x + 1 < 8) assert.notEqual(rows[y][x], rows[y][x + 1], `row ${y} col ${x}`);
      if (y + 1 < 8) assert.notEqual(rows[y][x], rows[y + 1][x], `row ${y} col ${x} vs below`);
    }
  }
});

test("2.3 Chessboard: matches the book's 8x8 board", () => {
  const book = [" # # # #", "# # # # ", " # # # #", "# # # # ", " # # # #", "# # # # ", " # # # #", "# # # # "].join("\n");
  assert.equal(ex.chessboard(8), book);
});

test("2.3 Chessboard: works for odd sizes", () => {
  assert.equal(ex.chessboard(3), " # \n# #\n # ");
});

test("Extra 2.4 parseNumber: numbers, junk, and NaN", () => {
  assert.equal(ex.parseNumber("42"), 42);
  assert.equal(ex.parseNumber("3.5"), 3.5);
  assert.equal(ex.parseNumber("parrot"), null);
  assert.equal(ex.parseNumber("12abc"), null);
});

test("Extra 2.5 weatherAdvice: no fall-through", () => {
  assert.deepEqual(ex.weatherAdvice("rainy"), ["umbrella"]);
  assert.deepEqual(ex.weatherAdvice("cloudy"), ["jacket"]);
  assert.deepEqual(ex.weatherAdvice("sunny"), ["sunglasses"]);
  assert.deepEqual(ex.weatherAdvice("snow"), ["stay in"]);
});

test("Extra 2.6 firstDivisible: finds the first match", () => {
  assert.equal(ex.firstDivisible(20, 7), 21);
  assert.equal(ex.firstDivisible(21, 7), 21);
  assert.equal(ex.firstDivisible(1, 5), 5);
  assert.equal(ex.firstDivisible(100, 1), 100);
});

test("Extra 2.6 firstDivisible: zero, negatives, and a zero divisor", () => {
  assert.equal(ex.firstDivisible(0, 3), 0);
  assert.equal(ex.firstDivisible(-10, 3), -9);
  assert.equal(ex.firstDivisible(-3, 3), -3);
  assert.throws(() => ex.firstDivisible(7, 0), RangeError);
});

test("Extra 2.7 askUntilValid: asks at least once, until valid", () => {
  const answers = ["", "", "Ayda"];
  let calls = 0;
  const ask = () => answers[calls++];
  assert.equal(ex.askUntilValid(ask, (a) => a !== ""), "Ayda");
  assert.equal(calls, 3);

  let calls2 = 0;
  assert.equal(ex.askUntilValid(() => (calls2++, "ok"), () => true), "ok");
  assert.equal(calls2, 1, "must ask exactly once when the first answer is valid");
});
