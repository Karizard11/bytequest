# ByteQuest learning improvements

Claude’s [course review](COURSE_REVIEW.md) is the baseline at 7b59bae. Keep it as a snapshot. This plan sequences the work by learner impact and dependencies. A phase ends with working software and evidence. Each course gets its own checkpoint.

## How to read progress

[The course tracker](COURSE_PROGRESS.md) is the current count. It lists every path, the measures it misses and proposed work groups. Regenerate it with `npm run progress:courses`. The test suite checks it against the full audit.

Phases describe the kind of work underway. A single phase can require many deliveries, and course work can carry into a later phase. All 110 main paths meet the eight structural targets. The current work checks how learners apply earlier skills when a project changes. The latest delivery below records coverage and remaining work. Navigation, island integration and learner observation need separate evidence.

Deliver related courses together when they share a runtime or teaching tool. Preserve a separate set of examples, negative cases, projects and checks for each course. Report the whole-catalogue count and the gaps after every batch. Carry any regression forward until the affected path passes again. Record learner playtests separately from the automated results.

## Starting point

The 110 main paths contain 12,369 lesson positions. The audit found 11,481 matching questions out of 17,168 choices, 10,397 objectives identical to titles and 2,203 text flags. A separate comparison found 2,667 exact repeats of a question and its answer across consecutive lessons. Only 205 of 2,857 coding tasks outside the original three-step lessons start empty.

The audit calls original three-step lessons “anchors”. Its “generated” bucket also includes authored workshops. A prompt prefix is a clue to investigate. Changing wording alone cannot demonstrate learning. Review the actual activity, grade, feedback and a sample of alternate answers at each checkpoint. Use subject-specific checks for design work, simulations and written artifacts.

## Delivery sequence

| Step | Work in delivery order | Evidence needed to move on |
|---|---|---|
| 0 · Shared lesson repairs | Correct prerequisites, AI punctuation, Python values, goals and worked examples. Remove adjacent repeats, unclear answer pairs and filler. Audit Studio guidance and teach the specific framework. | Test every main path, compile the authored banks, run the existing suite and check the offline build. |
| 1 · Practice and feedback | Separate feedback for a miss from the explanation after a correct answer. Record independent attempts, hints, solutions and retries per task. Replace matching exercises with predictions, editing, debugging or decisions using the actual subject. Preserve explicit review at a later interval. | A wrong answer gets a clue. A learner can retry, reload and complete once. A guided clear earns less credit. An independent retry can show mastery without farming XP. Test both original lessons and newer workshops. |
| 2 · Core path | Start with JavaScript 1–50. Then Python 51–100, HTML, CSS and SQL. Continue through each remaining chapter before making a whole course a required audit check. | Five ten-lesson chapters per first batch. Each project starts empty with three or more varied cases. Verify a different correct implementation, one plausible error, an edge case and an offline export. |
| 3 · Rewards and recall | Connect missed skills to a short Repair Dock session. Then add optional daily goals, gentle streaks, project stars, chapter celebrations, levels and cosmetic rewards. Keep island resources local to the simulation. | Review is due on a later day, works offline and clears after success. Repeatable arcade play cannot outscore learning. Missing a day never locks content. |
| 4 · Practical environments | Build isolated virtual files and shell exercises, Git state checks, then configuration and deployment simulators. Add board and protocol simulations and a pandas workspace for data analysis. | Validate resulting files, repository state, events or rows. Clearly label simulated features and test reset, unsupported operations and offline startup. |
| 5 · Web and languages | Rebuild frontend, React, Node, backend, TypeScript and testing. Then C#, C++, Java, Rust, Go, Lua, Ruby and PHP. Use the course-specific changes in sections 5.2 and 5.3. | Test browser behavior, alternate code, learner-written tests against seeded bugs, and clear limits of each teaching subset. |
| 6 · Discovery and island | Feature the core route, distinguish experimental courses and group projects by prerequisite. Connect verified project code to island upgrades. Prepare a separate proposal for OOP, AI and Studio consolidation. | Keep existing courses accessible. Require explicit approval before merging or deleting any course. Test navigation and exports from existing links. |
| 7 · Specialist paths | Apply the environments from step 4 to operations, hardware, networking, CS, data, graphics and game design. Use the individual course briefs in sections 5.4–5.9. | A learner can build, diagnose and demonstrate an artifact in the subject. Recheck all 110 paths against the baseline. |

## First course milestone

JavaScript starts with a score log using simulated prompt input and an ungraded custom run. Next come a ticket summary, team roster, score transformation and local results feed. For each chapter, predict and change a working program, repair a failing example, write from an empty editor and apply an earlier skill to a new case. The project tests a case learners have not seen. Follow with DOM projects. The baseline for all 200 JavaScript lessons is 1 empty start in 147 coding tasks. Report both the rebuilt range and the full course.

## Verification and release

- Run `npm run audit:courses` and save `node course-quality-audit.cjs --json` before and after. Keep the original thresholds for like-for-like comparisons. Count actual wrong-answer messages separately from possible leaks in explanations.
- Run `npm test`, `npm run build` and the offline Chrome checks. For a completed course add `node course-quality-audit.cjs --strict=COURSE_ID` to the suite only after it passes every applicable gate. Check the command rejects unknown IDs.
- For each batch, record sample lesson numbers, checks, remaining gaps and the local commit. Keep a separate commit for each independent change. No publishing or course removal is part of this step.
- Between phases, arrange five beginner playtests with consent. Observe whether learners can locate the task, recover from an error and solve a changed problem without revealing the answer. Track where they stall. Automated tests cannot establish whether a beginner learned the skill.

## First delivery · 19 December 2026

Step 0 and the feedback split from step 1 are implemented. The project stays at 110 main paths and 12,369 lesson positions.

| Measure across main paths | Baseline | First delivery |
|---|---:|---:|
| Objective identical to lesson title | 10,397 | 0 |
| Identical prompt and answer in consecutive lessons | 2,667 | 0 |
| Matching questions detected by the review | 11,481 | 8,956 |
| Multiple-choice questions | 17,168 | 14,502 |
| Coding tasks outside original three-step lessons | 2,857 | 2,857 |
| Other practical tasks outside original three-step lessons | 2,009 | 2,009 |
| Original text flag count | 2,203 | 28 |
| Original possible answer leak flag count | 902 | 481 |
| Courses passing all targets | 0 | 0 |

The two original estimates remain available in the JSON audit as `legacyTextFlags` and `legacyRevealFlags`. The 28 text flags left by the original rule are range expressions and parent-directory notation. The revised check examines sentence endings in questions, explanations and hints. The original reveal rule looked for the answer in the success explanation when custom feedback was missing. The new check reads the actual hint for every wrong option. Both revised checks returned zero flags. A hint may still make an answer easy to infer. Review with learners is needed.

The 20 regression tests include coverage of all 1,100 checkpoints and capstones. Offline Chrome checks covered a wrong and correct choice in React 19, Linux 40 at phone width, first-run Python, independent projects, custom input, save and resume, exports and the embedded ferry. The React question contrasts a stable id with a repeated name and a position that can change. Next.js 3 keeps its worked example when moving straight to the repair. Django 61 teaches how fields map to columns. Other Studio extensions now use their own project and previous step for context. These checks do not establish that every Studio explanation is sufficiently specific.

### Original implementation checklist

1. Save the first attempt, retries, clue use and solution reveal against stable task identifiers. Include reload, repeat and skipped-review tests before changing XP. Keep free experiments separate.
2. Add a review queue for missed skills and show learners why a result was guided. Verify rewards cannot be collected repeatedly by replaying a solved task.
3. Retire matching cards in small subject groups. Start with JavaScript and require runnable replacements. Track empty starts alongside removals so a shorter quiz cannot masquerade as more coding. Verify the first ten lessons and the score log before building the next four chapters.

## Second delivery · scoring and Repair Dock

Task history uses the lesson key, revision and original task index. It records first outcomes, attempts, hints, reveals, misses and timestamps. Scores use the original XP budgets with task weights of 10, 5 or 2. An independent debugging retry retains full credit. Review never modifies the original answer or XP. The Courses screen offers up to three due tasks, including unfinished work after two misses. Clean recall progresses through one, three and seven days before retirement. The schedule is per task and does not yet infer proficiency across related lessons.

Verification includes reconstruction of tasks across all paths, import and reload tests, one-time rewards, stale revisions and optional linked work. The offline Chrome walkthrough covers both lesson formats, an ungraded experiment, a phone review and subsequent replay. Use `node --test learning.test.cjs` and `python3 checkxp26.py` after a build. The remaining step 1 work replaces matching cards by subject, beginning with JavaScript.

## Third delivery · JavaScript 1–10

