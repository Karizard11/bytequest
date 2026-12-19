# ByteQuest full course review — all 110 courses and tracks

Reviewed 19 December 2026 against `main` at `57eadfb`.

This review covers every course in the game: the 55 subject courses, the 10 AI courses and the 45 Studio project tracks. It also reviews how the game rewards learning. Section 9 is the recommended order of work, and section 11 is a ready-to-use brief for Codex.

**How it was measured.** Every lesson plan the game can show was generated with the game's own code (`paths26.js` → `plan()`), then measured. Dozens of lessons from every course family were also read in full. Run the same measurements yourself with:

```sh
npm run audit:courses                    # table of every course against the quality targets
node course-quality-audit.cjs --course=sql
node course-quality-audit.cjs --json     # raw numbers
node course-quality-audit.cjs --strict=py,js   # exits 1 if a listed course misses a target
```

---

## 1. Verdict

ByteQuest has excellent foundations: real runtimes for Python, JavaScript, SQL, HTML/CSS/React, TypeScript, Ruby, PHP and Lua; a working project and capstone system; and, after the Python 1–50 rebuild, a proven lesson pattern that genuinely teaches beginners to write and debug code.

**The rest of the catalogue doesn't yet meet that standard.** Most of what learners see outside Python 1–50 is generated, and most generated lessons are term-matching quizzes rather than practice:

| Measure (main course paths, all 110) | Count | Share |
|---|---:|---:|
| Lessons | 12,369 | |
| Hand-written lessons with real Learn → Practice → Mission code | 1,490 | 12% |
| Generated lessons | 10,879 | 88% |
| Generated lessons that are **multiple choice only** | 6,089 | 56% |
| Questions | 17,168 | |
| Questions that are **term-matching cards** ("What does this example show?", "Which example fits this requirement?", "Choose the matching term") | 11,481 | 67% |
| Questions with only two options (50% guess) | 2,143 | 12% |
| Coding tasks | 2,857 | |
| Coding tasks that start from an **empty editor** | 205 | 7% |
| Lessons whose objective is just the title repeated | 10,397 | 84% |
| Text defects (doubled full stops, "Use the module workshop to practise …" filler) | 2,203 | |

Against the quality targets in section 8, **0 of 110 courses pass every target**. Only 2 pass the choice-only target, and only 1 passes the matching-card target.

The single biggest improvement is to stop generating matching cards and give every lesson something to *do*: write, fix, predict, test or build. Python 1–50 shows the pattern works. The work is to apply it everywhere, and to build the few missing runtimes (a shell, Git, hardware boards) that some courses need before they can teach by doing.

---

## 2. Problems that affect every course

### P1. Generated lessons are flashcards, not practice

The lesson generator turns each unit's concept list into three kinds of matching card (`paths26.js:162`, `:163`, `:188`; AI courses `ai27.js:33`, `:35`). A typical Docker lesson:

> **What does this example show?** `FROM node:22`
> ✓ Start from a base image · ✗ Use this folder as build context · ✗ A container shares the host kernel in the Linux model.

The learner never writes a Dockerfile. Recognising a definition is the weakest form of practice. It feels like progress but doesn't build the skill.

**Fix.** Retire the three matching templates as lesson content (keep them only for an optional glossary drill). Replace each with an activity that uses the same concept (section 7 lists activity types per subject).

### P2. Explanations repeat the question instead of teaching

For matching cards, the explanation passed to `question()` is the same text as the prompt (`paths26.js:162`, `:163`, `:188`). In Linux lesson 40, the requirement "Check what this shell still tracks" gets the explanation "Check what this shell still tracks."

**Fix.** Every question needs (a) a reason the right answer is right, and (b) for each wrong option, why someone might pick it and why it fails. 57% of questions already have per-option feedback, so the data model supports this.

### P3. Wrong answers cost nothing and are never revisited

In `study26.js:314-324`, a wrong click disables that option and says "Try again". Learners can click through the options until one works and get full credit. First-try accuracy isn't recorded, so the game can't tell mastery from guessing, and missed questions never come back. In 902 questions the wrong-answer message also contains the right answer.

**Fix.** See G1–G2 in section 4. Record first-try results, show a *hint* (not the answer) after the first miss, and add missed items to a review queue.

### P4. Almost no one writes code from scratch

