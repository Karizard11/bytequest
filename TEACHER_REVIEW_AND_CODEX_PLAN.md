# ByteQuest — Full Teacher Review, Codex Audit & Next-Phase Execution Plan

Reviewed 20 December 2026 against `main` at `4642867` (48 local commits after `57eadfb`, comparing against [COURSE_REVIEW.md](COURSE_REVIEW.md), [CODEX_HANDOFF.md](CODEX_HANDOFF.md), [COURSE_PROGRESS.md](COURSE_PROGRESS.md), [COURSE_ROADMAP.md](COURSE_ROADMAP.md), and [COURSE_SEQUENCE.md](COURSE_SEQUENCE.md)).

This document has two jobs:
1. **Honest audit of Codex's work** against Claude's original review — separating genuine engineering wins from areas where automated metric-chasing hurt beginner readability and real pedagogy.
2. **A concrete, prioritized, teacher-first blueprint for Codex** to fix beginner wording, eliminate factory-stamped lessons, complete the unfinished UX/gamification work, repair hidden bugs, and add the missing Computer Science & Software Engineering courses needed to take someone from absolute zero to real software developer.

---

## 1. Executive Scorecard — How Codex Did

Codex executed an impressive amount of genuine engineering in 48 commits, moving the course audit from **0/110** to **110/110** while adding real offline simulators and an entire Playwright + native compiler test harness.

However, reading the **actual lessons learners see on screen** reveals a sharp **two-tier split**:

- **Tier 1 (Genuine Wins — ~11 courses + Core Engine):** Hand-authored foundations for Python 1–100, JavaScript 1–50, HTML 1–100, CSS 1–100, SQL 1–100, Linux 1–104, Git 1–104, and the DevOps/Docker/IaC/SRE simulators; plus G1–G5/G8/G9 learning rewards, Repair Dock, Project Relay, and real bug fixes from `CODEX_HANDOFF.md`.
- **Tier 2 (The 110/110 Illusion — ~99 courses + Python 101–201 + JS 51–200):** To clear all 8 structural gates across all 110 paths, Codex built parametric **"4-item permutation factories"** (`series-python.js`, `workshop-*.js`, `studio-*.js`) that stamp out 10-lesson chapters by asking learners to return 1, 2, 3, or 4 outputs inside `solve(x)` or `println(...)` while repeating the exact same wall-of-text brief and explanation in every lesson.

### Audit Against Claude's `COURSE_REVIEW.md`