Lessons 1–3 introduce output, constants and changing values through prediction, editing and independent missions. Lessons 4–10 replace the previous mix of cards and exercises with seven runnable workshops. Two start with bugs, four with empty editors and one with a partial program. The chapter has no matching cards. Lesson 10 asks learners to build a live score log from scratch. Five checks include zero scores, names with spaces and leading zeros. The project accepts different implementations and rejects a fixed copy of the example.

The full 200-lesson JavaScript audit excludes the 30 original three-stage lessons from these task counts.

| Measure | Before chapter 1 | After chapter 1 |
|---|---:|---:|
| Empty starts among coding tasks | 1 / 147 | 4 / 147 |
| Matching questions | 58 / 134 | 55 / 125 |
| Questions with two options | 40 / 134 | 36 / 125 |

Removing nine questions, including three matching cards, raised the proportion of matching questions from 43% to 44%. The course still misses the matching, two-option and empty-start targets. Keep all three thresholds unchanged.

The regression suite runs all ten lessons and exercises alternate solutions, extra calls to `prompt()`, unread input and text addition. Offline Chrome verified a custom score log without XP, the five graded cases, exported source and sample input, and all 14 sandbox starters. Native packaging and beginner playtests remain outstanding.

## Fourth delivery · JavaScript 11–50

The first five chapters now combine 15 three-stage lessons and 35 runnable workshops. Sixteen workshops start with a bug, 16 start empty and three supply partial programs. All five mini-projects start empty. There are no matching cards in lessons 1–50.

| Chapter | Learner builds | What the grader changes |
|---|---|---|
| 11–20 | Ticket summary | Counts, ticket prices, leading zeros and free admission |
| 21–30 | Team roster lookup | Position, empty team, missing player, missing score and zero points |
| 31–40 | Score transformation | Multiplier, bonus, duplicates, negative results and empty input. The original scores must stay intact. |
| 41–50 | Local results feed | Minimum score, order, duplicate names, malformed JSON, non-array values and a rejected request |

The first two Community Tournament capstones use fresh challenges. After lesson 20 learners print a two-round receipt. After lesson 40 they sum a player’s rounds and apply the calculation across a roster. These tasks are separate from the five chapter projects.

| Whole JavaScript course | After lesson 10 rebuild | After lesson 50 rebuild | Target |
|---|---:|---:|---:|
| Empty starts among audited coding tasks | 4 / 147 | 16 / 147 (11%) | At least 10% |
| Matching questions | 55 / 125 | 36 / 89 (40%) | At most 20% |
| Questions with two options | 36 / 125 | 27 / 89 (30%) | At most 10% |

The audit excludes original three-stage lessons. Removing 36 questions reduced the number of two-option questions by nine while increasing their share. The course passes six of eight targets. Keep the remaining two visible in the audit and defer the whole-course requirement until both pass.

Verification covers runnable examples, failing starters, working solutions, changed inputs, sample exports and both tournament stages. Offline Chrome checks use alternate implementations for all five mini-projects, verify that practice earns no XP and inspect each ZIP. The last project also runs at phone width. These are automated checks. Native package checks remain open.

Next in the core sequence is Python 51–100. JavaScript 51–200 still needs browser projects and replacements for the remaining matching and two-option questions.

## Fifth delivery · Python 51–100

The first 100 lessons now include 30 three-stage lessons, 68 authored workshops and two earlier introductory activities. The workshops include 24 debugging tasks and 42 empty starts, including all ten chapter projects. The five Field Station capstones now check the same skills in new circumstances.

| Lesson | Project | Checks learners need to handle |
|---|---|---|
| 60 | Cargo importer | Skip malformed lines, apply a changing limit and retain repeated tags |
| 70 | Inventory undo | Undo accepted changes without undoing refused withdrawals |
| 80 | Duplicate report | Keep the first row number across blanks and multiple repeats |
| 90 | Dispatch export | Open a temporary file, preserve quoted CSV names and resolve priority ties |
| 100 | Sensor bulletin | Group interleaved readings and distinguish missing data from zero change |

Python uses the existing offline Pyodide runtime for lessons 86–90, 96 and 100. Other foundation exercises keep Skulpt. File exercises use temporary files in the worker. Custom runs and exports use the same sample data. The first 100 lessons and all five capstone stages passed their automated checks. Offline Chrome also ran alternate solutions for each new project, verified ungraded runs and ZIPs, and tested lesson 100 at phone width.

The 201-lesson audit now reports 43 empty starts among 155 coding tasks outside the three-stage lessons, up from 18. Matching cards fell from 36 to zero. The 27 two-option questions stayed constant as the total question count fell from 82 to 35. Seven of eight targets pass. Twenty of the 27 binary questions come from shared case investigations.

## Sixth delivery · Predict a change in a case

The shared case investigations now ask what happens when one fact changes. Learners compare two decisions, then write a regression test or implement a rule. The question changes a different fact from the practical exercise. In Python 133, for example, the learner predicts how a successful conversion changes the decision before testing the field validation rule. The revised questions have a fresh task revision so an earlier yes-or-no attempt cannot count as a comparison.

The change covers 224 cases across 65 courses. All three results occur in the set. Regression tests check the displayed facts against each decision rule, the individual retry hints and the follow-up exercise. The offline walkthrough includes an incorrect prediction and a corrected retry. Python specialist lessons 101–105 also gained a third plausible answer and individual hints.

Python now passes all eight existing audit targets. Two of 35 questions still have two options, down from 27. The strict Python audit runs in `npm test`. JavaScript’s two-option share is now 8%, leaving matching questions as its remaining audit gap. The full audit found no course that lost a previously passing target.

## Seventh delivery · HTML 1–100 and the festival project

The first three positions in each chapter retain the three-stage lessons. The other 70 positions now include 26 page repairs and 44 blank builds. Each workshop offers a rendered example and a separate hint. Every tenth lesson begins with a blank editor. The five festival stages use different destinations, content and form values from the chapter builds.

| Chapter build | What learners can check |
| --- | --- |
| 10 · Departure board | Page language, tab title and heading order |
| 20 · Island route index | Ordered stops and fragment destinations |
| 30 · Workshop shortcut | Skip link, landmarks and Tab order |
| 40 · Festival directory | Table rows, visible labels and email validation |
| 50 · Curator’s pocket guide | Image description, caption and keyboard disclosure |
| 60 · Historical timetable | Machine-readable dates and quotation attribution |
| 70 · Two-stop reservation | Fixed and editable fields in the submitted data |
| 80 · Meal order slip | One radio selection and independent extras |
| 90 · Passenger request desk | Numeric boundaries, descriptions and text limits |
| 100 · Accessible registration | Progress, timetable, keyboard use and validation |

The HTML audit now passes all eight targets. Matching questions went from 68 to zero, choice-only lessons from 18 to two and the longest repeated task sequence from three to one. Outside the three-stage lessons, 52 of 78 coding tasks start blank, up from 39 of 62. HTML joins Python as a required audit in `npm test`. No other course changed its audit results.

Chrome and WebKit each passed 264 sandboxed preview cases. The standalone Chrome checks include missing alt text, a keyboard-operated disclosure, offline image export and phone-width registration. The checks cover selected markup and accessibility mistakes. A manual screen reader walkthrough and beginner playtests are still needed.

## Eighth delivery · CSS 1–100 and the island noticeboard

The 30 three-stage lessons remain in place. The other 70 positions are now 31 debugging exercises and 39 builds from a blank editor. Every tenth lesson is an independent stylesheet project. The five noticeboard stages use fresh content and requirements.

| Chapter builds | Skills tested |
| --- | --- |
| Harbor sign and notice card | Selector scope, inheritance, relative sizes, borders and spacing |
| Ticket row and responsive crew grid | Cascade, flexbox, grid tracks and breakpoint boundaries |
| Reading panel and manifest links | Text enlargement, line height, link recognition and wrapping |
| Expandable status panel and keyboard action row | Overflow, flexible height, focus rings and source order |
| Adaptive filters and workshop toolbar | Container queries, wrapping controls, positioning and motion preferences |

The preview compares the target and learner’s computed values in phone, tablet and desktop frames. Breakpoint tasks also check immediately below and at the requested change. A failed width opens its inspector. Learners can enlarge text on applicable tasks and open the exported HTML beside their own stylesheet offline.

Matching questions fell from 68 to zero and choice-only lessons from 19 to two. Outside the three-stage lessons, 39 of 78 coding tasks start blank, up from zero of 61. CSS joins HTML and Python in the strict audit. No other course changed its results.

Chrome and WebKit each passed 262 CSS preview cases. These checks compare selected styles and geometry at tested widths. They do not assess every possible design or device. The standalone checks cover alternate grid solutions, phone-width navigation, CSS exports, keyboard focus and enlarged text.

## Ninth delivery · SQL 1–100 and the flight staffing report

