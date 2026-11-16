// Eloquent JavaScript — Chapter 2: Program Structure
// Book: https://eloquentjavascript.net/02_program_structure.html
// Run:  node chapter-02-program_structure/exercises.js
// Test: node --test chapter-02-program_structure/

// ---------------------------------------------------------------------------
// Exercise 2.1: Looping a triangle
// ---------------------------------------------------------------------------
export const loopTriangle = (height) => {
  const rows = [];
  let row = "";

  for (let rowNumber = 1; rowNumber <= height; rowNumber++) {
    row += "#"; // each row is the previous row plus one more hash
    rows.push(row);
  }

  return rows.join("\n");
};

// ---------------------------------------------------------------------------
// Exercise 2.2: FizzBuzz
// ---------------------------------------------------------------------------
const isDivisibleBy = (number, divisor) => number % divisor === 0;

// What FizzBuzz says for one number: a word, or the number itself.
const fizzBuzzFor = (number) => {
  if (isDivisibleBy(number, 15)) return "FizzBuzz"; // check 15 first: it's also divisible by 3 and 5
  if (isDivisibleBy(number, 5)) return "Buzz";
  if (isDivisibleBy(number, 3)) return "Fizz";
  return number;
};

export const fizzBuzz = (last) => {
  for (let number = 1; number <= last; number++) {
    console.log(fizzBuzzFor(number));
  }
};

// ---------------------------------------------------------------------------
// Exercise 2.3: Chessboard
// ---------------------------------------------------------------------------
const squareAt = (column, row) => ((column + row) % 2 === 0 ? " " : "#");

export const chessboard = (size) => {
  const lines = [];

  for (let row = 0; row < size; row++) {
    let line = "";
    for (let column = 0; column < size; column++) {
      line += squareAt(column, row);
    }
    lines.push(line);
  }

  return lines.join("\n");
};

// ---------------------------------------------------------------------------
// Extra 2.4: Parse a number
// ---------------------------------------------------------------------------
// Turn text into a number with Number(). If the text isn't a number, return
// null instead of NaN. (Hint: NaN is never equal to anything, even itself.)
//   parseNumber("42")     -> 42
//   parseNumber("parrot") -> null
//   parseNumber("")       -> 0   (Number("") is 0 — that's the language, not a bug)
export const parseNumber = (text) => {
  const result = Number(text);

  if (Number.isNaN(result)) {
    return null; // not `result === NaN`: that is always false
  }

  return result;
};

// ---------------------------------------------------------------------------
// Extra 2.5: Weather advice (switch)
// ---------------------------------------------------------------------------
// Return an array of things to bring. Use a switch.
//   "rainy"  -> ["umbrella"]
//   "cloudy" -> ["jacket"]
//   "sunny"  -> ["sunglasses"]
//   anything else -> ["stay in"]
export const weatherAdvice = (weather) => {
  const items = [];

  switch (weather) {
    case "rainy":
      items.push("umbrella");
      break;
    case "cloudy":
      items.push("jacket");
      break;
    case "sunny":
      items.push("sunglasses");
      break;
    default:
      items.push("stay in");
  }

  return items;
};

// ---------------------------------------------------------------------------
// Extra 2.6: First divisible (for + break)
// ---------------------------------------------------------------------------
// Return the first number >= start that is divisible by divisor.
// Write it with a for loop that has NO test in its header and leaves with break.
//   firstDivisible(20, 7) -> 21
//   firstDivisible(21, 7) -> 21
export const firstDivisible = (start, divisor) => {
  if (divisor === 0) {
    throw new RangeError("divisor must not be 0"); // would loop forever
  }

  let found;
  for (let current = start; ; current++) {
    if (current % divisor === 0) {
      return found
    }
  }
};

