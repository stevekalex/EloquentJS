# Chapter 2: Program Structure

Expressions → statements → bindings → environment → functions (calling them) → control flow

This chapter is where nouns become sentences. A program has to remember things, make decisions and repeat itself, and this chapter covers the pieces that let it do that.

## The big ideas

**Expressions make values, statements do things.**
* An expression is anything that produces a value: `22`, `1 + 2`, `Math.max(2, 4)`
* A statement is a whole sentence, and a program is just a list of them. A statement is only worth writing if it has a *side effect*, meaning it changes something or shows something.
* `1; !false;` is a perfectly legal program that does nothing at all, because both values are made and thrown away.

**A binding is a tentacle, not a box.**
* When I write `let caught = 5 * 5`, the name doesn't *contain* 25. It holds on to it. `=` lets go of one value and grabs another.
* Two bindings can hold the same value, and if nothing holds a value any more, it's gone. When two names can point at the same object and changing it through one shows up through the other.

**Functions are values you call.**
* `prompt` and `console.log` are just values (pieces of program wrapped up) sitting in the environment.
* Putting parentheses after one runs it. The things inside the parentheses are arguments.


**Loops are little state machines.**
* A binding tracks progress, something tests it, and the body updates it. `for (init; test; update)` is just that pattern squeezed onto one line.
* If the update never gets the test to fail, I've written an infinite loop.

## The control flow toolkit
- `if` / `else if` / `else`/`while`/`for`/`break`/`switch`
- Shortcuts: `+=`, `-=`, `*=`, `++`, `--`.
- `x % n == 0` is the way to ask "is x divisible by n?", and I'll use it constantly.

## Things that will trip me up
- `const` freezes the *binding*, not the value
- `var` is the old way and behaves strangely, `let` and `const` are preferred

## Test myself
1. Why does `1; !false;` do nothing?
2. If `let a = b` and both hold an object, what happens when I change the object through `a`?
3. When would I pick `do … while` over `while`?
4. What are the three parts of a `for` header, in order?
5. What's the difference between a side effect and a return value? Give one function of each kind.
6. What happens in a `switch` if I forget `break`?