The original 30 three-stage lessons remain. The other 70 positions now include 53 blank starts and 17 repairs. Twenty workshops start with a result-table prediction before the learner writes SQL. The five staffing projects use different requirements from the chapter builds.

| Chapter builds | Skills tested |
| --- | --- |
| Departure filter and unique pilot list | Boolean grouping, identity, missing data and sort ties |
| Flight hours by zone and staffing summary | Grouping, aggregation, joins and empty groups |
| Risk bands and callsign directory | Subqueries, conditional labels and missing versus empty text |
| Daily manifest and unassigned roster | Midnight boundaries, duplicate rows, set differences and NULL |
| Shift comparison and regional standings | Window partitions, ranking ties and running totals |

Nine workshops cover data changes. Each run uses temporary SQLite tables. The transaction checks inspect the change before commit or rollback and the resulting state. The results view preserves duplicate rows and distinguishes missing values, text and numbers. A failed check on a different dataset exposes the records for that check.

Across the 117 numbered lessons, matching questions fell from 68 to zero and choice-only lessons from ten to two. Outside the three-stage lessons, 65 of 82 coding tasks start blank, up from 63 of 74. SQL joins Python, HTML and CSS in the strict audit. No other course changed its results.

The SQL worker suite passed 222 submissions and verified all 20 prediction tables in SQLite. Chrome and WebKit passed the phone-width and transaction checks. An exported rollback exercise also ran in a fresh SQLite database.

The next roadmap phase is rewards and recall, beginning with optional daily goals and gentle streaks. JavaScript 51–200 still needs replacements for matching cards before its audit can become mandatory. Python 101–201 still needs the larger independent project sequence from the review. Passing the audit measures lesson structure and does not establish learner mastery. Native package checks remain open.

## Tenth delivery · Goals, project stars and rewards

Local commits `e4ec927` and `f3fb0b5` cover phase 3 and a CSS preview fix found during verification.

- **Daily practice** begins with goals off. Choose one, two or three new lessons per local day. The first return after one missed day uses that week’s freeze. Monday starts a new week. A longer break preserves the best streak. Weekly challenges reward debugging and completing a project without a solution. The first independent Repair Dock recall of each day earns 15 XP.
- **Project challenges** cover lessons 10, 20 and every tenth lesson through 100 in Python, HTML, CSS and SQL, and through 50 in JavaScript. All 45 have an optional edge-case prediction with feedback after passing. The 15 Python and JavaScript projects also run one additional input through the worker on submission. The other 30 use their existing DOM, computed-style or database checks. The first two stars reflect the original pass and solution use. The final star is available on a later visit.
- **Chapter recaps** cover the first ten chapters of each of the 110 paths. The last outstanding lesson triggers the recap, even if it is a three-stage lesson. Learners can export their chapter record and, for the 45 projects above, their latest passing source. The project’s separate Export work button includes the supporting files.
- **Progress** adds six learning badges, a level every 100 XP, editor colours, Byte equipment and level 5 district flags. Equipment also keeps its original district unlocks. Bay simulation resources remain local. First wins in Bay games, Reef Rally, treasure and sprint share a cap of three crystals a day. The 21 Arcade coding levels now pay 10, 15 or 20 XP once each. Existing Arcade and sailing totals are recalculated. Past completions do not populate the new goals or project stars.

### Verification

The 45 Node tests passed alongside the course, project and worker checks. Offline Chrome covered the 21 Arcade levels, the 14 sandbox starters and both lesson formats. Chrome and WebKit checked saving a phone goal, finishing Python chapter 1, exporting the submitted code, restoring cosmetics and preventing repeat rewards. The WebKit pass also exposed a preview resize loop. CSS sizing now runs on the next animation frame. Keyboard checks use Option-Tab for buttons in macOS WebKit.

The before and after course audit results were identical. Python, HTML, CSS and SQL meet all structural targets. JavaScript 51–200 and the larger independent Python sequence remain open. Native packages and beginner playtests have not been verified in this batch.

### Next delivery

Begin phase 4 with an isolated filesystem and shell for Linux. Check the resulting files, working directory and command output. Follow with Git exercises that check repository state. The later island phase still needs to connect learner-written chapter programs to working buildings.

## Eleventh delivery · Phase 4 begins with Linux

Local commit `982f874` replaces the 104 numbered Linux activities and five Operations report checklists with runnable shell exercises. The main path includes 43 repairs and 61 blank starts. Ten of the blank starts are chapter projects with star challenges.

| Lessons | What the learner does |
| --- | --- |
| 1–20 | Navigate folders, keep spaced filenames together, filter log records and separate errors from normal output. |
| 21–40 | Read arguments, handle empty settings and compare simulated job lists before and after a change. |
| 41–60 | Write conditional logic, loops and functions, then summarize records with a pipeline. |
| 61–80 | Write a cron entry, choose permissions and report missing, empty and healthy inputs through distinct exit codes. |
| 81–104 | Restore into a separate workspace, preserve original files, select a fallback and verify log rotation. |

The practice terminal has no access to host files or processes. It replays entered commands in a disposable workspace. The script checker compares three fresh runs against the required output, error stream, status, final path, directories, files, modes and simulated processes. It accepts alternative scripts with the same observed result. Cron validation checks text only. Permissions are recorded without enforcement. The command guide lists the supported subset.

The Linux audit went from 91 choice-only lessons and 136 matching questions to zero of each. All 104 lessons have code tasks. Linux joins Python, HTML, CSS and SQL in mandatory checks. The remaining 105 paths have unchanged audit results.

Verification included 53 passing Node tests, all 327 reference runs across 109 exercises, independent expectations for all ten chapter projects, broken starters, unsupported commands, loop limits and recovery through Repair Dock. Chrome and WebKit checked a phone-sized terminal, alternate scripts, reset, status feedback, the first capstone and offline exports. The broader Chrome checks and 14 offline sandbox starters passed. Beginner playtests and native package testing remain open.

## Twelfth delivery · Phase 4 Git repositories

Local commit `44121cc` replaces the 104 Git activities and all five Collaborative release checklists with offline repository exercises. There are 51 repairs and 53 blank starts, including ten chapter projects with prediction stars.

| Lessons | What the learner does |
| --- | --- |
| 1–20 | Compare the working copy, index and HEAD. Split unrelated changes and preserve a later edit. |
| 21–40 | Follow the graph, branch, merge, fetch a teammate’s change and recover from a rejected push. |
| 41–60 | Prepare a review, amend private work and reconcile a conflict without dropping either parent. |
| 61–80 | Choose between replay and merge. Locate a regression with bisect and revert it while preserving later work. |
| 81–104 | Tag releases, backport one change and deliver separate maintenance and development histories. |

The Git worker creates local Git objects in a disposable filesystem. The practice panel replays commands against the visible repository. Graded submissions start fresh on three sets of files and compare repository state, history and required observations. The command subset uses simulated remotes, whole-file conflicts and linear replay. It cannot contact a real repository.

Git moved from 91 choice-only lessons and 136 matching questions to zero of each. It joins Python, HTML, CSS, SQL and Linux in the mandatory course checks. The other 109 audit records are unchanged. Six of 110 paths meet all eight targets.

Verification included 59 Node tests, 327 successful reference runs, all 104 worked examples, starter rejection and independent outcome checks for the ten projects. Chrome and WebKit passed phone-sized practice, grading, merge graph, bisect, XP, export and first capstone checks. The broader Chrome suite and 14 offline starters passed. Commit `4b3dffc` fixes a CSS timing issue found during verification. Both browsers passed 262 CSS cases each. Native builds and beginner playtests remain open.

### Next delivery at that checkpoint

The next batch covered the four remaining operations paths together.

## Thirteenth delivery · Phase 4 operations

Local commit `17d98d0` delivered four paths, 416 numbered lessons and 20 capstone stages. Every chapter ends with a blank project, one practice scenario, two additional submission cases and a bonus prediction. Each course includes 20 repair exercises. The worker compares outcomes in disposable simulations and needs no credentials, network or host shell.

| Course | Practice | Blank starts |
| --- | --- | ---: |
| DevOps & CI/CD | Execute YAML workflows with Linux commands, transfer artifacts, test gates and roll back a failed rollout. | 44 |
| Docker & Kubernetes | Inspect build layers and cache reuse, preserve notes, wait for a database and manage readiness during replacement. | 44 |
| Infrastructure as code | Review a plan against live and saved state, connect modules, detect drift and protect storage. | 44 |
| Observability & site reliability | Query logs, calculate availability, set alert windows and map faults to mitigations before checking recovery. | 48 |

The full audit moved from 6 to 10 passing paths out of 110. These four courses each moved from 91 choice-only lessons and 136 matching questions to zero of each. The other 106 audit records were unchanged. All six operations courses now pass. The remaining 100 paths include 45 Studio tracks. No thresholds changed.

