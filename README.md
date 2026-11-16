# Eloquent JavaScript (4th ed.)

Exercises for [Eloquent JavaScript](https://eloquentjavascript.net/) — plain JavaScript, no dependencies.

## Layout

```
chapter-NN-slug/exercises.js       # one block per exercise
chapter-NN-slug/exercises.test.js  # node:test file, a test.todo per exercise
```

Chapters 1 and 13 have no exercises (notes only). Exercise names follow the book's
"Exercises" section; check the chapter page if one differs.

Browser chapters (14, 15, 17, 19) need a DOM/canvas — write the logic in `exercises.js`
and keep the pure parts testable; open an HTML file for the rest.

## Notes format

Each chapter has a `notes.md` (see `NOTES_TEMPLATE.md`): mental models, predict-then-run table, gotchas, recall questions, connections, confusion log. Chapters with executable claims also have a `probes.js` — write your guesses first, then `node --test chapter-NN-slug/probes.js`.

## Usage

```sh
node chapter-02-program_structure/exercises.js
npm test                          # every test file
node --test chapter-05-higher_order/
npm run test:watch
```

Replace `test.todo(...)` with `test(...)` as you solve each exercise.
