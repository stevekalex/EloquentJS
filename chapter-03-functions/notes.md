# Chapter 3: Functions
Defining a function → scope → functions as values → arrow functions → the call stack → closures → recursion

## The big ideas
**A function is a value, and a definition is just a binding holding that value.**
* `const square = function (x) { return x * x; };` makes a function value and gives it the name `square`.
* The arrow form does the same: `const square = (x) => x * x;`. With one expression after `=>`, there's no `return` and no braces.
* Since it's a normal binding, `const` means I can't reassign `square`. It's the same "tentacle" idea as in chapter 2.

**Return value vs side effect, again.**
* A function can *return* a value (`Math.max`), have a *side effect* (`console.log`), or both.
* If there's no `return`, or a bare `return;`, the call evaluates to `undefined`.
* Pure functions (return only, no side effects) are easier to test, reuse and reason about. That's why the exercises use `return` and tests check the result.

**Scope: who can see which binding.**
* Bindings made *outside* every function and block are global, so everything can see them.
* Bindings made inside a function are local. They're created fresh on every call and disappear afterwards.
* `let` and `const` are scoped to the **block** (`{ … }`) they're in. `var` is scoped to the whole **function**, which is why it's the surprising one.
* Scope is *lexical*: a function can see the bindings around where it was **written**, not where it was called from.
* A local binding with the same name as an outer one *shadows* it. The outer one is untouched.

**The call stack.**
* Each call pushes a frame (its arguments and local bindings), and when it returns the frame is popped off and execution goes back to where it was called.

**Closures: a function remembers where it was born.**
* A function keeps access to the bindings that were around when it was created, even after the call that made them has finished.
* `const makeAdder = (n) => (x) => x + n;` then `makeAdder(5)(2)` is `7`. The inner function still holds `n`.
* Each call to `makeAdder` makes a *new* `n`, so `makeAdder(1)` and `makeAdder(10)` don't interfere.


## Small things worth knowing

- **Arguments are optional by default.** Missing ones become `undefined`, extra ones are ignored. Defaults: `(base, power = 2) => …`.
- **Declarations are hoisted.** `function foo() {}` can be called above where it's written, but `const foo = …` cannot (using it early is an error).
- **Parameters vs arguments.** Parameters are the names in the definition, and arguments are the values passed in.
- **Each call gets its own bindings**, so recursion and repeated calls don't trample each other.
- **Name functions for what they *do* or *are*.** `parseNumber` and `isEven` beat `process` and `doThing`. A function should do one thing, and if I find myself writing "and" in its description, I probably want two functions.
- **Statements vs expressions in arrows.** `() => ({ a: 1 })` needs the parentheses to return an object, because `{` is read as a block.

## Things that will trip me up

- **`return` ends the function immediately.** Anything after it never runs. It's also how I escaped `switch` fall-through last chapter.
- **Forgetting `return`** gives `undefined` instead of an error, which is the sneakiest bug here. A `console.log` inside doesn't count as returning.
- **`const` means no reassignment, not no change.** Same trap as chapter 2.
- **`reply === NaN` is always false.** Use `Number.isNaN`. Relevant any time I parse input.
- **Edge cases in recursion.** A recursive `isEven` that subtracts 2 never hits its base case for negative numbers. Think about 0, negatives and empty input *before* I write the body.
- **Assigning to something undeclared** makes an accidental global in sloppy mode. Always declare with `let` or `const`.

## The exercises

1. **Minimum** (3.1): write `min(a, b)` *without* `Math.min`. One `if`, two returns. What should it do if they're equal?
2. **Recursion** (3.2): `isEven(n)` where 0 is even, 1 is odd, and any other `n` has the same answer as `n - 2`. Then work out what happens for `-1`, and fix it.
3. **Bean counting** (3.3): `countChar(string, ch)` counts how many times a character appears, and `countBs(string)` is built *on top of it*. The point is to practise indexing a string (`string[i]`, `string.length`) and reusing a general function.

Hints that fit how I've been getting stuck:
* Say what the function returns *before* writing the body. In plain English, with an example.
* Run it by hand for a tiny input, then for an edge case, before running the tests.
* Check `return`, `const` vs `let`, and `export` before asking for help.

## Test myself

Answer each in one or two sentences, and always include the *why*.

1. What does `const double = (x) => x * 2;` actually create, and what does `const` stop me doing?
2. A function has `console.log(x * 2)` but no `return`. What does `double(4)` evaluate to, and what appears on screen?
3. Why can a `let` inside an `if` block not be seen outside it, but a `var` can?
4. What does this print, and why?
   ```js
   const x = 10;
   const f = () => { const x = 20; return x; };
   console.log(f(), x);
   ```
5. What does `makeAdder(5)(2)` return, and what keeps `5` alive after `makeAdder` finishes?
6. What are the two parts every recursive function needs, and what happens without each?
7. Why does `isEven(-1)` blow up with the naive version, and how would I fix it?
8. When would I use a function declaration over `const f = …`, and what's the catch with the latter?

## Progress

- [ ] 3.1 Minimum
- [ ] 3.2 Recursion
- [ ] 3.3 Bean counting
- [ ] Answered all the "Test myself" questions