Verification covered 67 Node tests, 1,308 successful scenario runs across 436 submissions, rejection of every initial draft and 416 runnable examples. Phone-width Chrome and WebKit checks covered all six lab formats, alternate solutions, hidden cases, a numeric correction, incident recovery, stars, exports and the first capstone in each course. The broader Chrome regression checks, Git and Linux walkthroughs and 14 offline starters passed. Native package testing and beginner playtests remain open.

## Fourteenth delivery · Phase 4 across 15 paths

This batch retains 470 three-stage lessons. It adds 1,030 runnable activities around them, including 150 blank chapter projects. The 75 capstone stages in these paths each gain a separate practical check. In 228 test-design lessons, learners type the expected output before choosing the pair of tests that exposes a regression.

| Paths | What learners do |
| --- | --- |
| Raspberry Pi, Arduino, STM32 | Predict four LED states, vary a switch or sensor, then inspect the resulting ticks, PWM, serial output and STM32 bits. |
| I²C, RS-485, Modbus, Network+ | Trace register reads, schedule transmissions, build RTU frames, diagnose a timeout and calculate network ranges. |
| Data Analysis, Scientific Python, Machine Learning, Solar Energy | Read CSV files, inspect arrays, compare baselines, repair data leakage and estimate energy yield with pvlib. |
| Data Structures, Algorithms, Functional Programming, Regular Expressions | Step through Python state, compare loop costs, preserve frozen inputs and inspect matched text and groups. |

All 15 paths meet the original eight targets. The other 95 records are unchanged. In the selected paths the audit found 590 blank starts among 1,042 code tasks outside the three-stage lessons. It found zero choice-only lessons and zero matching prompts, down from 603 and 852 respectively. Across the Academy, 1,878 choice-only lessons remain.

The offline Chrome run checked all 1,105 reference submissions with three inputs each. Chrome and WebKit walkthroughs at 390 pixels covered the first chapter project and first added capstone check in each path. The broader test suite checks review reconstruction, rewards, all paths and the generated tracker.

### Remaining work

These results measure coverage and behaviour. Learning outcomes still need beginner playtests. The boards run per-tick teaching subsets. Network+ uses address and service snapshots. A topology editor and packet capture exercises remain open. The Python stepper shows variables and line costs. Dedicated structure animations and broader performance experiments remain open. Data work uses small local fixtures. Native packages still need device checks.

## Fifteenth delivery · Phase 4 across 17 paths

All 17 paths now pass the same eight targets. Across these paths, 701 choice-only lessons, 936 matching questions and 310 two-option questions fell to zero. The audit now counts 685 blank starts among 1,444 coding tasks outside the three-stage lessons. The other 93 audit records are unchanged. Academy courses still contain 1,177 choice-only lessons.

| Paths | What learners do |
| --- | --- |
| JavaScript, Front End, React, TypeScript, JavaScript Libraries | Transform data, narrow types, build interactive pages and draw charts with labels and measurable geometry. |
| Node.js, Back End, Database Design, Quality Assurance | Run local events, handle ordered requests, preserve bookings during a migration and distinguish working code from faulty versions. |
| C#, C++, Java, Rust, Go, Lua, Ruby, PHP | Repair, adapt and write programs, then run them with fresh declarations and edge cases. |

The batch adds 1,133 activities, including 165 blank chapter projects, and 83 extra practical capstone checks. Earlier JavaScript workshops continue through lesson 50. There are 420 chapter projects across 42 paths. Another 148 test-design activities now include a typed prediction. The 129 specialist reviews ask for a consequence as well as a choice.

### Verification and limits

The browser harness runs 1,216 reference submissions and rejects nonempty starters. Chrome and WebKit walkthroughs cover a chapter project and a capstone check in each of the 17 paths, plus five prediction sequences at phone width. The tests cover the included fixtures. They cannot show whether learners can explain the same idea unaided a week later.

The compiled languages use teaching subsets. Many advanced features still depend on reasoning exercises, and several paths share numerical practice. Node and HTTP exercises model local behaviour. Native device testing, deployment, and learner observations remain open.

## Sixteenth delivery · Phase 4 across 18 paths

The 18 paths keep 390 original three-stage lessons. They now include 1,410 surrounding activities with 180 blank chapter projects, plus 90 additional capstone checks. The full set of 1,500 tasks has 1,130 runnable submissions and 370 offline files or simulations. The Academy now has 600 chapter projects.

| Paths | What learners do |
| --- | --- |
| OOP and the five object design paths | Switch language at the same practice step, protect instance state and test repeated operations on two independent objects. |
| Architecture, SOLID, Design Patterns | Respond to changes, compare edit size and run regression cases against both the separate policy and the caller. |
| System Design | Change load, capacity, cache hits and service time. Compare cost, rejected calls and successful p95 in a burst model. |
| Three.js, Blender and Game Design | Build and inspect 3D scenes, export Blender scripts, implement state transitions and scrub through a move sequence. |
| Five AI workflow paths | Try instructions on complete and incomplete records, check outputs, write transferable files and implement revised booking requirements. |

Across these paths the 862 choice-only lessons, 1,314 matching questions and 343 two-option questions are gone. There are 480 blank starts among 1,051 coding tasks outside the original three-stage lessons. The other 92 audit records are unchanged. Academy courses still have 315 choice-only lessons. Across all 110 paths there are 3,336.

### Verification and limits

The browser checks run the 1,130 programs and reject their nonempty starters. Node tests exercise the remaining 370 file and simulation tasks. The service model has fixed service times and a single queue. The object selector preserves the individual course tracks, credit and drafts. The class subset cannot certify arbitrary source or language features. The AI assistant is a deterministic classroom simulator. Neither the native Blender scripts nor learning outcomes have been independently validated.

## Seventeenth delivery · Phase 4 across 20 paths

The five AI systems courses and Studio 1–15 now pass all eight targets. The count rose from 60 to 80 of 110 paths. The other 90 audit records stayed unchanged. The 2,000 lesson positions include 200 independent chapter projects. Another 100 executable checks extend existing capstones.

- Training, language models, retrieval, agents and evaluation combine Python implementations with 50 interactive experiments. The programs run locally with bounded data.
- Terminal, Git, testing and delivery use the existing offline simulators. Data automation uses temporary CSV files and folders. The Python debugger exposes a trace. Visualization, forecasting, solar and production monitoring show labeled series.
- Full-stack uses an ordered Python request harness. Database work runs SQLite with changed records and checks pending and committed updates separately. Django downloads include RequestFactory tests and an in-memory model round trip.
- Interface tasks check DOM relationships, keyboard access, color contrast and relative sizing. Three.js exercises run across multiple frame inputs. Concurrency exercises use promises and repeatable schedules.

### Verification and limits

The offline checks cover 2,050 programs and 50 experiments. They reject 1,240 nonempty code drafts and 300 incorrect project submissions. The 1,750 typed predictions include 90 checked against SQLite and 90 replayed in the workflow runner. Each of these 15 Studio tracks links to its parent through Extras. Existing repair kits remain separate. Most kit checks are structural. The first 15 tracks keep their 100 positions grouped around ten chapter projects. This delivery does not merge navigation or credit. SQLite does not simulate production PostgreSQL locking. The viewer samples frames, and accessibility still needs human testing. Native checks sample 13 Python paths and the Django starter. No classroom outcome study has been run.

## Eighteenth delivery · Phase 4 across 15 paths

Studio 16–30 now meet all eight original targets. The tracker moved from 80 to 95 of 110 paths. Only the 15 relevant audit rows changed. Each path has ten chapter projects within its 100 lessons and five more executable capstone checks. Each has a link from its parent course under **Extras**. Studio still has its own navigation and credit.

- **Flask, FastAPI, Matplotlib, Plotly and pytest** cover local requests, typed validation, API schemas, rendered charts and tests against regressions. In Matplotlib lesson 100, build a two-line daily report. In pytest lesson 100, distinguish invalid requests from an empty or full boat.
- **PyTorch and TensorFlow with Keras** use NumPy in the game to inspect shapes, gradients, model updates and evaluation. Export a project to run the native optimizer and compare it with a manual update.
- **Next.js, Express, Vue, D3 and Browser APIs** cover client state, route data, missing and rejected requests, write ordering, events, keyed updates, storage and cancellation. Next.js lessons 60–90 include server examples. Lesson 3 retains the client directive repair. Vue lesson 100 checks both child components separately. Express checks exact capacity and one over after prior bookings.
- **.NET, ASP.NET Core and LINQ** use a limited C# evaluator in the game. Exports include SDK checks. The separate ASP.NET kit uses an ephemeral loopback listener. Reference files are excluded from the build.
- Saved project stars and XP now use the actual chapter keys. A round-trip regression covers all 950 projects, including the AI and Studio keys. It also checks that unrelated keys do not receive a bonus.

