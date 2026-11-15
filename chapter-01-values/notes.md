# Chapter 1: Values, Types, and Operators

A program is a building of thought. A program can ingeniously combine an enormous number of these immaterial actions to do very complicated things.

Below the surface of the machine, the program moves. Without effort, it expands and contracts. In great harmony, electrons scatter and regroup. The forms on the monitor are but ripples on the water. The essence stays invisibly below.

* Everything is data, and data is bits
* Values are free and garbage-collected
* The language is permissive by design. JavaScript accepts almost any program and coerces quietly. When a result looks wrong, suspect an accidental type conversion

Numbers
* Numbers are always 64-bit floats. Integers are exact up to about 9 quadrillion (2^53), and fractions are approximations ("treat fractional digital numbers as approximations")
* NaN, Infinity and -Infinity are all of type number
* NaN is the only value not equal to itself. It's also contagious, so any arithmetic with it stays NaN

Strings
*  Strings are UTF-16
* Comparison goes left to right by Unicode code, so "Z" < "a" is true

Booleans and comparison
* The falsy values are 0, NaN, "", null and undefined. Everything else is truthy.
* null == undefined is true, and nothing else equals them with ==. So x == null is the idiom for "no real value".
* Precedence from lowest to highest is ||, then &&, then comparison, then arithmetic. When unsure, add parentheses.

