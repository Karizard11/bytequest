# Can learners solve the prediction from what they have seen?

The Python lesson 17 report exposed a gap in the original quality audit. A question can run correctly and still ask for something the learner has never seen. A review should use a skill from a completed chapter. A prediction about a new skill should first show the operation, the relevant inputs and how to read the result.

## What changed on 20 December 2026

Compared with local commit `29f6b27`, 62 review prompts changed across 19 courses. This includes corrections to prerequisites, clearer inputs and better matches to an earlier exercise. The original Python lesson 17 correction was already in that commit.

Across all formats, 3,878 main lessons in 78 paths have changed review prompts or teaching material. This includes changes to shared lesson generators. It counts each lesson once, even if the lesson has multiple activities. These are counts of affected lessons, not individual diagnoses.

### Confirmed gaps

- **Linux 17** used `mkdir -p` before lesson 62 and assumed `basename`. Learners now start with two named files and use `cd`, `..` and `cat`. Earlier lessons 5 and 8 provide the examples.
- **SQL 17** used `COUNT(*)` before lesson 22. The new question asks which row passes two filters from chapter one. **SQL 27** now asks about `DISTINCT` without adding unfamiliar null-counting behaviour.
- **CSS 17** tested which matching rule wins before teaching the cascade. It now practises `rem` with a supplied root size. **CSS 37** uses the specificity example from lesson 22 in place of the later flex sizing shorthand.
- **HTML 47** required a nested list before lesson 62. It now asks learners to read a row header and its data cell, as practised in lesson 36.
- **Database Design 47** had a worked sample that appeared in a prior review alone. It now uses the booking migration from lessons 38–40, with a new revision field and tests for existing rows, defaults, invalid values and boundaries.
- **Plotly 17** assumed the calling convention for `newPlot`. The review now asks where the figure title belongs in the data and layout structure learners built.
- **Terminal and developer tools 1** asked for the result of `whoami` with no visible account name. Both the starting folder and simulator account are now explicit.
- **Five AI workflow paths** first asked learners to count object keys in review. An earlier exercise now shows how `Object.keys(x).length` handles extra fields, including empty ones.

### Index of changed review questions

| Course | Lessons | What learners practise |
| --- | --- | --- |
| HTML | 17, 47, 67 | Paragraphs, table rows and machine-readable dates |
| CSS | 17 through 97, every ten lessons | Text sizing, box measurements, selectors and layout |
| SQL | 17, 27, 67, 97 | Filters, distinct values, prefixes and conditional sums |
| Database Design | 47 | Preserve existing bookings during a migration |
| Linux & shell scripting | 17 through 97, every ten lessons | Files, pipelines, arguments, tests and restoring a copy |
| DevOps & CI/CD | 57, 67, 97 | Dependency pins, deployment artifacts and rollback |
| Docker & Kubernetes | 17, 27, 37, 57 | Startup commands, build steps, cache invalidation and readiness |
| Infrastructure as code | 27, 37, 67, 77, 87, 97 | Workspace inputs, updates, modules, locks, safeguards and budgets |
| Observability & site reliability | 27, 37, 47, 87, 97 | Log order, percentiles, latency, incident response and recovery |
| Terminal and developer tools | 57, 67 | Variable expansion and the selected interpreter |
| Git and collaboration | 17, 67, 87 | Working tree edits, independent changes and fetch |
| Accessible interface design | 77 | Skip-link destinations |
| Real-time 3D and game design | 27, 87 | Separate materials and collision offsets |
| Concurrent programming | 67, 87 | Queue order and settled promises |
| Matplotlib | 47 | When a legend collects its labels |
| Plotly | 17, 77 | Figure layout and shared coordinates |
| pytest | 77 | One test per parameter row |
| Express | 17, 27, 87 | Method and path, JSON fields and capacity checks |
| D3.js | 37 | One chart mark per data key |

## Coverage and limits

`node --test sequence.test.cjs` walks the main path of every course. It covers 12,369 lessons. The 7,412 typed predictions and 1,675 choice activities must have an idea, sample and explanation available before answering. The 1,490 original-format lessons have separate checks for their reading material and prediction options. Activities may share a lesson.

The review checks cover 540 typed reviews with earlier lesson references and 442 coding reviews whose worked sample must appear in a preceding chapter outside review. A reference alone does not prove the earlier lesson taught every operation. The checks also cover selected language features in HTML, CSS, SQL and shell examples, plus known sequencing errors. The Python syntax comparison in `basics-check.py` uses the Python syntax tree.

The Studio Python examples now show the same function with another practice input and explain whether to return a value, select a list item, or count results. The fourth project input stays out of demonstrations. Several compiled-language examples now include the missing declarations and a worked output on a different input.

### Repeat the checks

- Run `npm test` and `npm run build`. The original eight quality targets are unchanged.
- Run `python3 basics-check.py chromium` and `python3 basics-check.py webkit`. Check the lesson 17 guide, an incorrect submission, a correct submission and the following activity. The script also runs examples against Python, shell, SQLite, the DOM, CSS layout and isolated Git repositories.
- Run `python3 prediction-check.py sequence chromium` and repeat with `webkit`. This exercises 23 selected sequences at phone width. Run `python3 prediction-check.py chromium` for 30 additional sequences.
- Run `python3 series-traces.py chromium` to compare 680 sets of input data against the stored Python results. Run `python3 workshop-check.py mixed chromium` to exercise earlier coding tasks.
- Browser checks require the Python Playwright package and the corresponding browsers. The offline game runs without them.

The scan covers the main courses. Optional projects, specialist tools and every possible learner route still need judgement. An automated match can miss an unfamiliar meaning of familiar syntax. The next useful test is to observe beginners using the revised questions without hints and ask them to point to the example that helped them decide.