### Verification and limits

- The full suite, tracker, audit, offline build and worked Python results passed. All 1,575 new answers passed in the offline runner. It rejected 1,120 nonempty drafts and 225 incorrect chapter or capstone submissions. There are 1,349 typed predictions. The Express checks replay all 90 request forecasts. The older series of 2,050 programs and 50 experiments passed its checks again.
- Chrome and WebKit at 390 pixels covered all 15 project and capstone flows, eight prediction sequences, a parent link in both directions, a rendered PNG and six ZIP contents. The browser checks report unexpected external requests. Mobile hardware, desktop installers and Unreal packaging have not been tested in this batch.
- Native tests covered all 15 repair kits with a deliberate error in each. All 60 Python chapter exports, 60 web chapter exports, ten Next.js production builds and 1,575 C# examples and predictions passed. The C# downloads now use one editable `Solve` function across all test inputs. See [the verification commands](../README.md#studio-1630).
- The in-game repair kits still assess constrained file patches. Server, network, filesystem and framework simulations do not establish production behavior. Next.js downloads use local data and illustrative writes. The chart and DOM checks cover selected outputs, not every aspect of accessibility or appearance. Classroom trials are still needed.

## Nineteenth delivery · Phase 4 across the final 15 paths

All 110 paths now pass the original eight automated targets. The only changed audit rows are Studio 31–45. The strict suite covers all 110 paths. This milestone measures lesson structure. It does not establish that a beginner can independently transfer the material to a new project.

- Studio 31–35 cover Entity Framework Core, Spring Boot, Maven, JUnit and Hibernate. The in-game exercises inspect state changes, requests, Maven models and test outcomes. JUnit submissions must accept the working implementation and catch specific regressions. The exports use SQLite, MockMvc, Maven, JUnit and H2.
- Studio 36–39 cover C++ ownership, modern language features, portable Unreal rules and performance. Try the ownership slider in lesson 10 or 80, watch a failed allocation and compare the active owners before and after a move. The Unreal repair test runs the gate method with a lamp double. Full engine integration still needs an Unreal build.
- Studio 40–45 cover Go, Rust, Kotlin, Swift, Dart and PHP. Inspect cancellation, borrow behavior, null handling, async data and validation. PHP runs in the bundled 8.3 engine. The other language labs support a limited set of expressions against supplied declarations. Use the downloads for full compiler checks.
- Every track has a parent link, ten chapter projects inside its 100 lessons, five added capstone checks and a runnable repair kit test. Swift and Dart link to Java as an introductory language path. The Studio menu and credit remain separate from the parent courses.
- The 1,500 positions include 600 blank-editor lessons. Lessons 5, 6, 9 and 10 of each chapter start empty. The 1,485 typed predictions include 135 previous-chapter recalls in lesson 7. The prediction and backup checks cover all 1,100 chapter projects in the catalogue.

### Verification and limits