| Claude Item | Status | Reality Check (Verified in Source) |
|---|---|---|
| **Phase 0 (10 quick fixes)** | **Mostly Done (8/10)** | Fixed doubled full stops, Python literal formatting, "module workshop" filler, adjacent duplicates, `goal === title`, Rust/Go/C++ prereqs. **Missed/Regressed:** `workai` L10 still has Claude's explicitly flagged absurd example (`"Add five ticket prices with a calculator."`); 22 robotic meta-goals remain (`"You can explain how the example in..."`). |
| **P1–P3 (Engine: attempt scoring, hints, no matching cards)** | **Done (with UX flaw)** | `learning.js` and `choice-feedback.js` work well. **Flaw:** In `study26.js`, `Hint` silently cuts XP to 50% (hover tooltip only — invisible on mobile/keyboard), and in **3,400 tasks** clicking `Hint` just parrots `lead`! |
| **P4 (Write from scratch)** | **Done structurally, mixed quality** | Great in Core 5 + Linux/Git/Ops. In 43 other courses, "blank start" means typing `def solve(x): return [a, b, c, d]` from an empty box. |
| **P5 (Real tools in specialist courses)** | **Major Win (Ops/SQL/HTML/CSS/Data), Partial elsewhere** | Built real in-browser Linux shell, Git engine, DevOps/Docker/IaC/SRE simulators, Pyodide pandas for Data Analysis, and per-tick Arduino/Pi/STM32/I2C/RS-485/Modbus simulators. **Still missing:** Django/Flask/FastAPI/Spring/Kotlin/Swift/Dart/Next.js still run generic `solve(x)` or `Trip(seats, fare)` expression subsets; Network+ lacks topology/packet labs; Lua/Game Design aren't wired to Level Studio. |
| **P6 (Studio tracks identical templates)** | **Replaced one template with another** | Matching cards are gone, replaced by 100-lesson `solve(x)` / `Trip` expression permutations where `lead`, `hint`, and `why` repeat word-for-word across all 10 lessons of a chapter. |
| **P7 & Sec 6 (Catalogue bloat, Beta labels, merges)** | **Not Done (Deferred)** | Still 110 flat courses with zero Core vs Beta/Experimental visual hierarchy, unmerged OOP (6 courses), AI (10 courses), and Studio (45 tracks). *(Codex followed Claude's note not to delete/merge without approval — this doc provides the explicit approval and tiering plan.)* |
| **P8 & `CODEX_HANDOFF` Bug 10 (Brittle regexes)** | **Partial** | Fixed Python regexes in `basics.js`, **missed JavaScript brittle regexes** in `basics.js:96, 104, 116, 120` (e.g., `bag\.push\(['"]gem[\s\S]*bag\.length`, `if\s*\(score\s*>=\s*5[\s\S]*else`). |
| **G1–G5, G8, G9 (Scoring, Repair Dock, Streaks, Levels, Stars, Badges, Recaps)** | **Done** | Solid implementation in `learning.js`, `rewards.js`, `rewards-ui.js`. XP rebalancing works. |
| **G6 (Island = mastery map running learner code)** | **Not Done** | `study26.js:814` already saves `v.deployed["chapter_"+key]`, but `bay.js` still runs its separate 10-site campaign and only lights passive `+1 coin` beacons. |
| **G10 (Simplified navigation / fewer destinations)** | **Not Done** | Top bar still has duplicate Island (`ByteQuest` + `Island`), confusing `Level map` label for Arcade, `Extras` drawer with 5 side apps, and 23 separate views in `voyage.js`. |
| **Core 5 Rebuilds (Sec 5.1)** | **4.5 / 5 Done** | Python 1–100, HTML 1–100, CSS 1–100, SQL 1–100 are genuinely strong. **Gaps:** Python 101–201 was NOT turned into 5–6 larger projects (still old case/meta-goal templates); **JavaScript 51–200 fell off a cliff** into `solve(x)` array puzzles with zero DOM projects AND uses `reduce()` in L56/59/60 before L61 teaches `reduce()`. |

---

## 2. Quantitative Audit of New & Remaining Defects (All 12,369 Lessons)

Measured programmatically across all 110 main paths (`paths26.js` → `plan()`):

| Defect | Measured Count | Why It Hurts Beginners |
|---|---:|---|
| **Post-success `why` copy-pasted verbatim from `lead`** | **9,381 tasks** | After solving a task, the learner gets zero explanation of *why* their solution worked — just the exact sentence they already read at the top. |
| **Lesson Goal is an unformatted wall of text (>260 chars)** | **6,530 lessons** (106 courses) | Beginners hit a 60–100 word dense spec block with inline code, constraints, and numbered lists jammed into one paragraph (`data`, `arduino`, `studio1–45`). |
| **Clicking `Hint` repeats `lead` verbatim** | **3,400 tasks** | The learner pays a 50% XP penalty to re-read text already visible on screen. |
| **`solve(x)` 4-item permutation factory tasks** | **3,369 tasks** (34% of all code tasks, 43 courses) | Instead of practicing the actual subject (Django views, Stacks, Debugging, JS DOM), learners compute 1, 2, 3, or 4 expressions inside `def solve(x): return [...]`. |
| **Entire 10-lesson chapter repeats one identical `lead`** | **931 chapters** | Every lesson in a chapter opens with the exact same explanation paragraph, making lessons feel robotic and interchangeable. |
| **Lowercase lesson titles** | **351 lessons** (14 courses) | Titles like `current state`, `sorted unique site names`, `LED on when pressed` look unfinished and machine-generated. |
| **Robotic meta-objectives** | **22 lessons** (6 courses) | e.g., Python L104: `"You can explain how the example in 'Read a file before it closes' contributes to 'Python in practice'..."` |
| **Workshops (`study26.js`) missing `feedbackCoach`** | **10,879 lessons** (88% of game) | Legacy lessons (12%) give `Yours` vs `Goal` character diff, case/typo hints, editor line highlights, and `Go to line N`. Workshops (88%) dump raw error strings into plain text! |
| **Workshops (`study26.js`) missing `Guide` / glossary button** | **10,879 lessons** (88% of game) | `How to play` tells beginners *"Use Guide to look up new words"*, yet the `Guide` button disappears the moment they reach Lesson 4! |
| **Coding answers requiring constructs NEVER taught in prior/current lessons** | **43+ courses** (verified below) | Same root bug as Python L17, except inside coding exercises and non-Python predictions — learners are asked to write `git switch`, `git merge-base`, `reduce()`, `text-decoration-style`, `z-index`, `setItem`, `ipairs`, `range` before those are ever shown! |
| **Raw JSON objects dumped into `Prediction.txt` prompts** | **974 predictions** (17 courses) | Including `js` and Beginner `studio2` (Terminal L1 dumps `{"files":{"app/.version":"3.10\n",...}}` straight onto a beginner's screen!). |

---

## 2B. Teaching-Order & Prerequisite Audit Across All Other Courses

Codex's `COURSE_SEQUENCE.md` pass cleaned up prediction prompts in the Core 5 (`py`, `js`, `sql`, `linux`, `gitops101` now have 0 unseen constructs in their prediction prompts) and added a Python AST check (`basics-check.py`). **However, walking lessons 1 → N across all other courses reveals widespread teaching-order violations in both coding tasks and non-Python predictions — the exact same class of bug as Python Lesson 17.**

### Verified Teaching-Order Gaps by Course

| Course | Lessons | What the Lesson Requires vs. What Was Actually Taught |
|---|---|---|
| **Git (`gitops101`)** | **L2, L23, L25, L26, L30, L36** | **L2** shows `git status` as the example, then requires `git status --short` without ever showing `--short`. **L23** shows `git show main:route.txt`, then requires `git switch main` (never taught). **L25** shows `git log --oneline topic`, then requires `git merge-base main topic` (never taught). **L26** requires `git merge` without introducing its syntax first. |
| **Studio 3 — Git & Collaboration** *(labeled Beginner!)* | **21 lessons (L2, L3, L5, L7, L9, L10…)** | **L2** asks a beginner to create a branch (`git branch intake`) while the example only shows `git status --short`. **L3** requires `git switch intake` and `echo Open > note.txt` without teaching either. **L5** requires `git add` and `git commit -m` without ever teaching them in L1–L5! |
| **JavaScript (`js`)** | **L55, L56, L59, L60, L66, L68, L116, L123** | **L55** uses `.flatMap(...)` (never taught). **L56, L59, L60** require `.reduce(...)` **before L61 ("Reduce with a seed") teaches `reduce`!** **L66** uses optional chaining `?.` and **L68** uses `.slice(...)` before either is introduced. |
| **CSS (`css`)** | **L58, L95, L97, L104, L106** | **L58** requires `text-decoration-style: double;` while its worked example only shows `font-weight: 700;`. **L95** requires `z-index: 1;` while its worked example omits `z-index` (never taught in L1–95). **L104** uses CSS custom properties (`--ink`) without introducing custom-property syntax first. |
| **Go / Lua / Ruby** | **L56** (each) | **Go L56** requires `range` before teaching `range`; **Lua L56** requires `ipairs` before teaching `ipairs`; **Ruby L56** requires `do ... end` blocks before teaching `do`. |
| **C++ / Java / Rust** *(Predictions!)* | **C++ L128–129, Java L102, Rust L114** | Predictions directly test `public` / `std::map` (C++), `null` (Java), and `enum` (Rust) before those constructs appear in prior teaching. |
| **TypeScript (`ts`)** | **L16, L18, L28, L48** | **L18** requires `x[0]?.name ?? null` without ever teaching optional chaining (`?.`) or nullish coalescing (`??`). **L48** requires `new Set(...)` without teaching `Set`. |
| **Studio 1 — Debugging for Beginners** *(labeled Beginner!)* | **L1, L25, L43, L53, L55** | **L1** drops `def solve(x): p,s=x[0]` (functions, nested lists, tuple unpacking) with zero intro. **L25** requires `zip`/`sum`, **L43** requires `range`, **L55** requires `set` — none taught earlier in the track. |
| **Studio 2 — Terminal & Dev Tools** *(labeled Beginner!)* | **L1, L21** | **L1** dumps raw escaped JSON (`{"files":{"app/.version":"3.10\n",...}}`) into a beginner's prediction prompt and shows `whoami` as the only example when the task asks for `pwd`. **L21** shows `tail -n 2` when the task requires `head -n 1`. |
| **Studio 6 — PostgreSQL** | **L83, L85, L86, L87** | Requires SQL `JOIN` across four lessons without ever teaching or showing `JOIN` in L1–L87. |
| **Studio 27 — Browser APIs** | **L31, L41** | **L31** asks learners to persist `field.value` via `storage.setItem("port", ...)` while the worked example only writes to `out.textContent` and **never mentions `setItem`**. |
| **Data Structures (`ds`) & Algorithms (`algo`)** | **DS L18, L20, L26, L58; Algo L16, L36, L58** | Require `enumerate`, `str.join`, `dict.items`, `min(..., key=lambda ...)`, and `dict.fromkeys` without showing those idioms first. |
| **AI Systems (`trainai`, `llmai`, `agentai`, `evalai`)** | **21 lessons combined** | Tasks require `map`, `max`, `set.intersection`, `.items()`, `.join()`, `.strip()` without introducing them in worked examples. |

### Why This Happened (Root Cause to Fix Permanently)
1. **Worked examples intentionally avoid showing the exact solution — and accidentally omit the *new syntax* too!** For example, `gitops101` L25 wanted learners to discover `git merge-base`, so it put `git log --oneline` in the worked example — leaving the learner with no way to know the command name `git merge-base` exists!
   - **Rule:** A worked example MUST use the **exact same new command/property/method/operator** as the task, applied to a **different file, table, variable, or value**! (e.g., L25's example should show `git merge-base release feature`, then ask the learner for `git merge-base main topic`.)
2. **Only Python's recall prompts had an AST prerequisite check (`basics-check.py`).** Every other language, every coding task answer, and all non-Python predictions went unchecked!
   - **Fix:** Build a **multi-language Teaching-Order Sequence Checker (`sequence-audit.cjs`)** covering Python, JS/TS/React, HTML, CSS, SQL, Linux/Shell, Git, C#, C++, Java, Rust, Go, Lua, Ruby, and PHP — checking **both** predictions AND coding reference solutions against all tokens/commands/properties/clauses taught in prior lessons + the current lesson's guide/example!
3. **Raw JSON fixture dumps in `Prediction.txt` (974 prompts across 17 courses):** Format simulated files/state/inputs into clean human-readable mini tables or bulleted file blocks (`app/.version` → `3.10`) instead of `JSON.stringify(fixture)`.

### Concrete Examples of Broken Pedagogy Found by Reading Actual Lessons

1. **`studio1` ("Debugging for beginners" — labeled Beginner!):**
   - Lesson 1 drops `def solve(x): p,s=x[0]` (functions, nested lists, AND tuple unpacking — none explained!) onto a beginner.
   - Lessons 1, 2, 4, and 10 NEVER ask the learner to find or fix a bug. Lesson 1 returns `p`, Lesson 2 returns `s`, Lesson 4 returns `[p, s]`, Lesson 10 returns `[p, s, 0<=p<=s, 0<p<=s]`.
2. **`js` Lessons 54–60 (right after the great JS 1–50 rebuild):**
   - Immediately degenerates into 7 consecutive `Fair play audit` lessons permuting 4 array expressions (`valid scores`, `positions of rejected scores`, `sum of valid scores`, `repeated valid scores`) inside `function solve(x)`.
   - Uses `x.flatMap(...)` in L55 and `x.reduce(...)` in L56/59/60 **before Lesson 61 teaches `reduce` and Lesson 62 teaches `Set`!**
3. **`studio15` (Django) & `studio42` (Kotlin):**
   - Django L1–10 never write a Django view, `urls.py`, or model — learners write plain Python `x['path'].lstrip('/')` returning a 4-item list.
   - Kotlin L1–10 ("Define a property") never lets learners define a property — learners write 1 to 4 `println(trip.seats ...)` arithmetic lines against a hidden `Trip(seats, fare)` object, under a 94-word Goal wall of text.
4. **Cross-language copy-paste (`rust` L10 vs `cs` L10, plus `cpp`, `java`, `go`, `lua`, `ruby`, `php`):**
   - Both Rust L10 ("Rover launch log") and C# L10 ("Beacon status line") are literally the same problem (`n + m`, `2 * (n + m)`, `n + m + k`) with nouns swapped and jargon like *"The lab adds the supplied declaration before each run."*
5. **`ds` (Data Structures) L10:**
   - Instead of implementing stack operations (`push`/`pop`/`peek`), the reference answer is a clever Python slice one-liner: `return [x[-1], x[:-2], x[:-3:-1]]`.
6. **`workai` L10:**
   - Still displays `Example: "Add five ticket prices with a calculator."` above a task asking to write a passenger update under 100 characters.
7. **Broken/incomplete navigation & onboarding details:**
   - `academy.js:252-271` (`Learning paths` modal): omits Linux/Git/DevOps, Data Science/ML, and AI paths — and line 271 indexes `courses[+b.dataset.visit]` instead of `library[+b.dataset.visit]`, which breaks for any course with `ci >= 49`.
   - `first-steps.js`: has no interactive `First steps` toy for beginner courses **SQL**, **CSS**, **Linux**, or **Git**, while Java (`"The game supplies the main method"`) and PHP (`"The editor supplies the PHP opening tag"`) use unexplained jargon on Screen 1.
   - `academy.js:368` (`How to play`): explains XP rounding math (*"A missed prediction, a missed choice or a hint earns half credit for that task, rounded to whole XP. Workshops average the scores..."*) instead of welcoming a brand-new learner.

---

## 3. Beginner Writing & Pedagogy Style Guide (Mandatory for All Future Edits)

Codex is strong at engineering and test harnesses, but its default lesson prose reads like a **formal test specification**, not a **patient human teacher**. Apply these eight rules to every lesson, hint, error message, and UI string going forward.

### Rule 1 — Speak Human, Never Spec-Sheet
Replace lab/compiler jargon with plain everyday English. Explain *what is happening* before naming the syntax.

| Avoid (Current ByteQuest Copy) | Write Instead (Beginner-Friendly) |
|---|---|
| *"The lab adds the supplied declaration before each run. Write only the statements that display these results in order..."* (C# L10, Rust L10) | *"ByteQuest already sets two numbers for you: `n` (pulses sent) and `m` (pulses missed). Print three lines using them..."* |
| *"x is a temporary CSV path. Inspect the file below. d includes every row. v keeps observed values in day order. Return plain numbers or lists. Setup you can use in solve(x) import pandas as pd..."* (Data Analysis L4) | **What you have:** A CSV file of sensor readings at path `x`.<br>**Starter setup:** Load it with `d = pd.read_csv(x)`.<br>**Your task:** Return an alphabetical list of the unique station names in `d.site`. |
| *"Your code runs once per simulated tick. Each row gives milliseconds, button (1 = pressed), raw reading (0–1023) and previous button. Read with millis()... Set these outputs LED on when pressed"* (Arduino L4) | **How the board works:** Your code runs repeatedly in tiny steps ("ticks"). Each tick, `digitalRead(2)` gives `1` when the button is held down and `0` when released.<br>**Your task:** Turn LED pin `13` on (`1`) whenever the button is pressed, and off (`0`) when released. |
| *"A missed prediction, a missed choice or a hint earns half credit for that task, rounded to whole XP. Workshops average the scores across their tasks. Revealing a solution earns one fifth."* (`How to play`) | *"You earn full XP when you solve a task yourself — and trying wrong code while debugging never costs you XP! Hints are always there if you get stuck."* *(Move exact XP weights to a collapsible "How XP works" note on the Progress screen.)* |
| *"The game supplies the main method that starts the program."* (`first-steps.js` Java) | *"In a full Java file, your code sits inside a starting block called `main`. For now, ByteQuest sets that up behind the scenes so you can focus on one line at a time."* |

### Rule 2 — Structure Every Task Brief into Scannable Parts
Never dump >200 characters into a single Goal paragraph. Support structured brief rendering in `study26.js` (or clean newline/bullet formatting with `<code>` spans):
1. **Context (1 short sentence):** Why this matters or what real thing you are building.
2. **Inputs / What's already given (1 short line, if any):** Plain names and examples.
3. **Your task (numbered bullets if >1 step):** Clear, active verbs (*Print*, *Return*, *Add*, *Fix*).
4. **Watch out for (optional 1-line edge-case tip):** e.g., *"Keep spaces inside names."*

### Rule 3 — Teach With the Three-Beat Arc (Never Repeat `lead` in `hint` or `why`)
Every workshop lesson MUST have **three distinct pieces of text**:
1. **`lead` / `guide.idea` (Before coding):** Plain-English mental model + why this concept exists + a *different* worked example.
2. **`hint` (When stuck):** A diagnostic question or pointer toward the exact step the learner likely missed — **never** a copy of `lead`, and **never** giving away the full answer.
   - Support **two non-spoiler hint levels** before **Show solution**:
     - **Nudge (free, no XP penalty!):** Points out *where* to look or reminds them of the syntax shape.
     - **Guided hint (half credit, clearly labeled before clicking):** Explains the exact logic step or shows a partial scaffold.
     - **Show solution (clearly labeled "Guided credit"):** Shows a working solution + explains it line by line.
3. **`why` (After passing):** Celebrates *what they just proved* and connects it to the next idea or edge case — **never** identical to `lead`!

### Rule 4 — Explain Every New Technical Term on First Contact
Never assume a beginner knows what `string`, `variable`, `index`, `boolean`, `argument`, `parameter`, `return`, `tuple`, `unpacking`, `syntax`, `stdout`, `exit code`, `commit`, `branch`, `DOM`, `selector`, `primary key`, or `endpoint` means.
- Bring the **`Guide` (vocabulary + syntax reference) button** into `study26.js` so it is available in **100% of lessons**, not just 12%.
- Expand `references()` in `academy.js` / `glossary.js` so every core course (Python, JS, HTML, CSS, SQL, Linux, Git, CS0, Web/HTTP, Security) has plain-English definitions with 1-line analogies and mini examples.

### Rule 5 — Make Errors Teach (Port `feedbackCoach` to `study26.js`)
A beginner learns the most at the exact moment their code fails. Right now, `study26.js` strips away the helpful coach that `academy.js` uses on Lessons 1–3.
- Extract `feedbackCoach` into a shared module used by **both** `academy.js` and `study26.js`.
- Every failed run in `study26.js` should show:
  1. **Visual `Yours` vs `Goal` character/line diff** when output doesn't match (highlighting capitalization, extra spaces, missing newline).
  2. **Case-typo detection** (`total` vs `Total`), **unquoted string detection** (`print(Welcome)`), **missing return vs `print()` detection**, **off-by-one index hint**, **unclosed quote/bracket hint**.
  3. **Editor line highlight + `Go to line N` button**.
  4. **Collapsible `Runner message`** so scary tracebacks stay inspectable without overwhelming beginners.

### Rule 6 — Never Test Unseen Syntax or Concepts (Strict Prerequisite Order)
Codex's `sequence.test.cjs` was a great start — strengthen it:
- Check **coding task reference solutions** (not just predictions!) against the concepts taught in prior lessons (this would have caught JS L55 using `flatMap` and JS L56/59/60 using `reduce` before L61 teaches `reduce`, and `studio1` L1 using tuple unpacking `p,s=x[0]` before explaining it).
- Every lesson's worked example must demonstrate **every new syntax feature** needed for the task (using different names/values).

### Rule 7 — Title Case & Authentic Lesson Titles
- Every lesson title across all 110+ courses MUST start with a capital letter, be concise (2–7 words), and describe the learner's action or build (e.g., *"Read the top of a stack"*, *"List unique sensor stations"*, *"Turn on an LED when pressed"* — never `current state`, `sorted unique site names`, or `Explore · Find the smallest failure · size of the first party`).

### Rule 8 — Honest "How This Works on Your Computer" Bridges
Whenever a browser lab simplifies real-world tooling (e.g., Skulpt vs CPython, simulated `prompt()`, hidden `main()` in Java/C#/C++, in-memory Linux/Git, simulated AI assistant), include a consistent, reassuring **"In the real world"** collapsible note explaining the 1–2 differences so learners transition smoothly to VS Code / terminal later.

---

## 4. Catalogue Restructure, Course Quality Tiers & Consolidation

Right now, a beginner opens **Course library** and faces **65 Academy courses + 45 Studio project tracks = 110 undifferentiated items** with no clue which ones are gold-standard beginner courses and which ones are experimental expression drills.

### 4.1 Add Explicit Quality Badges & Featured Core Route (No Silent Deletion)
Introduce a clear `tier` field on every course (`"core"`, `"guided"`, `"beta"` / `"computer"`):

1. **Recommended Core Path (Featured shelf at the top of Courses):**
   - **Computing Foundations (NEW — CS0)** → **Python** → **Git & Terminal (Linux + Git)** → **HTML & CSS** → **JavaScript** → **SQL** → **How the Internet & Web Work (NEW)** → **Security Basics (NEW)**.
   - Show a clean step-by-step roadmap card ("Start here if you're brand new") with estimated chapter time and clear "What you'll build" previews.
2. **Tier Badges on Course Cards:**
   - **Core / Verified**: Hand-authored interactive lessons, real offline runtime, full `feedbackCoach`, zero `solve(x)` factory padding.
   - **Interactive Lab**: Real or simulated runtime with authentic tasks (Linux, Git, DevOps, Docker/K8s, IaC, SRE, HTML, CSS, SQL, Python 1–100, JS 1–50).
   - **Practice Preview (Beta)** / **Build on Your Computer**: Honestly label courses that still rely on expression subsets or require exporting to a local toolchain (`.NET`, `Spring Boot`, `PyTorch`, `Unreal Engine C++`, `Kotlin`, `Swift`, `Dart`, etc.).

### 4.2 Approved Catalogue Consolidations (Cleaner Discovery, Preserve Save Compatibility)
To fix Claude's P7 without breaking existing saved progress (`v.wins`, `v.notes`, URL deep-links):
- Keep old course IDs readable in save migration/URLs, while simplifying the **visible Course Library**:
  1. **OOP (6 courses → 1 course with language switcher + SOLID/Patterns as advanced units):** Merge `oop`, `objpy`, `objjava`, `objjs`, `objcs`, `objcpp` into one unified **Object-Oriented Programming** entry in the library (Codex already built the language dropdown in `study26.js:244` — now fold the 5 duplicate library cards into it!).
  2. **AI (10 courses → 4 focused courses):**
     - *Using AI Everyday* (`workai` + `promptai` + `vibeai`)
     - *Engineering with AI* (`engai` + review/testing AI code)
     - *Building AI Apps & Agents* (`ragai` + `agentai` + `skillai`)
     - *How AI & Language Models Work* (`trainai` + `llmai` + `evalai`)
  3. **Duplicate Studio Tracks (45 tracks → attached under parent courses, not a separate hidden 45-card maze):**
     - Merge duplicate tracks (`studio2` Terminal → `linux`, `studio3` Git → `gitops101`, `studio40` Go → `go`, `studio41` Rust → `rust`, `studio45` PHP → `php`, `studio10` Solar → `solar`, `studio13` Testing & Delivery → `devops`).
     - Turn remaining Studio tracks into **focused 10-project tracks** (10 real chapter builds instead of 100 padded permutation lessons!) displayed on their parent course's outline and in the **Projects** tab, clearly badged either **In-Browser Project** or **Build on Your Computer (ZIP + Tests)**.
  4. **Fix `Learning paths` modal (`academy.js:252-271`):**
     - Switch `courses[+b.dataset.visit]` → `library[+b.dataset.visit]`.
     - Add tracks for **Complete Beginner (Zero to Developer)**, **DevOps & Cloud**, **Data & AI**, and **Computer Science Foundations**.

---

## 5. Missing Computer Science & Software Development Courses

ByteQuest currently has 110 courses covering programming languages, web frameworks, DevOps, hardware buses, and AI — **yet it is missing the foundational Computer Science and real-world Software Engineering courses that explain *why* computers, the internet, security, and local dev tools work the way they do.**

Without these, beginners memorize syntax without building a complete mental model of software engineering.

### Priority 1 — Essential Missing Courses (Build First)

#### 1. `cs0` — **How Computers Work (Computing Foundations)**
- **Who it's for:** Complete beginners (`No experience needed` — optional Chapter 0 before Python, or taken alongside Python).
- **Why it's needed:** Beginners constantly ask *"What is a bit? Why does `0.1 + 0.2 !== 0.3`? What's RAM vs storage? What does 'compile' mean? Why do files have extensions?"*
- **6–8 Chapters (60–80 lessons, 100% interactive offline browser labs):**
  1. **Bits, Bytes & Binary:** Interactive bit-flip switches (build numbers 0–255, see binary & hex live).
  2. **How Text, Color & Images Are Stored:** Interactive ASCII/UTF-8 encoder, RGB hex color mixer, tiny 8×8 pixel bitmap editor.
  3. **Numbers, Precision & Overflow:** Why `u8` stops at 255, negative numbers (two's complement intuition), why `0.1 + 0.2` has rounding error in floating point.
  4. **Logic Gates & Simple Circuits:** Interactive AND / OR / NOT / XOR gate puzzles → build a 1-bit half-adder in browser!
  5. **Inside the CPU & Memory:** Visual fetch-decode-execute toy computer (registers, RAM addresses, program counter, stack vs heap).
  6. **Operating Systems, Files & Processes:** Folders/paths, permissions, processes running together, why programs crash or freeze.
  7. **From Source Code to Running Program:** Interpreters (Python/JS) vs Compilers (C++/Rust/Go) vs Bytecode (Java/C#), syntax vs runtime vs logic errors.
  8. **Mini-Capstone:** Trace and debug a miniature 8-instruction visual computer + decode a mystery binary/UTF-8/RGB packet.

#### 2. `webnet` — **How the Internet & Web Work (HTTP, DNS, APIs & Auth)**
- **Who it's for:** After HTML & basic JS/Python (bridges the massive gap between Frontend and Backend; `netplus` is hardware/subnetting exam prep, not web dev!).
- **6–8 Chapters (60–80 lessons, interactive simulated network inspector & request builder):**
  1. **URLs, Domains & DNS:** Anatomy of a URL, interactive DNS lookup trace (browser cache → resolver → IP address).
  2. **Clients, Servers & Packets:** Request/response lifecycle, latency vs bandwidth, ports (`80`, `443`, `3000`, `5432`).
  3. **HTTP Methods & Status Codes:** `GET`, `POST`, `PUT`, `PATCH`, `DELETE`; reading `200`, `201`, `204`, `301`, `400`, `401`, `403`, `404`, `409`, `422`, `429`, `500` in real scenarios.
  4. **Headers, JSON & Content Negotiation:** `Content-Type`, `Accept`, `Cache-Control`, `Authorization`, query params vs path params vs request body.
  5. **Cookies, Sessions, Tokens & Auth:** How "Stay logged in" works, cookies vs `localStorage`, session IDs vs JWTs (inspect & verify a simulated JWT), OAuth mental model.
  6. **HTTPS, TLS & Certificates:** Symmetric vs asymmetric encryption intuition, why the padlock matters, man-in-the-middle intuition.
  7. **CORS, Caching & Real-Time Web:** Why browsers block cross-origin requests (and how to fix CORS safely), ETags/CDN caching, polling vs WebSockets vs SSE.
  8. **Mini-Capstone:** Diagnose 5 broken simulated web app requests in a mock DevTools Network tab (wrong method, missing header, CORS error, expired token, stale cache).

#### 3. `security` — **Secure Coding & App Security Basics**
- **Who it's for:** After Python/JS + SQL/HTML (`Every software developer needs this` — currently 0 security courses in 110!).
- **6 Chapters (60 lessons, safe offline sandboxes using sql.js + iframe + JS/Python):**
  1. **Trust No Input (Validation & Allowlists):** Server-side vs client-side validation, boundary checks, rejecting malformed payloads.
  2. **SQL Injection (Live in `sql.js`!):** See how string concatenation `'SELECT ... ' + userInput` leaks every row, then fix it with parameterized queries (`?`).
  3. **Cross-Site Scripting / XSS (Live in sandboxed iframe!):** See why `innerHTML` with user text runs scripts, then fix it with `textContent` / escaping / CSP.
  4. **Passwords, Hashing & Secrets:** Why plaintext and plain MD5/SHA fail, salts & slow hashing intuition, never committing API keys (`.env` + `.gitignore`).
  5. **Authentication vs Authorization (IDOR & Broken Access Control):** Catching `/orders/1042` belonging to another user, role checks, CSRF protection.
  6. **Safe Dependencies & Threat Modeling:** Reading security advisories, least privilege, logging without leaking PII/tokens.

#### 4. `discrete` — **Logic & Math for Programmers**
- **Who it's for:** After Python or JS Ch 3 (demystifies the math behind loops, conditions, databases, and algorithms — zero dry proofs, 100% executable code & interactive truth tables!).
- **6 Chapters (60 lessons):**
  1. **Boolean Logic & Truth Tables:** `AND`, `OR`, `NOT`, `XOR`, short-circuiting, De Morgan's Laws (`!(a && b) === !a || !b`) applied to real `if` refactors.
  2. **Sets & Relations (The Math Behind SQL & Deduplication):** Union, intersection, difference, subsets, Cartesian products (why a missing SQL `JOIN ON` explodes row counts!).
  3. **Modular Arithmetic & Wraparound:** Clock math (`%`), pagination math (`ceil(total / pageSize)`), cyclic buffers, leap years & time zones.
  4. **Counting, Combinations & Growth:** Why password length matters exponentially, nested loops ($n^2$), halving search space ($\log_2 n$) — interactive growth comparator!
  5. **Graphs, Trees & State Machines:** Nodes, edges, directed vs undirected, cycles, modeling menus/maps/dependencies/game states.
  6. **Recursion & Induction Intuition:** Base case, recursive step, call stack trace, when to use a loop vs recursion.

### Priority 2 — Completing the Real-World Software Developer Journey

#### 5. `localdev` — **From Browser to Real Computer (Developer Workflow)**
- **Why it's needed:** ByteQuest runs in a browser sandbox, which is amazing for starting — but beginners freeze when they open their own laptop for the first time!
- **4–5 Chapters (40–50 lessons):**
  1. Files, folders, hidden files (`.gitignore`, `.env`), absolute vs relative paths, and `PATH`.
  2. Installing runtimes, package managers & isolated environments (`venv`/`pip`, `npm`/`package.json` & lockfiles).
  3. Reading real documentation, official error tracebacks, and searching effectively without copy-paste blindness.
  4. Editor & debugging workflow (breakpoints, step over/into, watch variables, linters/formatters).
  5. Real GitHub workflow: cloning, branching, writing clear commits, opening a Pull Request, responding to code review.

#### 6. `os` — **Operating Systems & Concurrency Essentials**
- Processes vs threads, memory layout (stack, heap, garbage collection vs manual ownership), file descriptors, race conditions & locks (interactive thread-interleaving simulator showing how two threads corrupt a shared counter!), deadlocks, event loop vs thread pool.

#### 7. `langbuild` — **How Programming Languages Work (Build a Mini-Interpreter)**
- Capstone CS course (after Python or JS + Data Structures): tokenize math/mini-code → parse into a tiny AST → evaluate expressions & variables → add `if` and functions. Builds deep confidence across *every* language.

---

## 6. Deep Course-Specific Fixes Needed Inside Existing Courses

Even before adding new courses, fix these high-impact weaknesses in the courses beginners actually play first:

### 6.1 Core Path Fixes (Highest Priority)
1. **JavaScript 51–200 (Currently broken cliff after L50!):**
   - Replace `workshop-web.js` `solve(x)` array-permutation chapters in **JS 51–100** with real **Browser DOM & Async Web App** chapters (as Claude originally requested in `COURSE_REVIEW.md` 5.1):
     - Ch 6 (51–60): Querying & updating the DOM (`querySelector`, `textContent`, classes, attributes).
     - Ch 7 (61–70): Events & forms (`addEventListener`, `preventDefault`, input validation, keyboard shortcuts).
     - Ch 8 (71–80): State, rendering lists, event delegation, `localStorage` persistence.
     - Ch 9 (81–90): `fetch` against offline fixtures, loading/error/empty states, `async`/`await`, `try`/`catch`.
     - Ch 10 (91–100): Scope, closures, modules (`export`/`import`), and a real interactive multi-feature mini-app capstone.
   - Immediately fix the prerequisite break where JS L55/56/59/60 use `flatMap` and `reduce` before L61 teaches `reduce`.
   - Fix brittle regexes in `basics.js` JavaScript lessons (`basics.js:96, 104, 116, 120`).
2. **Python 101–201:**
   - Replace the remaining mechanical meta-goals (e.g., L104) and `solve(x)` exercises with **6 progressively less-scaffolded real projects** (using Pyodide): CLI task manager with file persistence, CSV/JSON data cleaner, text analyzer/mini search engine, class-based simulation with `pytest`-style tests, error-resilient parser with custom exceptions, and a capstone mini-app.
3. **HTML, CSS, SQL, Linux, Git (1–100):**
   - These 5 courses have great structure and real simulators, **but their wording needs a teacher pass**:
     - Eliminate `why === lead` and `hint.includes(lead)` across all 5 courses (every task gets a distinct hint and distinct post-success takeaway).
     - Add `first-steps.js` interactive toys for **CSS**, **SQL**, **Linux**, and **Git**.
     - In SQL, add a chapter/workshop on `INDEX` + `EXPLAIN QUERY PLAN` and CTEs (`WITH`).
     - In HTML & CSS, add a multi-section responsive page project with CSS custom properties (`--var`) and accessible interactive controls.
4. **C#, Java, C++, Rust, Go, Lua, Ruby, PHP:**
   - Stop sharing the identical `n + m`, `2*(n+m)`, `n+m+k` arithmetic template across languages (e.g., Rust L10 = C# L10). Give each language authentic idioms (Rust ownership/borrowing & `Option`/`Result`; Go multiple returns & error checks; C# LINQ/properties; Java classes/collections; Lua wired into Level Studio game entities; PHP simulated HTML forms; Ruby blocks/iterators).
   - Remove *"The lab adds the supplied declaration before each run"* wording everywhere and replace with clear plain-English setup blocks.
5. **Data Structures (`ds`) & Algorithms (`algo`):**
   - Replace Python `solve(x)` slice tricks (like `return [x[-1], x[:-2], x[:-3:-1]]`) with real data-structure implementations (`Stack`, `Queue`, `LinkedList`, `HashMap`, `BST`, `Graph` BFS/DFS) and an **interactive visual state panel** showing nodes/pointers/stack frames changing step-by-step.
6. **`studio1` ("Debugging for beginners"):**
   - Completely rewrite Chapter 1–5 so it actually teaches **real beginner debugging** (reading error messages, tracing variables line-by-line, binary-search commenting, off-by-one bugs, edge cases, rubber-ducking) using simple Python scripts — NO `def solve(x): p,s=x[0]` tuple unpacking in Lesson 1!
7. **AI Courses (`workai`–`evalai`):**
   - Remove `"Add five ticket prices with a calculator."` from `workai` L10 (and audit all AI worked examples so every example actually illustrates the task!).
   - Replace `solve(x)` list-returning tasks in `trainai`/`llmai`/`ragai` with understandable step-by-step mini-builds (word counter → bigram predictor → keyword/TF-IDF scorer → prompt evaluator).

---

## 7. Remaining UX & Game-Design Upgrades (Completing G6, G10 & Onboarding)

1. **Port `feedbackCoach` + `Guide` glossary button into `study26.js`:**
   - Single biggest day-one win for every beginner (affects 88% of all lessons!).
2. **Fix Hint UX (No Silent XP Penalty):**
   - Split `Hint` into: **Nudge** (free, genuine question/pointer — never `lead`), **Step hint** (shows *"Uses half XP"* badge clearly on the button before clicking), and **Show solution** (shows *"Guided credit"* clearly).
3. **Complete G6 — Connect Chapter Projects to Sunrise Bay (Island = Mastery Map):**
   - `study26.js:814` already stores learner project code in `v.deployed["chapter_"+key]`.
   - Wire `bay.js` so completing chapter projects in Core courses physically upgrades matching island landmarks (Harbor, Weather Station, Dispatch Tower, Noticeboard, Archive Vault, Terminal Dock) and **displays/runs the learner's actual deployed project output** on the island!
4. **Complete G10 — Clean Up Top Navigation & 23 Modes:**
   - Top bar: **Learn** (Courses), **Projects** (Capstones + Studio project tracks), **Island** (Sunrise Bay), **Arcade** (rename `Level map` → `Arcade`, fold Reef Rally / Cargo Yard / Last Ferry inside Arcade).
   - Make the `ByteQuest` logo go to **Learn** (or Home) instead of duplicating the `Island` button right next to it.
   - Move `Signal Lab` cleanly into Hardware courses and `Level Studio` into Game Design & Lua.
5. **Fix `Learning paths` modal (`academy.js:252-271`):**
   - Use `library[ci]` instead of `courses[ci]`, add **Zero to Software Dev**, **CS Foundations**, **DevOps & Linux/Git**, and **Data & AI** paths.
6. **Rewrite `How to play` (`academy.js:368`) & `first-steps.js`:**
   - Warm, plain-English 4-bullet welcome (move XP math to Progress modal).
   - Add `first-steps.js` interactive demos for CSS, SQL, Linux, Git, and CS0; remove unexplained jargon ("main method", "PHP opening tag") from Java/PHP Screen 1.

---

## 8. New Automated Quality Gates (Preventing Future Factory Regressions)

Extend `course-quality-audit.cjs` with a **Phase 2 Pedagogy & Wording Gate** (`--pedagogy` / `--strict-pedagogy=...`) so automated batches can NEVER again pass an audit by stamping robotic templates:

| New Gate | Rule | Current Baseline (20 Dec 2026) |
|---|---|---:|
| `whyDistinct` | `why` must NOT equal `lead` (0% exact duplicates) | **9,381 violations** |
| `hintDistinct` | `hint` must NOT contain `lead` verbatim (0% parrots) | **3,400 violations** |
| `goalConcise` | Unformatted single-paragraph Goal ≤ 240 chars (use structured brief fields for multi-step specs) | **6,530 violations** |
| `titleCase` | Every lesson title starts with uppercase (except explicit code identifiers) | **351 violations** |
| `noRoboticGoal` | 0 occurrences of `"You can explain how the example in..."` or `"The lab adds the supplied declaration"` | **22+ violations** |
| `chapterLeadVariety` | A 10-lesson chapter cannot repeat one identical `lead` on all generated lessons | **931 chapters** |
| `noPermuteFactory` | Track % of `solve(x)` / identical-boilerplate permutation tasks per course (must be 0% for `"core"` tier courses!) | **3,369 tasks (43 courses)** |
| `solutionPrereq` | **Multi-language Teaching-Order Gate (`sequence-audit.cjs`)**: neither predictions NOR coding reference solutions may use commands, methods, operators, CSS properties, HTML attributes, or SQL clauses never shown in prior lessons or the current lesson's guide/example | **43+ courses** currently fail (Git, Studio 3, JS, CSS, Go/Lua/Ruby, C++/Java/Rust, TS, Studio 6/27, DS/Algo, AI) |
| `noRawJsonPred` | `Prediction.txt` prompts must NOT dump raw `JSON.stringify` fixture blobs (`{"files":{...}}`) onto beginners | **974 predictions** (17 courses) |

---

## 9. Phased Execution Plan for Codex

Execute in order. Keep `npm test`, `npm run build`, and offline Playwright checks passing at every commit. **Do not game any new pedagogy gate with trivial string mutations** — every rewrite must read naturally to a zero-experience human beginner.

| Phase | Scope | Key Deliverables & Acceptance Criteria |
|---|---|---|
| **Phase A — Universal Beginner UX & Bug Fixes** *(Highest Leverage)* | `study26.js`, `lesson-coach.js`, `academy.js`, `basics.js`, `first-steps.js`, `course-quality-audit.cjs` | 1. Port `feedbackCoach` (char diff, typo/case detector, editor line highlight, `Go to line N`, collapsible raw error) into `study26.js`.<br>2. Add the `Guide` (vocabulary glossary) button to `study26.js` rail and expand glossary terms for Core 5 + Linux + Git.<br>3. Redesign Hint UX in `study26.js` (free Nudge → labeled half-XP Hint → labeled Guided Solution).<br>4. Fix `Learning paths` `courses[ci]` → `library[ci]` bug and add Zero-to-Dev / DevOps / Data & AI paths.<br>5. Fix remaining brittle JS regexes in `basics.js:96,104,116,120`.<br>6. Remove `"Add five ticket prices with a calculator."` in `workai` L10 and all 22 robotic meta-goals.<br>7. Add `first-steps.js` demos for CSS, SQL, Linux, Git; clean Java/PHP Screen 1 jargon; rewrite `How to play`.<br>8. Add the new `--pedagogy` audit checks to `course-quality-audit.cjs`. |
| **Phase B — Core Path Polish, Teaching-Order Fixes & JS 51–100 / Python 101–201 Rebuild** | `sequence-audit.cjs`, `python-foundations.js`, `javascript-foundations.js`, `html-foundations.js`, `css-foundations.js`, `sql-foundations.js`, `linux-course.js`, `git-course.js`, `studio1–3` | 1. Build multi-language `sequence-audit.cjs` checking BOTH predictions AND coding reference answers across all language families (Section 2B) and wire it into `npm test`.<br>2. Fix EVERY verified teaching-order bug in Section 2B: `gitops101` (L2/23/25/26/30/36), `studio3` (21 lessons), `css` (L58/95/97/104/106), `js` (L55/56/59/60/66/68), `go`/`lua`/`ruby` L56, `cpp`/`java`/`rust` predictions, `ts` L18/48, `studio2` L1/21, `studio6` L83–87, `studio27` L31.<br>3. Replace all 974 raw JSON fixture dumps in `Prediction.txt` with clean human-readable blocks.<br>4. Eliminate ALL `why === lead`, `hint.includes(lead)`, and single-line `lead` repetition across **Python, JS, HTML, CSS, SQL, Linux, Git**.<br>5. Rebuild **JavaScript 51–100** with real DOM, Events, Forms, `localStorage`, and `fetch`/`async` workshops (replacing the `solve(x)` cliff).<br>6. Rebuild **Python 101–201** into 6 larger real projects (Pyodide) with clean briefs.<br>7. Rewrite **`studio1` (Debugging for beginners)** so Lesson 1 actually teaches beginner debugging (no `solve(x)` tuple unpacking!).<br>8. Enforce `--strict-pedagogy=py,js,html,css,sql,linux,gitops101,studio1` in `npm test`. |
| **Phase C — Catalogue Tiering, Navigation Cleanup (G10) & Island Mastery (G6)** | `index.html`, `academy.js`, `course-browser.js`, `course-search.js`, `bay.js`, `voyage.js` | 1. Add Featured "Start Here" Core Path shelf + clear course tier badges (`Core`, `Interactive Lab`, `Beta / Build on Your Computer`).<br>2. Consolidate visible library cards (merge 6 OOP cards → 1 with language switcher; group 10 AI → 4; attach duplicate/framework Studio tracks under parent courses while preserving all save keys and deep links).<br>3. Complete **G10** navigation cleanup (Learn, Projects, Island, Arcade; rename `Level map` → `Arcade`; stop logo duplicating Island).<br>4. Complete **G6** by wiring `v.deployed["chapter_"+key]` into Sunrise Bay landmarks so learner-built chapter projects upgrade and run visibly on the island. |
| **Phase D — New Missing CS & Software Dev Courses (Priority 1)** | New course modules + interactive offline visual labs + glossary | Build 4 new gold-standard courses following Section 3's style guide & passing `--strict-pedagogy`:<br>1. **`cs0` — How Computers Work** (binary switches, UTF-8/RGB lab, logic gate builder, tiny visual CPU).<br>2. **`webnet` — How the Internet & Web Work** (DNS/URL/HTTP/status/headers/cookies/JWT/CORS/HTTPS mock DevTools lab).<br>3. **`security` — Secure Coding & App Security Basics** (live SQLi in `sql.js`, live XSS in sandboxed iframe, hashing/secrets, IDOR/auth checks).<br>4. **`discrete` — Logic & Math for Programmers** (interactive truth tables, De Morgan refactors, SQL sets, modulo, growth comparator, graphs/recursion). |
| **Phase E — Replace Outer Factory Templates & Add Priority 2 CS Courses** | `ds`, `algo`, language courses, `studio*`, plus `localdev`, `os`, `langbuild` | 1. Fix all 351 lowercase titles and format all 6,530 wall-of-text Goals into structured scannable briefs (`What you have` / `Your task` / `Watch out for`).<br>2. Replace `solve(x)` / identical arithmetic templates in **Data Structures** (real implementations + visualiser), **Algorithms**, **Rust**, **C#**, **Java**, **C++**, **Go**, **Lua** (connect to Level Studio), and **Game Design**.<br>3. Convert non-browser Studio tracks into honest 10-project "Build on Your Computer" tracks with downloadable starter repos and native test suites.<br>4. Build Priority 2 courses: **`localdev`** (Browser to Real Computer), **`os`** (OS & Concurrency visual interleaving lab), and **`langbuild`** (Build a Mini-Interpreter). |

---

## 10. Ready-to-Use Brief for Codex

> Open `/Users/kavishchetty/Projects/ByteQuest` and read `TEACHER_REVIEW_AND_CODEX_PLAN.md` in full.
>
> **Important rules before writing any code:**
> - Follow Section 3 (Beginner Writing & Pedagogy Style Guide) strictly. Every lesson must read like a patient human teacher speaking to someone with zero coding experience — never a terse test specification.
> - NEVER satisfy a quality gate by copy-pasting `lead` into `why` or `hint`, never stamp a `solve(x)` 4-item permutation template, and never dump >240 characters of unformatted instructions into a single Goal paragraph.
> - Keep `npm test`, `check-unused.cjs`, `npm run build`, and offline Chromium + WebKit walkthroughs green at every commit. Preserve all existing save keys and deep links.
>
> **Start with Phase A (Universal Beginner UX & Bug Fixes):**
> 1. Add the `--pedagogy` audit checks from Section 8 to `course-quality-audit.cjs` and record the baseline numbers.
> 2. Port `feedbackCoach` (visual `Yours`/`Goal` diff, case-typo hints, editor line highlight, `Go to line N`, collapsible raw runner message) into `study26.js` so all 10,879 workshops get the same friendly coaching as Lessons 1–3.
> 3. Add the `Guide` glossary button to `study26.js` and expand beginner term definitions.
> 4. Redesign the `Hint` flow in `study26.js` into a free Nudge, a clearly labeled half-credit Hint, and a clearly labeled Guided Solution — ensuring no hint repeats `lead`.
> 5. Fix `academy.js:271` (`courses` → `library`), expand `Learning paths`, fix brittle JS regexes in `basics.js:96,104,116,120`, fix `workai` L10's absurd example and all 22 robotic meta-goals, add `first-steps.js` toys for CSS/SQL/Linux/Git, clean Java/PHP Screen 1 jargon, and rewrite `How to play`.
> 6. Commit Phase A with regression tests and a Chromium/WebKit phone + desktop walkthrough report, then proceed to **Phase B**: build the multi-language teaching-order checker (`sequence-audit.cjs`), fix every verified teaching-order bug in Section 2B (Git, Studio 3, CSS, JS, Go/Lua/Ruby, C++/Java/Rust, TS, Studio 2/6/27, DS/Algo, AI), replace all 974 raw JSON fixture dumps in `Prediction.txt`, polish Core Path wording, rebuild JavaScript 51–100 (real DOM/Async), rebuild Python 101–201 (6 real projects), and rewrite `studio1` Debugging for Beginners.
> 7. After Phase B, proceed to **Phase C** (Tier badges, library consolidation, G10 nav cleanup, G6 Island mastery map) and **Phase D** (new CS courses: `cs0` How Computers Work, `webnet` How the Internet & Web Work, `security` Secure Coding Basics, `discrete` Logic & Math for Programmers).