Only 205 of 2,857 coding tasks start from an empty editor, and 6 courses account for most of them (Python 18, HTML 39, SQL 63, Database Design 19, Frontend 26, C# 22). React, CSS, TypeScript, Backend, Rust, Go and 30 other courses have **none**. Learners finish courses having only filled in blanks.

**Fix.** Every chapter ends with a from-scratch mini-project, as in Python lessons 10, 20, 30, 40 and 50.

### P5. Specialist courses don't use the real tools

| Course group | What learners actually do | What's missing |
|---|---|---|
| Linux, Git, DevOps, Docker/K8s, IaC, SRE | Matching cards, plus putting runbook steps in order in `Plan.txt` | No shell, no Git, no YAML. **0 coding tasks.** Linux's prerequisite says "Use a disposable virtual terminal with sample files", but no terminal exists. |
| Arduino, Raspberry Pi, STM32 | Generic C++/Python functions that return numbers | **0 of 219** tasks use `pinMode`, `digitalWrite`, `analogRead`, `millis`, `Serial`, `gpiozero` or HAL calls |
| Data Analysis | Plain Python lists | No pandas. The Pyodide runtime used by Scientific Python is never used here. |
| 45 Studio tracks | Matching cards, plus "repairs" checked by file structure without running anything | Code never runs. Django "Define a model" explains Python classes and constructors instead of Django models. |

By contrast, Blender (bpy), Three.js, pvlib and the Machine Learning course do use their real libraries, so this is fixable.

### P6. Studio tracks are one template with names swapped

All 45 tracks have 100 lessons in 10 units, share just 2 lesson layouts, and have near-identical statistics. Each track has only **31–38 distinct questions across its 100 lessons**. In Next.js, one ("Display a pending state while children load → `<Suspense>`") appears in 15 lessons. Next.js lessons 2 and 3 are the same question. Every title follows one of five templates ("Read the brief for …", "Review another design for …", "Design a control for …", "Deliver …", "Defend …").

### P7. The catalogue is broad and repetitive

Several courses overlap heavily:
- **Object-oriented programming:** OOP, five "Object design" courses (Python, Java, JS, C#, C++), SOLID and Design Patterns.
- **Go, Rust and PHP:** each exists as both a course and a Studio track.
- **Git:** the Git course and the "Git and collaboration" Studio track.
- **Testing:** Software Testing plus the pytest, JUnit, and "Testing and delivery" Studio tracks.
- **Machine learning:** Machine Learning, "Build AI with Python", "ML in production", PyTorch and TensorFlow.
- **AI:** 10 courses share one template, with nearly identical statistics across all 10.

Most courses are padded to 104–201 lessons with generated material. A beginner can't tell which of 110 options is worth their time.

### P8. Text defects

| Defect | Where | Count |
|---|---|---:|
| Objective equals the title ("Goal: Use a name inside a loop") | all generated lessons | 10,397 |
| "Use the module workshop to practise X." filler in the lesson intro (refers to a panel the learner may not see) | `paths26.js:265` | most of 2,203 |
| Doubled full stops ("helping..", "equally..") | AI explanations; `ai27.js:40` and `:73` pass `unit.why` through raw, while `:42` and `:74` already strip `..` | ~340 |
| Example shown at the top has nothing to do with the tasks (Linux 40 shows `drwxr-x---` above questions about jobs) | checkpoint lessons | 16–28% of generated lessons |
| Python tasks preview expected values in JavaScript spelling (`true`, `null`) | `study26.js:332` uses `JSON.stringify` (use `pythonLiteral`) | 167 tasks |
| Ambiguous options. React: `key={row.id}` is marked wrong next to `key={person.id}`, although both are valid. | generated distractors | spot-checked |
| Rust, Go and C++ say "No experience needed" | course `prior` text | 3 |

### P9. C# relies on yes/no questions

62% of C# questions are two-option "Does this case meet …?" checks, which a guess passes half the time. Replace them with predict-the-output, choose-the-input-that-breaks-it, or typed answers.

---

## 3. What's already good (keep it)

- **Real runtimes** for Python (Skulpt, with Pyodide for science), JavaScript, TypeScript (compiler bundled), SQL (sql.js), HTML/CSS/React (iframe, with `click()`/`text()` checks), Ruby 3.3 and PHP 8.3 (WebAssembly), and Lua (Fengari). Teaching subsets for C#, Java, C++, Rust and Go now explain their limits honestly.
- **The Python 1–50 pattern**: predict → run → modify → debug → write from scratch → mini-project, with graded `input()`, varied test cases and "Try my input".
- **Test-design labs** ("choose tests that catch a version stuck at 2") are an excellent idea, currently used in only ~14 lessons per course.
- **AI writing labs** (`prompt.md`, `SKILL.md`, notice text) graded by evaluators: the right idea for non-code skills.
- **Sunrise Bay**: buildings run functions the learner wrote. This is the most original game mechanic in ByteQuest and should be the centre of the game (G6).
- **Projects and capstones** every 20 lessons, specialisations, and ZIP portfolio export.

---

## 4. Gamification review and redesign

### What exists

- **XP is display-only.** It doesn't unlock anything, there are no levels, and nothing spends it (`app.js:118`, `academy.js:41`).
- **XP rewards side activities over learning** (`voyage.js:26`):

  | Activity | XP |
  |---|---:|
  | Generated lesson | 10 |
  | Hand-written lesson (Learn 5 + Practice 10 + Mission 25) | 40 |
  | Tide race | 30 |
  | Project stage | 30–120 |
  | Finishing the Last Ferry or a cargo delivery | 100 |

  One cargo delivery is worth ten lessons.
- **Credit doesn't depend on how a task was solved.** Guessing through options, or revealing the solution, earns the same completion. Code tasks are marked "Guided" when the solution was shown, but XP is unchanged.
- **Engagement features are missing.** There are no streaks, daily goals, review queue, mastery tracking or achievements.
- **Too many economies and modes.** Sunrise Bay has its own 8-resource economy (credits, energy, materials, compute, research, joy, people, reputation). On top of that come Arcade, Reef Rally/Sailing, Cargo Yard, Signal Lab, Last Ferry, Level Studio and three kinds of capstone. Island sites link to related courses only as optional reading, so course progress never changes the island.

### Redesign

Principle: **reward the behaviours that build skill** (first-try accuracy, writing from scratch, debugging, coming back to review), keep **one economy**, and make the **island show what the learner has mastered**.

| # | Change | Details |
|---|---|---|
| G1 | **Score attempts** | Store per task: first-try correct, attempts, hint used, solution shown, time. Choices: first-try = full XP. After a miss, show a hint and award half. After two misses, explain and queue the item for review. Code: full XP without a solution reveal, a "Guided" result with reduced XP after one. |
| G2 | **Mastery and review ("Repair Dock")** | Lessons already list skills (`row.skill.refs`). Track mastery per skill from G1 data, let it fade over time, and offer a daily 5-minute review of due skills and missed items. Show "3 skills need repair" on the home screen. This is spaced retrieval practice, the most reliable learning technique there is. |
| G3 | **Daily goal and gentle streak** | Choose a goal of 1, 2 or 3 lessons a day. Keep a streak with one freeze per week, and no punishment when it breaks. Weekly quests tied to learning ("Fix 3 bugs", "Finish a chapter project without the solution"). Works offline. |
| G4 | **Levels with cosmetic unlocks** | Byte's level comes from XP and unlocks Byte outfits, island decorations and editor themes. Never lock content behind XP. |
| G5 | **Projects as boss fights** | Chapter projects award 3 stars: all tests pass, no solution shown, and a bonus edge case. They include hidden test cases revealed after submission. |
| G6 | **Island = mastery map** | Finishing a chapter project builds or upgrades a matching island building **that runs the learner's own project code**, as Sunrise Bay already does. Course progress becomes visible on the island. |
| G7 | **One economy** | Keep XP for learning and add one spendable currency (crystals) for cosmetics. Side games award crystals, capped per day, and never more XP than lessons. Fold the 8 Bay resources into the island simulation itself rather than the player's wallet. |
| G8 | **Achievements for learning behaviours** | First program from an empty file. First bug fixed. 10 first-try answers in a row. Used "Try my input". Finished a chapter without the solution. Came back after a week away. |
| G9 | **Chapter celebrations** | A completion screen listing what the learner can now do, the program they built, and a portfolio export. |
| G10 | **Fewer destinations** | Top navigation: Learn (courses), Projects, Island, Arcade. Move Signal Lab into the hardware courses and Level Studio into Game Design. Merge Reef Rally, Cargo Yard and Last Ferry into Arcade. |

Suggested XP after rebalancing:

| Activity | XP |
|---|---:|
| Lesson task, first try | 10 |
| Lesson task, after a hint | 5 |
| Lesson task, after the solution is shown | 2 |
| Code task written from an empty editor | +10 |
| Debug workshop | +10 |
| Chapter project | 50 + 10 per star |
| Daily review | 15 |
| Side-game win | crystals only |

---

## 5. Course-by-course review

Columns: main-path **Lessons**; **Hand-written** lessons with Learn → Practice → Mission; generated lessons that are **Choice-only**; share of questions that are **Matching cards**; **Coding tasks**; how many start **From empty**; the most times one question repeats across lessons (**Max repeat**).

### 5.1 Core path — rebuild first

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Python | 201 | 30 | 2% | 44% | 155 | 18 | 3× |
| JavaScript | 200 | 30 | 6% | 43% | 147 | 1 | 3× |
| HTML | 113 | 30 | 22% | 79% | 62 | 39 | 3× |
| CSS | 113 | 30 | 23% | 79% | 61 | 0 | 3× |
| SQL | 117 | 30 | 11% | 79% | 74 | 63 | 3× |

- **Python.** Lessons 1–50 meet the standard. Lessons 51–201 still have 68 lessons whose objective is the title, and the matching cards come from this range. Rebuild 51–100 (files, exceptions, dictionaries in depth, modules, classes, testing basics) with chapter projects. Turn 101–201 into 5–6 larger projects with less scaffolding. Consider running Pyodide from lesson 100 onward for dataclasses, typing and more of the standard library. It took 694 ms on first run against Skulpt's 38 ms, which is fine to load lazily at that stage.
- **JavaScript.** 147 coding tasks but only 1 from an empty editor. Apply the Python 1–50 rebuild to lessons 1–50, adding a simulated `prompt()` so programs can respond to input the way `input()` does in Python. Put mini-projects at 10, 20, 30, 40 and 50 (Live score log, Ticket summary, Team roster, Score transform, Local results feed). Add DOM projects after lesson 50.
- **HTML.** Good from-scratch count (39), but 79% of questions are matching cards. Replace them with build-or-fix-the-page tasks checked by DOM queries plus automatic accessibility checks (labels, alt text, heading order, landmarks). Show HTML parse errors in plain language.
- **CSS.** No from-scratch tasks at all. Add "make it look like this" target challenges graded by computed-style checks, a phone/tablet/desktop width toggle for responsive tasks, cascade and specificity debugging with a computed-style inspector, and from-scratch stylesheets for chapter projects.
- **SQL.** The strongest non-Python course (63 from-scratch queries). Replace the matching cards with predict-the-result-table questions. When a query is wrong, show a row-level diff of the result against the expected one (missing and extra rows). Add data changes and transactions with before/after tables.

### 5.2 Web and backend

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Frontend | 104 | 30 | 32% | 80% | 48 | 26 | 3× |
| React | 111 | 30 | 46% | 75% | 42 | 0 | 3× |
| Node.js | 116 | 30 | 36% | 59% | 53 | 5 | 3× |
| Backend | 127 | 30 | 51% | 49% | 46 | 0 | 3× |
| TypeScript | 122 | 30 | 40% | 54% | 54 | 0 | 3× |
| Database Design | 104 | 30 | 11% | 80% | 63 | 19 | 3× |
| Architecture | 112 | 30 | 35% | 59% | 50 | 0 | 3× |
| Software Testing | 132 | 30 | 52% | 44% | 46 | 0 | 3× |

- **Frontend.** Reuse React's `click()`/`text()` checks for vanilla DOM tasks: event handling, form validation, keyboard support. Add `fetch` against offline fixtures (including slow and failing responses) and `localStorage` persistence.
- **React.** The interaction checks are good (React 70 clicks six times and checks the count after each click). Replace matching cards with component tasks. Add hook-debugging workshops (stale closure, missing key, wrong effect dependencies) and from-scratch components at chapter ends.
- **Node.js.** Add virtual file fixtures and a simulated HTTP client, so tasks can assert status, headers and body. Cover CLI arguments and environment variables. Keep the honest "module not in this simulation" messages.
- **Backend.** Build a request/response harness: learners write handlers, and tests send valid, invalid, duplicate and unauthorised requests, checking status codes and idempotency. Use sql.js for real persistence.
- **TypeScript.** The compiler is already bundled. Grade tasks by compiler diagnostics ("make this compile without `any`", "fix these 3 type errors") and explain diagnostics in plain language.
- **Database Design.** Already strong (11% choice-only). Add constraint tests (this insert must fail, that one must succeed), migration exercises, normalisation diagnosis and an ER diagram view.
- **Architecture.** Use refactor-with-tests tasks: behaviour must stay the same, and dependency direction is checked from the import graph. Grade architecture decision records with a rubric checklist.
- **Software Testing.** 52% choice-only, despite testing being ideal for hands-on work. Make the core activity: write tests that pass on the correct implementation and fail on several prepared bugs (mutants). The existing "catch a version stuck at 2" lab is this idea; make it the course's main loop.

### 5.3 Programming languages

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| C# | 200 | 30 | 38% | 0% | 93 | 22 | 3× |
| C++ | 200 | 30 | 39% | 42% | 89 | 5 | 3× |
| Java | 200 | 30 | 38% | 42% | 91 | 5 | 3× |
| Rust | 119 | 30 | 52% | 58% | 40 | 0 | 3× |
| Go | 118 | 30 | 55% | 58% | 37 | 0 | 3× |
| Lua | 115 | 30 | 45% | 60% | 44 | 0 | 3× |
| Ruby | 117 | 30 | 47% | 58% | 43 | 1 | 3× |
| PHP | 119 | 30 | 52% | 56% | 40 | 1 | 3× |

- **C#.** Replace the two-option "Does this case meet …?" questions (62% of questions; see P9). Apply the foundations rebuild to lessons 1–50. Publish a list of what the teaching subset supports.
- **C++ and Java.** Apply the foundations rebuild. Add compile-error workshops (missing semicolon, type mismatch, undeclared name) with realistic diagnostics explained plainly. For C++, add a memory and ownership visualiser for pointers and references.
- **Rust.** Change the prerequisite from "No experience needed" to "After one language". Borrow-checker errors are the core Rust skill, so add ownership workshops. Where the subset can't produce real borrow errors, use curated compiler messages.
- **Go.** Visualise goroutines and channels on a timeline. Merge the Go Studio track into this course.
- **Lua.** Real runtime (Fengari). Its natural use is game scripting, so connect it to Level Studio: Lua scripts drive entities in a playable level.
- **Ruby and PHP.** Real runtimes. Apply the foundations rebuild. For PHP, add simulated form submissions. For Ruby, add block and iterator workshops. Merge the PHP Studio track into PHP.

### 5.4 Computer-science foundations

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Object-Oriented Programming | 116 | 30 | 37% | 55% | 51 | 0 | 3× |
| Python · Object design | 124 | 30 | 47% | 49% | 48 | 0 | 3× |
| Java · Object design | 136 | 30 | 59% | 45% | 41 | 0 | 3× |
| JavaScript · Object design | 124 | 30 | 59% | 49% | 37 | 0 | 3× |
| C# · Object design | 139 | 30 | 51% | 44% | 51 | 0 | 3× |
| C++ · Object design | 136 | 30 | 63% | 45% | 37 | 0 | 3× |
| Data Structures | 110 | 30 | 45% | 61% | 41 | 0 | 3× |
| Algorithms | 120 | 30 | 50% | 52% | 42 | 0 | 3× |
| SOLID Principles | 113 | 30 | 40% | 58% | 48 | 0 | 3× |
| Design Patterns | 116 | 30 | 37% | 55% | 52 | 0 | 3× |
| System Design | 127 | 30 | 48% | 47% | 47 | 0 | 3× |
| Functional Programming | 116 | 30 | 47% | 55% | 44 | 0 | 3× |
| Regular Expressions | 126 | 30 | 47% | 48% | 48 | 0 | 5× |

- **OOP and the five Object design courses.** Merge them into one OOP course with a language selector (Python, Java, JavaScript, C#, C++) and one shared project sequence. Grade with behaviour tests plus structural checks (the field is private, the class implements the interface).
- **Data Structures.** Add animated visualisers for stacks, queues, linked lists, trees and graphs. Learners implement each structure from scratch, graded by sequences of operations. Count operations so learners can see the cost.
- **Algorithms.** Use the step-through tracer (`trace.js`) on the learner's own code. Run performance tests with an operation budget that a naive O(n²) solution exceeds. Add "guess the growth" experiments.
- **SOLID and Design Patterns.** Abstract principles taught through matching cards don't transfer. Use change-request katas instead: a new requirement arrives, and well-factored code needs only a small change with tests still passing. Measure lines changed. Add smell-spotting in real code. Make these advanced units of the merged OOP course.
- **System Design.** Build an interactive simulator: learners set cache size, replicas and queue limits and see p95 latency, error rate and cost. Use typed numeric answers for capacity estimates.
- **Functional Programming.** Refactor imperative code into pure functions under tests, and detect mutation by freezing inputs.
- **Regular Expressions.** The easiest big win in the catalogue. Every lesson can be "write a pattern that matches these and not those", with live highlighting against positive and negative example lists. Remove the 5× repeated question.

### 5.5 Data, science, graphics and games

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Data Analysis | 114 | 30 | 48% | 57% | 42 | 0 | 3× |
| Scientific Python | 106 | 30 | 28% | 66% | 53 | 0 | 3× |
| Machine Learning | 110 | 30 | 31% | 61% | 53 | 0 | 3× |
| Solar Energy · pvlib | 106 | 30 | 33% | 66% | 49 | 0 | 3× |
| JavaScript Libraries | 109 | 30 | 47% | 63% | 40 | 0 | 3× |
| Three.js | 104 | 30 | 32% | 80% | 48 | 0 | 3× |
| Blender Python | 104 | 30 | 31% | 80% | 49 | 0 | 3× |
| Game Design | 124 | 30 | 55% | 49% | 40 | 0 | 3× |

- **Data Analysis.** Move it onto the existing Pyodide runtime (`science/runtime.js`) and teach pandas with real CSV datasets, cleaning, grouping and charts. Today it uses plain lists in Skulpt.
- **Scientific Python, Machine Learning, Solar.** These use real libraries. Turn matching cards into notebook-style multi-step tasks with plotted output. ML needs baseline comparison, leakage-debugging and validation-split workshops. Solar fits regional projects (the course already uses a Johannesburg site file).
- **JavaScript Libraries.** Grade chart-building tasks by checking the generated SVG/DOM (marks, axes, labels).
- **Three.js.** Grade by scene-graph checks (objects, positions, materials, lights) and show a live preview. Replace the 80% matching cards with "build or fix the scene" tasks.
- **Blender Python.** Uses real `bpy` code. State honestly which parts are simulated in the browser, and add "Export to run in Blender" for each project.
- **Game Design.** 55% choice-only for a course that should be the most playful. Every lesson should change a playable level in Level Studio and measure a playtest result (completion rate, time, deaths).

### 5.6 Hardware and networking

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Raspberry Pi | 123 | 30 | 51% | 50% | 44 | 0 | 3× |
| Arduino | 121 | 30 | 51% | 51% | 43 | 0 | 3× |
| STM32 | 119 | 30 | 51% | 53% | 42 | 0 | 3× |
| I²C | 121 | 30 | 48% | 51% | 45 | 0 | 3× |
| RS-485 | 124 | 30 | 50% | 49% | 45 | 0 | 3× |
| Modbus | 136 | 50 | 66% | 41% | 27 | 0 | 3× |
| Networking · Network+ | 121 | 30 | 44% | 51% | 49 | 0 | 3× |

- **Arduino.** Add an Arduino API to the C++ teaching subset (`pinMode`, `digitalWrite`, `digitalRead`, `analogRead`, `analogWrite`, `millis`, `delay`, `Serial`). Connect it to a virtual board with LEDs, buttons, a potentiometer and a serial monitor (reuse Signal Lab's device art). Learners should write real sketches with `setup()` and `loop()`.
- **Raspberry Pi.** Add a `gpiozero`-style Python module (LED, Button, PWM, MCP3008) driving the same virtual breadboard.
- **STM32.** Add a HAL subset (`HAL_GPIO_WritePin`, timers, ADC) with a register view so learners can see the bits change.
- **I²C, RS-485, Modbus.** Build protocol simulators showing a bus timeline, bytes, ACK/NACK and CRC. Learners compose and decode real frames. Modbus learners write a client against a simulated device with registers and faults. Modbus has the least coding outside its hand-written lessons: 27 tasks across 86 generated lessons.
- **Networking · Network+.** Exam prep reasonably uses multiple choice, but match the exam: better distractors and performance-based tasks (subnetting with typed answers, configuring a simulated topology, reading packet captures).

### 5.7 Operations: Linux, Git, DevOps, containers, IaC, SRE

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Linux & shell scripting | 104 | 0 | 88% | 81% | 0 | 0 | 3× |
| Git & team workflows | 104 | 0 | 88% | 81% | 0 | 0 | 3× |
| DevOps & CI/CD | 104 | 0 | 88% | 81% | 0 | 0 | 3× |
| Docker & Kubernetes | 104 | 0 | 88% | 81% | 0 | 0 | 3× |
| Infrastructure as code | 104 | 0 | 88% | 81% | 0 | 0 | 3× |
| Observability & site reliability | 104 | 0 | 88% | 81% | 0 | 0 | 3× |

These six courses are the furthest from usable. They have no hand-written lessons, no coding tasks, and almost every lesson is matching cards. They depend on one shared piece of infrastructure:

- **Build a shell simulator first.** It needs:
  - an in-memory file system with sample files;
  - a bash subset: variables, quoting, `$1`, `$#`, `if`, `for`, `while`, functions, exit codes, pipes and redirects;
  - core commands: `ls`, `cd`, `pwd`, `cat`, `echo`, `grep`, `head`, `tail`, `wc`, `sort`, `uniq`, `cut`, `find`, `mkdir`, `rm`, `mv`, `cp`, `chmod`, `ps`, `jobs`, `kill`;
  - a cron syntax checker.

  Grade tasks by final file-system state and output. Git, DevOps, Docker and IaC all reuse it.
- **Linux.** Every lesson becomes "do this in the terminal". Chapter projects are real scripts (Log summarizer, Daily report job, Health report).
- **Git.** Use isomorphic-git (real Git in JavaScript) on the in-memory file system, plus a live commit-graph view. Tasks are graded by repository state: commit, branch, merge, resolve a conflict, revert, rebase, bisect.
- **DevOps & CI/CD.** A workflow YAML runner that executes steps in the shell simulator. Tasks: fix a failing pipeline, add a test gate, cache dependencies, promote a release.
- **Docker & Kubernetes.** A Dockerfile build simulator (layers, cache hits, image size) and a Compose runner. Validate Kubernetes manifests and simulate rollout, readiness and rollback.
- **Infrastructure as code.** A small HCL-like language with a `plan` showing create, update and destroy, drift detection and modules.
- **SRE.** Query generated logs and metrics. Calculate SLOs and error budgets with typed numbers. Run incident simulations where learners find and mitigate the cause.

### 5.8 AI courses

| Course | Lessons | Hand-written | Choice-only | Matching cards | Coding tasks | From empty | Max repeat |
|---|---:|---:|---:|---:|---:|---:|---:|
| Working with AI | 104 | 0 | 59% | 65% | 0 | 0 | 4× |
| Prompt engineering | 104 | 0 | 59% | 65% | 0 | 0 | 4× |
| Vibe coding | 104 | 0 | 59% | 65% | 0 | 0 | 4× |
| Vibe engineering | 104 | 0 | 59% | 70% | 31 | 0 | 4× |
| Build AI with Python | 104 | 0 | 59% | 70% | 31 | 0 | 4× |
| Language models from scratch | 104 | 0 | 59% | 70% | 31 | 0 | 4× |
| Retrieval and RAG | 104 | 0 | 59% | 70% | 31 | 0 | 4× |
| AI agents and tools | 104 | 0 | 59% | 70% | 31 | 0 | 4× |
| Create AI agent skills | 104 | 0 | 59% | 65% | 0 | 0 | 4× |
| AI evaluation and operations | 104 | 0 | 59% | 70% | 31 | 0 | 4× |

All 10 share one template, and their statistics are nearly identical. Some distractors are absurd: "Add five ticket prices with a calculator" offered as an example of drafting text.

- **Merge them into 4 courses:**
  1. *Using AI well*: working with AI, prompting, vibe coding.
  2. *Engineering with AI*: vibe engineering, review, testing generated code.
  3. *Building AI tools*: agents, tools, skills, RAG.
  4. *AI from scratch*: train, language models, evaluation.
- **Expand the writing labs** (`prompt.md`, `SKILL.md`). Add a deterministic offline "simulated assistant" that responds differently to good and bad prompts, so learners see the effect of their prompt.
- **Grow the Python building blocks into projects.** `predict()` and `update()` are good starts. Build towards a bigram text generator, a TF-IDF retriever, an evaluation harness and a tool-calling loop, using Pyodide with numpy.
- Fix the ~340 doubled full stops (P8).

### 5.9 Studio project tracks (45)

All 45 tracks share one structure: 100 lessons, 10 units, 31–38 distinct questions, one question repeated up to 15 times, no coding except in Debugging for beginners, and repairs that are never run.

**Recommendation:** turn each track into a **10-step project track** (one real build step per unit) attached to its parent course. A track either runs in the browser or is honestly labelled **"Build on your computer"**, with a downloadable starter repo and test suite (ZIP export already exists). Merge tracks that duplicate a course.

| Track | Merge into / attach to | Can it run in the browser? | Main fix |
|---|---|---|---|
| Debugging for beginners | Python and JavaScript debug workshops | Yes | Becomes the debug workshops in each chapter |
| Terminal and developer tools | Linux | Yes, with the shell simulator | Merge |
| Git and collaboration | Git | Yes, with isomorphic-git | Merge |
| Python automation | Python 101+ | Yes (Pyodide, virtual files) | File and CSV automation projects |
| Full-stack applications | Backend | Partly (request harness + sql.js) | Capstone for the web path |
| PostgreSQL and production data | Database Design | Partly (sql.js is SQLite) | Point out dialect differences |
| Accessible interface design | Frontend / HTML | Yes | Automated accessibility checks |
| Data visualization and statistics | Data Analysis | Yes (Pyodide) | Chart projects |
| Time-series forecasting | Machine Learning | Yes (Pyodide) | Forecast project |
| Solar systems engineering | Solar | Yes (pvlib bundled) | Merge |
| Machine learning in production | Machine Learning | Partly | Monitoring and drift projects |
| Real-time 3D and game design | Three.js / Game Design | Yes | Merge |
| Testing and delivery | DevOps | With the CI runner | Merge |
| Concurrent programming | Go / System Design | Partly (timeline simulator) | Race-condition workshops |
| Django | Backend (Python option) | Possible with Pyodide (pure Python), but heavy | Start as "Build on your computer" |
| Flask | Backend (Python option) | Possible with Pyodide | Start as "Build on your computer" |
| FastAPI | Backend (Python option) | Possible with Pyodide | Start as "Build on your computer" |
| PyTorch | AI from scratch | No | "Build on your computer" |
| TensorFlow and Keras | AI from scratch | No | "Build on your computer" |
| Matplotlib | Data Analysis | Yes (Pyodide) | Merge |
| Plotly | JavaScript Libraries | Yes | Merge |
| pytest | Software Testing (Python option) | Yes (Pyodide) | Merge |
| Next.js | React | Partly | "Build on your computer" for server features |
| Express | Node.js / Backend | Yes (Node simulation + harness) | Merge |
| Vue | Frontend | Yes | Project track |
| D3.js | JavaScript Libraries | Yes | Merge |
| Browser APIs | Frontend | Yes | Merge |
| .NET | C# | No | "Build on your computer" |
| ASP.NET Core | C# | No | "Build on your computer" |
| LINQ | C# | Partly (C# subset) | Fold into C# collections |
| Entity Framework Core | C# | No | "Build on your computer" |
| Spring Boot | Java | No | "Build on your computer" |
| Maven | Java | No | "Build on your computer" |
| JUnit | Java / Software Testing | Partly (Java subset) | Test-writing labs |
| Hibernate | Java | No | "Build on your computer" |
| C++ memory management | C++ | Partly (visualiser) | Fold into C++ |
| Modern C++ | C++ | Partly | Fold into C++ |
| Unreal Engine C++ | C++ | No | "Build on your computer" |
| C++ performance | C++ / Algorithms | Partly | Fold in |
| Go | Go | Yes (subset) | Merge |
| Rust | Rust | Yes (subset) | Merge |
| Kotlin | (new, after Java) | No | "Build on your computer" |
| Swift | (new) | No | "Build on your computer" |
| Dart | (new) | No | "Build on your computer" |
| PHP | PHP | Yes (PHP 8.3 WASM) | Merge |

Result: about 20 tracks fold into existing courses, about 10 remain in-browser project tracks, and about 15 become clearly labelled "Build on your computer" tracks.

---

## 6. Catalogue restructure

1. **Featured core path:** Python → JavaScript → HTML & CSS → SQL. Then Web (Frontend, React, Node/Backend, TypeScript) and Linux + Git. Only these are recommended to beginners until other courses pass the quality targets.
2. **Label every other course "Beta"** until it passes the targets in section 8, and show its status on the course card.
3. **Merge courses:**
   - 6 OOP courses → 1, with SOLID and Design Patterns as advanced units.
   - 10 AI courses → 4.
   - 45 Studio tracks → project tracks under their parent courses (section 5.9).
4. **Shorten courses.** 60–100 good lessons beat 104–201 lessons padded with generated cards. Remove generated lessons that don't pass the targets rather than keeping them for the count.
5. **Fix prerequisites.** Rust, Go and C++ should say "After one language". The Linux prerequisite must match reality.

---

## 7. The lesson standard (from Python 1–50)

Each 10-lesson chapter follows this pattern:

| Lesson | Activity |
|---|---|
| 1–2 | Learn: predict the output, run it, change one thing (real code) |
| 3 | Practice: fill in or modify |
| 4 | Debug: run a broken program, read the error, fix it |
| 5–6 | Write from an empty editor, checked against varied cases |
| 7 | Mixed review of skills from earlier chapters |
| 8 | Debug |
| 9 | Write |
| 10 | Chapter mini-project from an empty editor, at least 3 varied test cases (some hidden until submission) |

**Question rules**
- No term-matching cards in lessons (glossary drill only).
- At least 3 options, or a typed answer.
- Wrong options are real misconceptions, each with its own feedback.
- After a correct answer, explain *why*. After a wrong one, give a *hint*, never the answer.
- No question appears in more than 3 lessons.
- The objective is a "you can…" statement, never the title.
- No filler sentences in lesson intros.

**What "write code" means in each subject**

| Subject | Hands-on activity |
|---|---|
| Programming languages | Programs and functions checked by test cases |
| HTML / CSS | Pages checked by DOM, accessibility and computed-style checks |
| SQL | Queries checked against result tables |
| Shell | Commands checked by file-system state and output |
| Git | Operations checked by repository state |
| DevOps / containers / IaC | YAML, Dockerfiles and HCL checked by simulators |
| Hardware | Sketches running on a virtual board |
| Protocols | Frames composed and decoded |
| Regex | Patterns checked against example lists |
| Testing | Tests checked against prepared bugs (mutants) |
| AI usage | Prompts and skill files checked by evaluators |
| System design | Parameters checked by a simulator |

---

## 8. Quality gates

`course-quality-audit.cjs` checks each course against these targets:

| Target | Rule | Courses passing today |
|---|---|---:|
| `choiceOnly` | ≤10% of generated lessons are multiple choice only | 2 / 110 |
| `matching` | ≤20% of questions are term-matching cards | 1 / 110 |
| `reveals` | ≤5% of wrong-answer messages contain the answer | 68 / 110 |
| `twoOption` | ≤10% of questions have only two options | 72 / 110 |
| `maxRepeat` | No question appears in more than 3 lessons | 54 / 110 |
| `goalIsTitle` | Every objective differs from its title | 0 / 110 |
| `blankStart` | ≥10% of coding tasks start from an empty editor | 6 / 110 |
| `textDefects` | No doubled full stops or "module workshop" filler | 50 / 110 |

As each course is rebuilt, add it to a strict check in `npm test`, for example `node course-quality-audit.cjs --strict=py,js`, so it can't regress.

---

## 9. Roadmap

Sizes: S = about a day, M = several days, L = one to two weeks, XL = more.

| Phase | Work | Size | Why this order |
|---|---|---|---|
| **0. Quick fixes** | Section 10 bug list | S | Visible quality, no design needed |
| **1. Engine** | G1 attempt scoring and the hint-not-answer feedback split (P2, P3); stop generating matching cards (P1); `--strict` audit in `npm test` for rebuilt courses | M | Every course rebuild depends on these |
| **2. Core path** | Python 51–100; JavaScript 1–50; HTML; CSS; SQL | L each | Beginners start here |
| **3. Gamification** | G2 review queue, G3 daily goal and streak, G4 levels, G5 project stars, G8 achievements, XP rebalance | L | Can run alongside phase 2 |
| **4. Runtimes** | Shell simulator → Git (isomorphic-git) → CI/Docker/IaC simulators; Arduino/gpiozero/HAL shims with a virtual board; pandas on Pyodide for Data Analysis | XL | Unblocks ops, hardware and data courses |
| **5. Web and languages** | Frontend, React, Node, Backend, TypeScript, Testing; C#, C++, Java, Rust, Go, Lua, Ruby, PHP | XL | Second wave of learners |
| **6. Consolidation** | Merge OOP, AI and Studio (section 6); Beta labels; G6 island buildings run project code; G10 navigation | L | Simplifies the catalogue once content is ready |
| **7. Specialist courses** | CS foundations, data, graphics, hardware, ops courses using the phase 4 runtimes | XL | Last, because it is the largest |

Between phases, run a **playtest with 5 real beginners** (screen recording, think-aloud) on the courses just rebuilt. This is still the highest-value check and hasn't been done yet.

---

## 10. Quick fixes (phase 0)

1. **Doubled full stops in AI explanations.** Strip `..` from `unit.why` at `ai27.js:40` and `:73`, as `:42` and `:74` already do. Better: clean `ai-topics.json` at the source.
2. **Python expected-value preview.** At `study26.js:332`, use `pythonLiteral` from `python-values.js` instead of `JSON.stringify` for Python tasks (167 tasks show `true`/`null`).
3. **Remove the "Use the module workshop to practise X." filler** (`paths26.js:265`).
4. **Stop matching-card explanations repeating the prompt** (`paths26.js:162`, `:163`, `:188`; `ai27.js:33`, `:35`). Pass a real reason, or the lesson's teaching sentence.
5. **Objective equals title.** Generate a "you can…" objective from the unit goal and task (10,397 lessons).
6. **Remove adjacent duplicate questions** within a lesson's neighbours (for example, Next.js lessons 2 and 3).
7. **Checkpoint examples unrelated to their tasks** (16–28% of generated lessons). Use the first task's code as the example.
8. **Ambiguous distractors.** Reject a distractor whose only difference from the answer is an identifier name (for example, `key={row.id}` vs `key={person.id}`).
9. **Prerequisite text.** Rust, Go and C++ should say "After one language". Linux should not promise a terminal until the simulator exists.
10. **Studio Django "Define a model"** explains Python classes instead of Django models. Audit Studio explanations for generic text, or retire the generated Studio lessons as part of 5.9.

---

## 11. Brief for Codex

> Open `/Users/kavishchetty/Projects/ByteQuest` and read `COURSE_REVIEW.md`. Run `npm run audit:courses` to see the current numbers.
>
> 1. **Phase 0.** Fix every item in section 10. Add regression tests to `review-regressions.test.mjs`. Keep `npm test` passing. Commit.
> 2. **Phase 1.** Implement G1 attempt scoring and the feedback split (hint after a wrong answer, explanation after a correct one, never the answer in a wrong-answer message). Stop the generator producing the three matching-card templates in lesson content. Commit.
> 3. **Phase 2, starting with JavaScript 1–50.** Rebuild using the Python 1–50 pattern (`python-foundations.js` is the model) and the lesson standard in section 7. Add a simulated `prompt()` input with "Try my input". Add JavaScript to `--strict` in `npm test` once it passes every target in section 8. Then do Python 51–100, HTML, CSS and SQL the same way, one commit per course.
> 4. After each course, report its before/after audit row, test results, and a short browser walkthrough of one chapter project.
>
> Don't merge or delete courses (section 6) until asked.