- Ran `npm test`, regenerated all reports, rebuilt the standalone game and checked 1,575 portable answers, 900 nonempty drafts and 225 incorrect project submissions. Both Chrome and WebKit at 390 pixels ran all 15 chapter and capstone flows, 15 downloads, nine mixed sequences, parent navigation and the ownership slider.
- The local toolchains accepted all 150 correct chapter exports and rejected an incomplete or faulty program for each. All 15 repair kits passed their checks and failed with deliberate changes. The tests covered C++20, Java, Maven, .NET 8, Go, Rust, Kotlin, Swift, Dart and PHP CLI. See [the commands](../README.md#studio-3145).
- The ownership simulator checks supported operations in order. Maven and JUnit browser checks cover a narrow XML and assertion subset. Native projects can require dependencies and an initial network connection. Simulated timing data is deterministic. Classroom observation, device testing and full engine or desktop installer checks are still open.

### After the structural milestone

Keep the audit thresholds and the existing checks. Prioritize evidence that a learner can solve a new problem without help. Check mixed recall, starter quality, deliberately faulty solutions, the distinction between practice and a submitted solution, and the behavior of project downloads and saved rewards. Use batches spanning at least 15 paths for teaching improvements. Record additional measures separately from the original gates.

## Twentieth delivery · Project Relay across 110 paths

Open a course outline after finishing any chapter project. Project Relay selects up to three completed chapters, spreads practice across the syllabus and brings back work that needed support. A learner starts with an empty editor and can debug without penalty. After the code passes, one edge prediction locks in the answer and shows the reasoning. The recap distinguishes independent debugging, use of help and missed predictions. Only the most recent completed result per chapter counts in the course outline. Quitting a project discards that practice draft.

- All 1,100 projects participate. For the 17 paths in `series-python.js`, 170 new dashboard briefs change the result from a positional list to a two-field dictionary and rotate the fixtures. Each pair of keys has a specific meaning for that chapter. The other 930 projects reuse their existing briefs. Edge questions revisit the chapter bonus. Rehearsal here measures recall, with a changed interface on the 170 briefs. It cannot establish mastery of a wholly unfamiliar task.
- Progress is stored separately from awards, Repair Dock, completion, drafts and resume position. The relay awards no additional XP. The tests cover save and import, unfinished projects, a retry without help, a hint, a solution and a missed prediction.
- Checked all 1,060 executable submissions with the browser workers plus 40 evaluation labs in Node. Negative tests include the old list answer and a misspelled key for every changed dashboard. Chrome and WebKit each ran a three-project Python round plus 25 one-project rounds at 390 pixels. The checks cover all 17 dashboard paths, reload, cancellation, original scores and the original saved state.

## Twenty-first delivery · Mixed practice and prediction feedback

Studio 1–30 and five AI paths now revisit the previous chapter before introducing the current exercise in lesson seven of chapters two through ten. These 35 paths add 315 typed recalls. The combined 50-path sequence has 450. All 110 paths still meet all eight original targets. A before/after audit found 35 changed rows, 320 more blank starts and the same number of code tasks.

- Of the new recalls, 153 use Python measurements from the fourth fixture. Another 27 trace C# expressions with a fifth fixture and 135 apply a skill to a short scenario. In a mixed lesson, the export includes a separate prompt, submitted prediction and explanation for each step.
- In 17 Studio paths, 320 previously prefilled drafts are now partial examples available through Hint. They leave the learner’s editor intact. In 680 exercises across 34 paths, running the unmodified faulty starter reproduces the failure without spending an attempt. Git continues to use prepared repository states and an empty command editor.
- A prediction stays private until the learner checks it. An empty submission asks for a guess. A wrong prediction receives retry credit when corrected. Failed program runs still allow full credit for independent debugging. Automated regression checks cover all 7,322 typed predictions on 100 paths, including blank and incorrect guesses. The literal answer check covers answers of at least three characters. It cannot catch every clue that implies a solution.
- The full suite and strict audit passed. Checked all 680 Python fixture outputs against the offline runtime. Browser workers tested 3,625 program answers, nonempty starters, partial examples and incorrect project submissions. Chrome and WebKit tested all 35 new mixed paths at 390 pixels, including four mixed exports per browser, correct and incorrect submissions, untouched starter accounting and optional examples.
- `npm run progress:courses` now reports prediction variety independently of the original targets. Of 745 chapters with enough typed predictions to compare, 75 across 30 paths have one answer repeated at least two thirds of the time. Repeated outcomes can be intentional. Inspect the reasoning and code before changing any task.

### Next checkpoint

Start with [the flagged chapters](COURSE_PROGRESS.md#prediction-variety). Two groups of 15 cover the current list. Keep the counts reproducible, exercise the new inputs and test plausible mistakes.

1. Inspect `front`, `react`, `db`, `qa`, `arch`, `patterns`, `cs`, `cpp`, `java`, `rust`, `ruby`, `php`, `studio1`, `studio2` and `ragai`. Frontend, React and Database Design have 27 flagged chapters between them. Compare predicted values to the program or actual query results. Keep prior-chapter recall separate from the current prediction.
2. Inspect Studio 6, 7, 23, 24, 25, 31, 32, 33, 34, 35, 38, 41, 42, 43 and 44. Prioritize accessibility and the controls exercises where a single word or number currently works for a whole chapter. Retain browser and native parity for changed expressions. In particular, validate Express against executed requests.
3. Further transfer work can introduce new interfaces in the remaining 930 relay projects. The 170 dictionary variants show one approach. Avoid measuring a new scenario solely by changing a name or a number. Classroom evidence, full Unreal integration and installer testing remain open.

## Twenty-second delivery · Trace behavior in the first 15 paths

The diagnostic fell from 75 to 33 flagged chapters. All 745 chapters remained eligible, and the original audit results were byte-for-byte identical.

- Frontend and React predictions now cover repeated clicks, empty inputs, cyclic indexes, formatted displays and the state before and after Reset. Replayed all 120 page demos, including the crew-list exercise whose warm-up asks about stable keys. Each replay also rejected a deliberately incorrect display.
- Database Design uses SQLite transcripts to identify which rows survive, which constraint stops an insert, and how a default or update changes a value. All 60 predictions ran in SQLite. Software Testing now pairs cases around boundaries. All 60 forecasts were checked against the working functions.
- Architecture and Design Patterns trace interacting policies. C#, C++, Java, Rust, Ruby and PHP distinguish full groups, remainders and top-ups. Studio 1, Studio 2 and Retrieval and RAG compare collections, command exit statuses and ranked matches.
- Ran the full suite and the 1,216 workshop checks. Chrome and WebKit each tried a wrong and correct response in a changed lesson from every path at 390 pixels. Use `python3 prediction-check.py first` with Playwright and append `webkit` for the second browser.

## Twenty-third delivery · Trace behavior in the other 15 paths

The last 33 flagged chapters now use varied observations. Zero of 745 eligible chapters meet the repetition threshold. The full audit is byte-for-byte unchanged, with 110 paths meeting the eight original targets and 7,322 typed predictions including 450 prior-chapter recalls. The variety check can still miss shallow questions.

- Studio 6 now follows foreign keys to a parent row and checks seats after a stale write. Studio 7 covers Tab order, the effects of native and ARIA attributes, urgency and simulated announcements. Chrome and WebKit each verified 18 focus and submit examples. Real screen reader output still needs manual evaluation.
- Studios 23–25 vary how close counters are to exhaustion and how Express dispatches, converts and rejects requests. Mounted 143 React and Vue control examples and checked an incorrect result for each. All 90 Express request logs and 90 SQLite exercises agreed with the forecasts.
- Studios 31–35, 38 and 41–44 had flagged chapters. The shared expression exercises also changed in Studios 37, 39 and 40. Learners trace a single observation before comparing two outputs from the same fixture. All 990 snippets ran in 110 native chapter checks, each with a negative run. Unreal exercises cover portable C++ only.
- The JUnit simulator now accepts valid reservations of 1 through 8 and rejects incorrect exception expectations. The C# export checker separates compiler warnings from stdout. Verified all 20 EF Core and JUnit chapter exports with positive and negative runs, 109 JDK predictions and 11 Maven profile outcomes.
- The full suite passed, as did the 5,250 Studio and AI worker checks. Both browsers exercised wrong and correct predictions in all 30 paths at 390 pixels.

Next, change the requirements in more relay projects and test the previous answers against them. Preserve the blank start, the original projects, separate practice scores and retry behavior.

## Twenty-fourth delivery · Transfer in another 16 paths

Project Relay now changes the brief for 330 of 1,100 projects. The other 770 remain blank rebuilds. The original lessons and eight audit results are unchanged.

- Data Structures, Algorithms, Data Analysis, Scientific Python, Machine Learning, Solar, I2C, RS-485, Modbus and Network+ now have 100 reports. They combine the second and fourth chapter measurements in a dictionary. Each task supplies the input format and both key definitions. The checks accept reversed key order and flag a wrong key or calculation. They retain transaction checks and the linear scan budget.
- Introductory OOP and the five object language courses add 60 two-step previews. The second proposal must use the first result without committing either change. Tests check two instances, a later read and another preview after a real update. Each final prediction asks for the proposed and stored values. The six tracks matched 5,880 observations outside the browser.
- The full suite and all 1,060 executable relay projects passed, including rejections of old solutions, previews that overwrite state and reports with wrong keys. The remaining 40 evaluation projects run in Node. Phone checks covered a mixed Python round and 41 individual courses in both browser engines.

Next, extend mixed practice beyond the 50 Studio and AI paths. Check that each added question is distinct from its chapter’s original exercise, and verify the submitted answer against the underlying behavior.

## Twenty-fifth delivery · Earlier coding skills in 17 workshops

The audit gained 145 code exercises and 145 blank starts with no change in lesson count. All 110 paths still pass. The tracker now distinguishes writing earlier code from typing an earlier prediction.

- Lesson seven in chapters two through ten adds a previous-chapter coding task before the current repair. JavaScript starts this sequence in chapter seven and C# in chapter five to preserve earlier foundations. Each new answer differs from all workshop answers taught in the preceding chapter.
- Frontend and React compare initial and current values in a live panel with Reset. The services, test and language exercises combine requirements that learners practised separately. SQL combines uniqueness and a foreign key without imposing the former range check.
- The lesson download keeps each source file and its supporting files. Earlier inputs and fixtures use an Earlier- prefix. Checked a partial submission, a successful solution, the repair and the downloaded files in every path with Chromium and WebKit. The 145 new worker checks, 1,216 previous checks, both 30-path prediction runs and full suite passed.

Next, bring previous-chapter work to the field courses. Check transaction logs and real board outputs where applicable and avoid duplicate exercises. Keep the two code steps separate when saving or exporting.

## Twenty-sixth delivery · Earlier field skills in 15 more courses

Each field course adds nine exercises with an empty editor. The audit gained 135 code tasks and 135 blank starts. The mixed practice tracker covers 82 paths with 280 coding exercises and 450 typed predictions.

- Data and engineering learners combine measurements on three scenarios. The board tasks pair an LED condition with a serial report. I2C and Modbus retain simulated transaction checks. The regex tasks use nine new matching rules with valid strings, near misses and exact capture requirements.
- All 280 mixed exercises accepted the reference answers and rejected a partial solution from an earlier lesson. Both browsers completed a lesson per course and checked the 32 downloads, including separate instructions and fixtures for both steps. The full suite passed.

Next, extend mixed practice to the design and workflow courses, including two-instance behavior, composition, frame-by-frame state and acceptance tests.

## Twenty-seventh delivery · Complete mixed practice across 110 paths

Lesson seven now includes a previous chapter in every path. The 50 paths with coding practice have 442 extra blank exercises. The other 60 paths have 540 typed recalls. Each path has nine except for JavaScript and C#, whose earlier chapters keep their own foundations. These changes preserve the number of lessons and the eight original audit standards.

- Added 162 exercises across 18 design and AI paths. Learners test state after a reset, combine policies, update a scene or validate a public record against missing, altered, reordered and additional fields. The earlier task has its own example and export. All 442 coding recalls passed in the browser workers and rejected a partial or earlier answer. Chromium and WebKit each completed a lesson and inspected the ZIP in every one of the 50 paths.
- Added 90 earlier predictions across Python, HTML, CSS, SQL, Linux, Git, DevOps, containers, infrastructure and reliability. The executable checks verify 45 examples with Python, SQLite, a shell and browser observations. The other 45 are short authored scenarios. Both browsers checked the ten lesson flows at 390 pixels. HTML and CSS preview tests each passed in both engines.
- There are now 7,412 typed predictions. The threshold remains unchanged and none of the 745 eligible chapters meets it. Automated coverage does not establish classroom outcomes. The new regression test checks the order, type and blank start of every earlier-chapter step.

Next, keep the same audit and extend transfer practice beyond the existing 330 changed relay briefs. Prioritize new requirements that reject a previous answer. The 770 unchanged projects still provide a blank rebuild and a chapter question. Continue to test the original solution, the new contract, an incorrect implementation and the actual offline game. Full Unreal integration, native installers, screen reader testing and learner trials remain open.

## Twenty-eighth delivery · A chance to correct a prediction

Project Relay now records the first prediction and offers a strategy hint on a miss. Try a second answer or choose **Show reasoning**. The game shows the worked answer after a correct choice or a request for the explanation. The recap distinguishes a corrected prediction from independent success. Only the first answer affects the score. A later independent round can earn credit. Code feedback stays available in the debrief.

- Tested first-try success, correction after either distractor, a second miss and opening the explanation directly on every project. The 5,500 cases cover 1,100 projects and verify one score write per question. The hint checks cover both wrong options and compare their text with the correct answer. Both browser engines also mounted all 1,100 prediction panels at 360 pixels, without horizontal overflow.
- Chromium and WebKit each played a three-project round and 41 single-course rounds, including quitting, reload, wrong answers, explicit explanations and a fresh independent retry. The ten earlier foundations and operations sequences now also check all nine Git predictions against temporary local histories. The remaining 36 delivery, container, infrastructure and reliability scenarios use authored reasoning.
- Since the 21st delivery the audit has moved from 9,509 to 9,951 coding exercises and from 4,260 to 4,702 blank starts across the same 12,369 lessons. All 110 paths still pass all eight measures. No chapter meets the separate two-thirds repetition threshold. The test runner now distinguishes earlier coding practice from the Studio recall checks.

### Checkpoint for the next run

Recheck local time before work. All course gates pass. Continue with at least 15 paths together. The largest remaining relay gap is 770 unchanged briefs. A possible group is Studios 28, 29, 30, 31, 32, 35, 37–45. For each new brief change the task the program has to perform, run authentic examples plus the previous solution and a near miss, and retain local compiler parity. Leave existing chapter projects and course credit intact. A new interface alone cannot prove that learners can solve unfamiliar problems.

Use `npm run progress:courses`, `npm run build` and `npm test`, then `python3 workshop-check.py relay workers chromium` and `python3 workshop-check.py relay ui chromium`. Repeat UI checks with `webkit`. Use `mixed` in place of `relay` for earlier coding steps. The Playwright Chromium headless shell avoids the installed Chrome updater delaying browser shutdown. Rebuild the source ZIP after changes. Full Unreal integration and installer testing are separate from these checks.

## Twenty-ninth delivery · Decisions on unfamiliar inputs

Studios 28–32, 35 and 37–45 now have 150 new Project Relay briefs. Learners start empty and calculate two results for seven inputs. The first example is visible for practice. Six further examples test decisions such as distinguishing an accepted zero from an invalid request, working out the value of seats after a rollback and comparing a measured duration with a time budget. The debrief connects the first example to the two requested outputs. The closing prediction still tests the original chapter concept.

- A first test run found that four plausible mistakes produced correct results on the old inputs. Added half-capacity, revised-capacity, negative and other boundary cases. Every requested output now varies. The offline workers and native suites each accepted 150 new solutions and rejected all 150 original solutions and 150 specific mistakes. Portable C++ tests the gate model only. The .NET API exercises use typed results and local fixtures.
- All 110 courses still meet the original eight targets. The progress generator separately counts 480 changed practice projects in 48 paths and 620 rebuilds. Both Chromium and WebKit completed a mixed round, 55 single-course rounds and all 1,100 compact prediction panels. The source audit and generated lesson directory were refreshed.

### Checkpoint for the next run

Next group of 15 paths to consider together: C#, C++, Java, Rust, Go, Lua, Ruby, PHP, TypeScript, architecture, SOLID, patterns, systems, game development and Studio 14. Keep checks for native output, previous answers and plausible mistakes. For the decision exercises use `node studio-dotnet-check.cjs` and `python3 port-native.py --mode relay --jobs 3`. Recheck local time, regenerate progress, rebuild the game, run the full suite and test relay workers, UI and compact cards. Refresh the source archive after edits.

## Thirtieth delivery · Boundary cases and change requests

The introductory C#, C++, Java, Rust, Go, Lua, Ruby and PHP courses add 80 new programs. Learners calculate two related results from seven inputs, including cases on both sides of a threshold and at equality. Four courses originally had two equivalent solutions. A new check now requires ten distinct reference programs on every path from this delivery and the last one. Native runs checked 560 input cases and rejected all 80 earlier solutions and 80 boundary errors.

Architecture, SOLID and patterns ask learners to preview proposed edits without changing the original record. Each policy is checked independently. The cases include empty changes, overrides with false and replacements of entire arrays. Systems compares two resource configurations. Game development adds charging after movement and tile effects. TypeScript covers strict types and missing values. Studio 14 uses scheduling, cancellation and failure cases. The JavaScript checks reject the original solutions and 70 plausible mistakes. The closing prediction in each exercise still tests the original chapter rule.

### Checkpoint for the next run

The progress report now counts 630 changed projects and 470 rebuilds. The 47 remaining paths can be grouped as follows.

- Core, data and AI practice (15) · py, js, html, css, sql, db, studio6, studio7, regex, fp, workai, promptai, vibeai, engai, skillai.
- Interfaces, services, 3D and testing (16) · front, react, node, back, qa, three, blender, jslibs, studio12, studio21–27.
- Devices, operations and tools (16) · pi, arduino, stm32, linux, gitops101, devops, containers, iac, sre, studio2, studio3, studio13, studio20, studio33, studio34, studio36.

Recheck local time before starting. Use `python3 relay-languages.py` for the eight languages and `node --test relay.test.cjs` for the web changes and queue. The complete checks include `npm run progress:courses`, `npm run build`, `npm test`, `python3 workshop-check.py relay workers chromium` and both `relay ui` and `relay cards` with Chromium and WebKit. Rebuild the source ZIP after editing.

## Thirty-first delivery · Predict the outcome of a changed brief

Learners now get a new requirement and a related closing prediction for all ten projects in each of 15 paths. For example, they can handle quoted commas in CSV data, explain why a submitted form omits a disabled input, distinguish passengers from seats remaining, count distinct pilots with repeat flights or decide which notice a passenger should see after a cancellation.

- Python, JavaScript, HTML, CSS, SQL, Database Design, Regular Expressions, Functional Programming, PostgreSQL and production data (Studio 6) and Accessible interface design (Studio 7) add 100 projects. Studio 6 uses local SQLite. The browser checks structure, input behavior, accessibility relationships and CSS at different sizes. A preview now resets an unavailable screen size when switching exercises.
- Working with AI, Prompt engineering, Vibe coding, Vibe engineering and Create AI agent skills add 50 projects. Ten run Python. The other 40 use deterministic offline fixtures to check sources, private fields, public instructions, interface actions and routing. They cannot assess general writing quality or the behavior of a live model.
- Each new project accepts its reference answer and rejects both the original answer and one deliberate error. The report on distinct pilots needed an extra scenario with several flights by the same pilot in one zone. Fixed eight inherited Python and JavaScript examples and added regression checks for the visible results.
- `python3 relay-core-check.py` checks 112 inputs, 20 closing predictions and 40 incorrect answers with CPython. `node --test relay.test.cjs` also executes the JavaScript, functional and regex examples for 30 predictions. `node sql-check.cjs` now exercises all 30 revised SQL projects in the offline worker.
- The full suite passed and the course audit matched the previous report. Chromium checked 1,060 worker projects. Chromium and WebKit each completed a mixed round, 80 single-course rounds and all 1,100 prediction panels at 360px, including retry and explanation behavior. Actual learner outcomes still require observation.

### Checkpoint for the next run

`COURSE_PROGRESS.md` counts 780 new briefs in 78 paths. All 110 courses pass the eight automated targets. The remaining 320 optional projects still use their original briefs. Preserve the original chapter lesson, update any displayed example and closing question, and check that a realistic mistaken revision fails.

1. Interfaces, services, 3D and testing (16) · front, react, node, back, qa, three, blender, jslibs, studio12, studio21–27.
2. Devices, operations and tools (16) · pi, arduino, stm32, linux, gitops101, devops, containers, iac, sre, studio2, studio3, studio13, studio20, studio33, studio34, studio36.

Check local time before work. Run `npm run progress:courses`, `npm run build`, `npm test` and the relevant native tests. Verify the offline game with `python3 workshop-check.py relay workers chromium` and `relay ui` and `relay cards` on Chromium and WebKit. Refresh the source archive and rebuild it independently.

## Thirty-second delivery · Interfaces, services, 3D and testing

All ten chapter projects have a changed requirement and a closing prediction in each of 16 more paths. The tracker now records 940 changed projects across 94 courses. The main course audit still passes all eight targets in every path.

- Frontend and React panels change their initial values, formatting or update rules. Learners have to restore the display with Escape and leave it alone on ArrowRight. Vue and Next.js exercises change the derived value independently of the stored count. The server projects check failed writes and the order of cache refreshes using local records.
- Node.js and JavaScript libraries add a fourth measurement or an interactive chart. Backend and Express projects check guard order, repeated writes and read-only previews. A test found that a preview route placed after its error middleware missed the intended error handler. The suite now requires a 422 response for zero and success for a valid request.
- QA and pytest require more tests that expose previously undetected faults. The chart and browser projects combine the original behavior with a new summary or event listener. Three.js, Blender and Studio 12 ask for coordinate transformations without changing the relative placement of model parts. The offline bpy adapter checks mesh properties. Full Blender and live Next.js deployment are outside this check.
- `node --test relay.test.cjs` checks 56 display, service and motion predictions and accepts reordered QA assertions. `node studio-web-check.cjs --relay` runs all 60 revised Studio web projects with temporary local dependencies, including Express and DOM checks. `python3 relay-pytest.py` verifies 50 regressions and diagnoses the missing tests in all 20 incomplete suites.
- The full suite and standalone build passed. Chromium accepted 1,060 worker solutions. Chromium and WebKit each completed 96 single-course rounds, a mixed round, and all 1,100 prediction panels at 360 pixels. Automated checks do not measure learner outcomes.

### Checkpoint for the next run

There are 160 optional rebuilds in the last 16 paths. Tackle pi, arduino, stm32, linux, gitops101, devops, containers, iac, sre, studio2, studio3, studio13, studio20, studio33, studio34 and studio36 together. Keep each earlier lesson intact, check the new brief and prediction, and reject the old answer and a plausible error. Verify real tools where available and label simulations. Recheck local time, regenerate progress and audit results, rebuild the game, run the complete suite and the browser checks, then verify the source archive.

## Thirty-third delivery · Finish the changed practice projects

The last 160 rebuilds now have a different requirement. All 1,100 chapter projects in all 110 paths have an optional changed brief, a blank editor and a closing prediction. The lessons, their rewards and all eight audit thresholds stay unchanged. The audit JSON matches the preceding delivery.

- Raspberry Pi, Arduino and STM32 projects send two ordered readings and predict a value on a button transition. Studio 20 derives a figure annotation from the actual data. `python3 relay-instruments.py` runs the Pi and Matplotlib examples through the Python code used by the worker. It checks four inputs per exercise, the Pi predictions and 40 faulty submissions. The boards model signals in software.
- Linux and Studio 2 preserve output and use it for a new report or check. Git and Studio 3 tag a baseline, inspect a second snapshot and compare both without switching branches. These tasks operate on simulated files or in-memory repositories.
- DevOps and Studio 13 add a reporting job that must run even after failure. Five assignments initially accepted a success-only job because their fixtures never failed. The simulator now compares the trigger itself. Containers includes an empty build input to distinguish existence from nonempty contents. Infrastructure plans add dependent resources and SRE reports add a service, capacity or incident measurement. These models do not operate a real cluster.
- Studios 33, 34 and 36 add profile overrides, test inputs and ownership transitions. `python3 port-native.py 33 34 36 --mode relay --jobs 3` verified the 30 solutions and rejected both the prior answer and another mistake in each native project.
- `node --test relay.test.cjs` checks every changed brief and the answers and two negative examples for 140 projects in this batch. It also checks the microcontroller predictions against their execution traces. The full suite passed, including the strict audit.

- Chromium completed all 1,060 worker projects. Chromium and WebKit each completed 109 individual courses and a mixed Python round. Both mounted all 1,100 closing panels at 360 pixels without overflow.

### Next teaching check

Some early relay projects still close with the original chapter question. Start with the 17 series dashboards in `relay-python.js`. Ask learners to predict a specific field on a different input. Verify answers against the offline interpreter and keep the user’s lesson results separate. Then check the ten other dashboard courses, decision projects and web exercises. No automated score establishes that beginners can transfer these skills on their own.

## Thirty-fourth delivery · Read the dashboard you just built

The five AI systems courses and Studios 1, 4, 5, 8–11 and 15–19 now have 170 closing questions tied to a named dashboard field. These ask about an example outside the three submitted runs. Examples include a stale capacity check, a missing chart value, a UTC date change and the first gradient update. The example may have appeared in the lesson itself.

- `relay-readings.js` identifies a field and sometimes an index, a key or a count. Each prompt includes the information needed to work through the example, two distractors and an explanation. The game avoids repeating the same explanation under Project feedback.
- The worker test ran the reference answer on the extra example, compared both returned fields to the stored trace and checked the selected value against the actual choice. All 170 matched. The full 1,060 worker checks and `npm test` passed, with identical audit JSON.
- `COURSE_PROGRESS.md` now compares each closing prompt with the original chapter question. 700 of 1,100 differ. Text comparison is a measure of coverage only.

### Next teaching check

Work on the 230 decision projects across 23 paths, then the 100 field dashboards and 70 revised web projects together. Prioritize tracing new data, explanations for common mistakes and checking the selected result against real execution. Preserve lesson credit and keep changed prompts separate from the eight audit targets.

## Thirty-fifth delivery · Trace both outputs on another input

The eight introductory language courses and Studios 28–32, 35 and 37–45 now close each project with a trace of the revised two-output program. The learner sees the declarations and can reopen their own submitted code. Both output lines count. A wrong answer prompts a check of the line that differs, or both lines when appropriate.

- There are 230 projects with six cases each after the opening example. Cases come from each program’s seven tested runs. The next input changes on the first committed prediction, including a missed prediction. Retrying or leaving a draft alone does not move it again. The input index is the only extra stored field. Restoring older saves starts at the first input.
- All 1,380 input selections and their output pairs passed the Node tests. Chromium ran all 1,060 worker projects. Chromium and WebKit completed a mixed round and 109 individual courses, checked that the second run uses the next input, and exercised 1,100 narrow prediction panels including the expanded code. The full suite passed.
- 930 closing questions now differ from the original chapter prompt. The 17 paths listed in the tracker still reuse the original question. Verify the next group against the actual returned fields and web function results.

## Thirty-sixth delivery · Check the value the program produced

The final 170 closing prompts now refer to the changed practice projects. All 110 paths have ten distinct prompts each, and every prompt differs from its original chapter question. Some paths teach the same material in different languages. The course tracker compares text within a course, so these figures measure the coverage of practice questions.

- Data structures, algorithms, data analysis, science, ML, solar, I2C, RS485, Modbus and Network+ ask learners to trace an individual field or nested value. The questions specify the relevant observations. Some use a subset of the first run to keep the arithmetic manageable. The worker check follows the named field in the returned report, including list positions and rounded measurements.
- Architecture, SOLID and Patterns compare a proposed change with the original policy. Systems tests expanded service capacity. TypeScript, game development and Studio 14 trace boundary values, movement and completion order. The Node tests execute all 70 revised functions, including TypeScript compilation and state changes across several moves.
- Comparing only with the original lesson missed repeated prompts within five paths. Pi, Arduino and STM32 now specify the input and first report expression. Studio 12 specifies the local motion and offset. Studio 36 includes the setup and six operations and rotates through different ownership examples across chapters. Check every exercise with `node --test relay.test.cjs`, and run `python3 relay-instruments.py` with Matplotlib for the Pi and figure examples.
- The full suite passed. All eight original audit results match the previous delivery. The new tests check prompts and example outcomes independently of those targets. A passing test can still miss an unclear explanation, a misleading distractor or a correct approach rejected by a limited simulator.

### Next checkpoint

Read local time before making changes. The planned Project Relay coverage work is complete. Keep progress generation, strict tests, both phone-width checks and a clean install of the source archive in the release checks.

1. Inspect feedback after realistic failures across the 17 paths in `relay-observations.js`. Look for hints that give the answer directly, messages that mention an internal name instead of an observable problem and alternative valid solutions that fail the grader. Check the same behavior in the chapter project and practice.
2. Revisit mixed practice. The 60 paths using written predictions in lesson seven may benefit from a short coding task where a suitable runtime exists. Choose at least 15 related paths and retain each earlier chapter’s actual skill.
3. For the five-beginner playtest proposed in the review, start from a fresh profile. Observe a first lesson, a recovery from a mistake and an unaided change to the task. Ask learners what they expected before each run and what changed after feedback. Record the step where assistance became necessary. Repeat with another input after a break. These sessions have not been conducted.

### Learner report · Python 17

The old warm-up expected a two-argument print before the lesson introduced it. Recall now uses lesson 10’s two separate print calls. The next screen demonstrates the same label and number on two lines and then on one line using a comma. The prerequisite links point to lessons 10, 11 and 15. The packaged Python checks and the phone-width Chromium and WebKit checks reject a one-line recall, accept a two-line reply, then accept the one-line calculation. All 110 audit rows remain unchanged.

The final relay browser checks above passed on both engines, including all 1,100 panels at 360 pixels. For the next teaching review, prioritize predictions that assume syntax introduced later. Passing an execution check alone cannot detect that sequencing error.

### Python recall follow-up

All nine Python recall exercises now name earlier examples. Lesson 67 uses whitespace splitting and indexing as taught in 57 and 59. The earlier exercise assumed comma-delimited parsing and unpacking. Lesson 87 asks about the first occurrence of the second tag, so copying the first-row result of the worked example fails.

- `python-foundations.test.cjs` runs the examples and predictions with the packaged interpreters. `basics-check.py` also parses each prediction with Python's AST and compares its calls, argument counts, operators and selected syntax against the earlier examples. Both Chromium and WebKit completed the lesson 17 transition with keyboard input, incorrect and correct attempts and an exported prediction. The full suite passed with unchanged audit results.
- This checks nine spaced recalls, not all Python lesson explanations or all 110 paths. Continue with analogous prerequisite checks in other paths. Look for new syntax or tools inside a question presented as a review, and check the actual teaching screen before the question.

## Thirty-seventh delivery · Teach the operation before asking for a prediction

[The sequencing review](COURSE_SEQUENCE.md) lists 62 revised review questions across 19 paths. Shared teaching changes also cover worked inputs, reading the result and context that was previously hidden. All 110 main paths now run through `sequence.test.cjs`. Keep the eight original audit targets separate from this check.

For the next review, use the examples in the report to watch a beginner work from the guide to a prediction. Check whether they can explain each step before opening a hint. Prioritize unfamiliar syntax inside otherwise familiar expressions and the first prediction after changing tools.
