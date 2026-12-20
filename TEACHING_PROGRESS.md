# Teaching improvements · 20 December 2026

The implementation follows [Neon's review](TEACHER_REVIEW_AND_CODEX_PLAN.md). The existing eight structural checks still pass for 110 courses. They cannot establish that a beginner has been taught everything a lesson asks them to use.

## Batch A · shared workshop and first steps

The workshop shares feedback with the early lessons. It can point to the first output difference, help with capitalisation and take the learner to an error line. Learners can open a glossary, ask for a free nudge or see the cost of stronger help before choosing it. Some nudges give a language-level strategy. Individual lessons still need more specific advice.

Updated the welcome and paths, introductory examples, Java and PHP wording, JavaScript validation and generated titles and goals. The stored lesson text still needs work even where the interface now avoids repeating it.

### Baseline before this batch

Run `npm run audit:teaching` to repeat the scan. These are review candidates. A repeated printing exercise, valid JSON payload or keyword in prose can trigger a check. The syntax scan checks selected languages and operations only.

| Check | Flags | Courses |
| --- | ---: | ---: |
| Explanation repeats introduction | 9,381 | 88 |
| Hint includes introduction | 3,400 | 45 |
| Long goal line | 6,854 | 106 |
| Title capitalisation | 351 | 14 |
| Mechanical goals | 548 | 12 |
| Repeated chapter opening | 926 | 94 |
| Repetitive exercise pattern | 4,272 | 61 |
| Possible missing prerequisite | 1,834 | 91 |
| Compact JSON in predictions | 984 | 18 |

After the first pass, no title or mechanical-goal flags remain. The syntax baseline can change as the checker learns to recognise more languages or evidence.

### Verification

`npm test`, `node check-unused.cjs` and the offline build passed. `teacher-check.py` passed in Chromium and WebKit at 390 and 1280 pixels. These are targeted walkthroughs of the new controls and navigation, not a playthrough of every lesson.

## Batch B · examples before the first attempt

Added worked examples in 165 lessons across 39 courses. They appear before the question or coding task and remain available after a reload. Coverage includes the Git commands, JavaScript array operations, CSS properties, typed languages, data structures, terminal, database, browser APIs and AI examples raised in section 2B. The audit now recognises questions in language courses even when a coding step is absent.

The 984 compact-object flags covered both simulated environments and real code. File trees now show filenames and indented contents. Variable lists, requests and input fields preserve their values and types. Inline code and exercises about JSON still show their syntax with readable spacing. The compact-object check now reports zero. The sequence scan reports 1,557 candidates across 85 courses. The count includes repeated uses and ordinary words in questions.

Verified the rebuilt game with `npm test`, both widths in Chromium and WebKit, and 23 Chromium prediction sequences with incorrect and correct submissions. The walkthrough checks the new examples and the terminal file display. Automated checks also parse the inputs shown in design exercises and execute the examples against them.

## Batch C · Debugging for Beginners, lessons 1–50

Replaced the first five chapters with short Python scripts. The first challenge is to fix a capital letter. Next come updates to a variable, switching off lines to isolate a mistake, checking the first and last valid values, and explaining why a counterexample matters. Learners meet paired values in lesson 47. Lesson 51 now introduces the function format used in the later chapters. The original optional dashboard relays and additional capstone checks still expect functions and are a harder jump.

Each lesson has three independent inputs. `debug-check.py` checked all 50 exported Python suites and 49 predictions including mixed practice. The offline runners in Chromium and WebKit checked 105 Debugging activities including the additional project checks. The updated course replaces three of the earlier prerequisite inserts and adds one at the transition, leaving 163 lessons with additional examples across 39 courses.

### Remaining work

The teaching audit still flags 1,556 possible prerequisite problems across 85 courses, 9,381 repeated explanations, 3,400 repeated hint introductions, 6,688 long goal lines and 4,222 possible repetitive exercises. Review those in context. The zero compact-object flags do not guarantee that every question reads naturally.

Continue Phase B with the JavaScript DOM and asynchronous work in 51–100 and the six Python projects in 101–201. Align the optional Debugging projects with the script progression, then continue the AI mini-builds, core wording, navigation, mastery map and new computer science courses from the review.

## Batch D · JavaScript 51–100

Rebuilt 50 lessons around real browser elements, forms, keyboard events, lists, persistent state, asynchronous requests, closures and JavaScript modules. Learners can inspect the starting HTML and use Try page before submitting. A private storage adapter simulates reloading within a check. The feed is local and includes failed, empty, malformed and successful replies. A new run resets the lab. The five projects have new independent checks, review tasks, changed requirements and edge cases. Earlier links and progress keys are retained. The sequence scanner now reports zero JavaScript candidates for its supported operations. It cannot check every concept.

The separate issue at Debugging 83 now has a worked example of zip. The current additional examples cover 162 lessons across 39 courses, after removing inserts for retired JavaScript tasks.

`browser-check.py` passed 68 page, review and project exercises in each engine, including wrong answers, five additional project scenarios and two standalone exports. The built game passed `teacher-check.py` at 390 and 1280 pixels on Chromium and WebKit, including preview and submission in JavaScript 51. WebKit can suppress focus in a sandbox, so the check also recognises a focus request on the correct input. The full test suite passed.
