# Teaching improvements · 20 December 2026

The implementation follows [Neon's review](TEACHER_REVIEW_AND_CODEX_PLAN.md). All 117 paths now pass both the eight structural checks and the nine teaching checks. The final eight batches are documented below. These results measure automated checks, not how well a new learner understands a lesson.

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

### Checkpoint after Batch C

The teaching audit still flags 1,556 possible prerequisite problems across 85 courses, 9,381 repeated explanations, 3,400 repeated hint introductions, 6,688 long goal lines and 4,222 possible repetitive exercises. Review those in context. The zero compact-object flags do not guarantee that every question reads naturally.

The next steps at this checkpoint were the JavaScript DOM and asynchronous work in 51–100 and the six Python projects in 101–201. Align the optional Debugging projects with the script progression, then continue the AI mini-builds, core wording, navigation, mastery map and new computer science courses from the review.

## Batch D · JavaScript 51–100

Rebuilt 50 lessons around real browser elements, forms, keyboard events, lists, persistent state, asynchronous requests, closures and JavaScript modules. Learners can inspect the starting HTML and use Try page before submitting. A private storage adapter simulates reloading within a check. The feed is local and includes failed, empty, malformed and successful replies. A new run resets the lab. The five projects have new independent checks, review tasks, changed requirements and edge cases. Earlier links and progress keys are retained. The sequence scanner now reports zero JavaScript candidates for its supported operations. It cannot check every concept.

The separate issue at Debugging 83 now has a worked example of zip. The current additional examples cover 162 lessons across 39 courses, after removing inserts for retired JavaScript tasks.

`browser-check.py` passed 68 page, review and project exercises in each engine, including wrong answers, five additional project scenarios and two standalone exports. The built game passed `teacher-check.py` at 390 and 1280 pixels on Chromium and WebKit, including preview and submission in JavaScript 51. WebKit can suppress focus in a sandbox, so the check also recognises a focus request on the correct input. The full test suite passed.

## Batch E · Python 101–201

The 101 lessons build six projects. Download the ZIP after a delivery lesson and run `python3 app.py` in its extracted folder. Use `python3 test_project.py` to check edits. Practice in the game uses a temporary directory per check. The desktop task list and journal retain their files between launches.

| Lessons | Project | What the learner demonstrates |
| --- | --- | --- |
| 101–120 | Command-line task manager | Preserve task names with spaces and reopen a saved list |
| 121–132 | Stock converter | Read quoted CSV, aggregate counts and identify rejected records in JSON |
| 133–152 | Note search | Build a word index, rank results and preserve the original text |
| 153–171 | Bike hire | Model state with classes and write tests that catch faulty implementations |
| 172–181 | Log reader | Raise specific errors and recover one row at a time |
| 182–201 | Trip journal | Connect earlier helpers to search, editing, persistence and recovery |

The supplied helpers are working reference implementations of earlier steps. Learners can inspect them even if they skipped a lesson. Later tasks remove starter code and the six deliveries reserve additional inputs for submission. Corrected early examples of lower, len and all, separated feedback in lesson 2 and shortened eight directory objectives. The editor keeps the full requirements.

Python passes all nine automated teaching checks. The full test suite now enforces this. The checks recognise a limited set of constructs and cannot judge every explanation. The project checks passed 101 correct and 101 incomplete or faulty submissions each in native Python, Chromium and WebKit. All six exported applications ran in native Python. The two persistent apps were reopened. The phone and desktop walkthroughs in both browsers tested a failed preview, a different correct solution and the downloaded ZIP for lesson 201.

## Batch F · Git and Linux 1–104

Wrote 208 hints and 208 explanations for successful submissions. Git learners check the index, working files, history and release labels. Linux learners inspect paths, streams, process lists, scripts and reports. Each lesson looks up its feedback by title. Tests verify that the actual hint function returns each clue, that it omits the full answer and that no two lessons in a course share a hint or success explanation. Both simulators passed their 104 exercises and five capstone stages. Python, Git and Linux now have all nine teaching checks enforced by `npm test`.

### Checkpoint after Batch F

The shared structural audit remains green on 110 courses. The stricter scan still finds 1,550 possible teaching-order issues across 83 courses. Check the HTML, CSS, SQL and Debugging examples first. The word “with” in a question, for example, can mean plain English or a Python statement. Review the actual exercise and its prerequisites before changing it.

The catalogue also has 9,065 repeated explanations, 3,202 hints containing the introduction, 6,674 long goals, 921 repeated chapter openings and 4,111 possible repetitive coding tasks. These counts overlap. JavaScript after lesson 100 still needs practical work. Complete the core teaching pass, then continue the AI mini-builds, navigation, mastery map and computer science courses in the review.

## Batch G · HTML, CSS and SQL

Rewrote the success feedback for 78 HTML, 78 CSS and 82 SQL exercises. The last 28 of these also received specific first hints. The registration and standings briefs now fit the directory and retain the criteria in the editor. All three courses pass the nine teaching checks alongside Python, Linux and Git. The tests require each of the 238 exercises to have its own explanation and a working hint.

Eleven missions now include an extra worked example before the assignment. The same code is visible when resuming a mission and is counted by the sequence checker. HTML 68 also demonstrates a disabled field next to a read-only one before the review in 97. Two Debugging predictions used the English word “with” in a formatting instruction. Clarified that sentence without changing the Python checks. The teaching-order scan now flags 1,535 candidates across 79 courses.

Both Chromium and WebKit passed 264 HTML and 262 CSS preview cases each. Phone and desktop walkthroughs checked the extra examples in HTML 73, CSS 23 and SQL 12. The full test suite passed, including 312 SQLite submissions.

## Batch H · SQLite practice

Try SQL now runs an ungraded draft on the starting records for all 82 editor workshops. It does not consume an attempt or reveal expected rows. Submission still starts in a fresh database and uses the original checks. Data-change labs keep their original statement and table restrictions. Reports support one query and an optional index for comparison.

Lesson 46 lets learners run the inner query and its outer filter separately. Lesson 98 compares actual SQLite plans before and after an index. An index on the wrong column is a useful experiment. The plan shows how SQLite accesses the data and does not measure elapsed time.

All 406 worker submissions passed, including resets, alternative indexes, invalid statements and original graded submissions. Chromium and WebKit at 390 and 1280 pixels checked the comparison, verified unchanged progress and completed the graded pilot query. The full suite passed.

## Batch I · HTML and CSS practice

The 78 HTML and 78 CSS editor workshops now offer an ungraded preview. A draft can be incomplete and does not consume an attempt or mark a lesson complete. The CSS comparison workshops retain phone, tablet and desktop frames and let learners inspect differences between their computed styles and the target. The final eight CSS labs also export a matching HTML file beside the learner’s stylesheet.

CSS 100 extends the toolbar into a departure board. ByteQuest supplies the HTML, including two boarding panels, a labelled seat control and a reset button. The learner writes a responsive layout, focus indicator and shared colour rule. The checks resize on both sides of 640 pixels, simulate a new theme colour and check for overflow at double text size. Existing completion keys stay in place. A separate draft key keeps the older toolbar solution out of this changed exercise.

Chromium and WebKit each passed 342 HTML and 346 CSS preview cases. The walkthroughs checked ungraded drafts, the completed project, native controls and the downloadable HTML, CSS and brief. The tests include fixed colours that look right until the theme changes and breakpoints that miss by one pixel.

## Batch J · Debugging 51–100

Learners now reproduce a bug, save a failing case, parse a report, trace balances, compare logs and test a function. The editor continues to supply x and read result. Functions first appear in lesson 91, with an explanation of calls, local names and missing return values. Lesson 100 asks learners to identify the failing rows in a seat allocation report. The runner grades behaviour and accepts alternative algorithms.

All 100 Python exports and 99 prediction snippets passed. Chromium and WebKit each ran all 100 reference scripts and rejected broken or unfinished drafts. The full suite passed with Debugging added to the stricter checks.

## Batch K · JavaScript 101–200

All 100 advanced lessons now have a specific directory goal. The 66 generic coding contracts became named functions, each with a small editable case, a worked explanation, a hint and a runnable JavaScript export. These include undo history, subscriptions, request order and form encoding. Existing decision labs and test design exercises stay in place. Four earlier project briefs are shorter in both the editor and the directory.

All original grading inputs plus the new cases passed. Tests cover mutation, malformed input and exports. Chromium and WebKit ran all 66 functions and rejected unfinished drafts. Walkthroughs in both engines at 390 and 1280 pixels verified a changed input, an invalid input, unchanged learning progress during practice and a successful graded submission. The full suite passed.

## Batch L · AI projects and worked calls

Five chapters now build a departure-time estimate, a word counter, a next-word predictor, a keyword search and a prompt evaluator. The 35 new scripts include empty inputs, ties, cases where no evidence is available and mistakes that cancel each other out. Each chapter keeps its interactive experiment. The next chapter revisits the previous project with a fresh prediction.

All 100 repair and rebuild lessons across the five Python AI courses now demonstrate the called function on another input before asking for a prediction. The check runs each demonstration and question against the reference code. The projects are deliberately small. Word overlap is a retrieval baseline and the prompt evaluator checks short route codes only.

Python passed 135 exported test suites, 139 script predictions and 100 worked calls and predictions. Chromium and WebKit each passed 301 positive and 301 negative checks across batches J–L. The full suite passed. The unchanged audit counts 1,540 possible teaching-order gaps across 79 courses, up five from the previous checkpoint. Inspecting the five AI courses showed the remaining flags there are English words such as “with” and “break” in questions. The heuristic treats these as Python keywords. The audit also reports 8,761 repeated explanations, 3,102 repeated hints, 6,579 long goal lines, 911 repeated chapter openings and 3,960 possible repetitive coding tasks.

## Batch M · Find a course or game

Learn opens with eight suggested starting points. Core marks the courses covered by all nine teaching checks. The first chapter time of 30–60 minutes is a planning estimate, not a measured average. Course and project badges distinguish interactive labs, practice previews, browser projects and tracks with computer builds.

The default library groups six object-oriented courses under one entry and ten AI courses under four entries. Expand an entry to choose a course, then use the outline selector to switch. Filters still list individual courses. Search now includes project tracks. The 45 tracks remain separate in Projects and are linked from their parent outlines. Nothing was deleted or merged in storage.

The logo returns to Learn. The header groups Learn, Projects, Island and Arcade. Arcade includes Last Ferry, Cargo Yard and Reef Rally. Existing shortcuts remain available, including the tools in Extras. Level Studio is also linked from Lua. Chromium and WebKit passed the library and Arcade walkthroughs at widths 320, 390 and 1280. The full suite and the teaching walkthroughs also passed.

## Batch N · Sunrise Bay

All 80 chapter projects from the eight core paths now power signal masts across the ten existing landmarks. The first saved program, halfway point and completed set change the mast. The story economy stays independent. From a successful project, visit the landmark and choose its programs button. Run saved code on demand using the lesson runtime. Console projects accept new input. Other projects use the lesson fixtures. Replaying never awards lesson credit.

The full suite passed. Chromium and WebKit each ran all 80 saved programs. The deployment walkthrough used a learner's own Python program at phone and desktop widths, reloaded the game, changed the input, verified its output and checked that XP stayed constant.

## Batch O · How Computers Work

The optional foundations course adds 80 lessons in eight chapters. The first switch, colour mixer, pixel grid, half-adder, file simulator and miniature CPU all work offline. The final harbour packet ties together ASCII, RGB and memory. Five programming tasks check the behaviour of a learner’s instructions on six sets of starting values. The machine stops after 64 steps.

Visual lessons have their own experiments, drafts and guided solutions. A first completion earns 10 XP or 5 after opening the solution. These short courses have no separate ten-chapter relay or island project series. They appear in the lesson directory, coverage and curriculum review. The structural and teaching thresholds are unchanged. Dedicated tests cover the miniature language because the general teaching-order scanner does not understand it.

The full suite passed. Chromium and WebKit checked every lesson at 390 and 1280 pixels, including incorrect answers, repeat credit and a saved alternate program.

## Batch P · Logic & Math for Programmers

The second visual course adds 60 lessons after basic conditions. Learners write Boolean expressions and test every pair of inputs. Other labs explore sets and duplicate rows, remainders, step counts, routes through a directed graph and every return from a recursive sum. The sequence audit now checks the byte machine instructions and Boolean operators against examples learners see before the question.

The full suite passed. At phone and desktop widths Chromium and WebKit each checked all 140 visual lessons, including wrong answers, saved programs and repeated submissions. Both browsers also passed the library and island project walkthroughs.

## Batch Q · Hints, chapter records and rewards

All 140 new lessons have a distinct free hint. Daily goals now count each completed visual lesson once. Guided solutions give reduced credit that persists across attempts. Completing the ten lessons in a chapter produces a recap and an exportable record. The harbour signal project also counts toward the weekly project goal.

The offline walkthroughs in Chromium and WebKit at 390 and 1280 pixels tried both levels of help, checked the 14 chapter recaps and confirmed the daily count after all 140 lessons. The library and island checks passed again. The general sequence audit still flags 1,540 candidate steps across 79 older paths. Its keyword matches need manual review.

## Batches R and S · How the Internet & Web Work

R covers the first 40 lessons. Learners inspect addresses, DNS, delays, requests and JSON. S adds 40 lessons on sessions, TLS, browser rules and five repairs. The lab uses fictional hosts. Token verification and certificate results are simulated. It never sends credentials or requests over a network. The request exercises use a short classroom format with supplied bodies.

## Batches T and U · Secure Coding Basics

T introduces validation, bound SQLite lookups and safe text display in 30 lessons. The markup comparison uses a fixed example in a sandbox. Learner input always stays text. U adds 30 lessons on secret handling, permission decisions and release reviews. The SQL and DOM assignments teach a specific statement form. The checker accepts spacing variations but is not a general SQL or JavaScript evaluator.

Both browsers passed 280 visual lessons at 390 and 1280 pixels. The walkthrough checked a name with an apostrophe in a real local SQLite table, text containing markup and a denied request for a different rider’s order. The full suite passed for 114 paths.

For reference, see [MDN on HTTP status](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status), [MDN on CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS), [OWASP on parameter binding](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html), [OWASP on password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) and [OWASP on authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

## Batch V · From Browser to Local Projects

The 50 lessons cover working folders, environments, error reports, a debugger and a reviewed change. Commands use simulated Unix-style paths and project names. No terminal or Git hosting account is needed. The practice tasks check specific commands, including their options and case.

## Batch W · Operating Systems & Concurrency

The 40 lessons cover process isolation, open files, memory, shared updates, deadlock and scheduling. Learners can reproduce a lost increment in two different orders, enable locking, then schedule a retry. The model gives one read or write to each turn and treats a blocked attempt as a turn.

## Batch X · How Programming Languages Work

The 40 lessons show a working scanner, parser and bounded evaluator. Learners write expressions, bindings, branches and single-argument functions in a tiny language. They inspect an interpreter and write programs for it. Implementing an entire interpreter independently remains an extension. Seven different inputs check each runnable task.

The suite passed. Both Chromium and WebKit tested every visual lesson at widths 390 and 1280, including the debugger, lock behaviour, syntax tree, guided credit, chapter recaps and saved progress.

## Batch Y · Worked examples and teaching order

Across all seven visual courses, learners can now search earlier examples from a lesson without losing their draft. Every chapter ending and selected multi-step exercises link to specific earlier examples. The course guide searches titles and teaching text. Both help options are free. A final program completed independently can count towards the weekly project goal.

The teaching-order scan now recognises selected HTTP actions and headers, local terminal commands, thread schedules and mini-language operations. It flagged three questions that introduced ls or the multiplication sign too early. The examples now explain those first. The mock timetable uses its own read-only endpoint so that the booking service can consistently accept POST.

All 117 paths pass the eight original checks. Fifteen pass the nine teaching checks as well. There are 72 Academy courses with 8,279 numbered lessons, plus 45 Studio tracks with 4,500 activities. Automated checks cannot measure whether a beginner understands a concept. In particular the syntax scan covers selected terms and the visual labs use small, constrained task languages.

## Batches Z through AG · Studio

These eight batches cover the 44 Studio tracks after Debugging for Beginners, with 100 activities per track. All now start with a short explanation and a different example to try. Both options explain the answer. The learner can skip the warm-up or try both options without spending an attempt, changing progress or receiving guided credit.

Each activity gets a shorter objective, a first step, an optional way to reason through the subject and feedback after passing. The shared teaching code applies to all 4,400 activities. Individual changes include worked examples, new prediction inputs, named calculations and project-specific Python functions. This was a combination of shared improvements and targeted edits. It does not establish that a teacher has individually reviewed every lesson.

| Batch | Studio paths | What changed |
| --- | --- | --- |
| Z | 28–30 | .NET, ASP.NET Core and LINQ exercises introduce named values. A booking example traces the size of a shortage. Earlier review still asks about the printed expression. |
| AA | 31–35 | Database examples distinguish pending objects from stored rows. JUnit shows the method under test and a separate worked call. Maven introduces a project name using a small XML example. |
| AB | 36–41 | Ownership traces use fresh inputs. Optional values, error outcomes, borrowed data and timer readings have small examples. Reports keep their meaning when declarations move. |
| AC | 42–45 | Kotlin, Swift and Dart use named properties and results. PHP examples cover string operations, totals, missing values and zero. |
| AD | 4–5, 8–11, 18–19 | Python automation, services, analysis, forecasting, energy and model labs use chapter-specific functions. Follow-up predictions ask learners to interpret a total, final response, error threshold or gradient sign. |
| AE | 15–17, 20–22 | Django, Flask and FastAPI use explicit report contracts. Plotting introductions distinguish the chart, axes, data and layout. pytest shows the implementation and explains a worked case before prediction. |
| AF | 23–27 | Next.js, Express, Vue, D3 and browser work starts with a small state, request, scale or selector problem. Examples distinguish a missing request field from a supplied zero. |
| AG | 2–3, 6–7, 12–14 | Shell, Git, database, accessibility, 3D, delivery and concurrency gain first examples. Concurrent schedules now return named results such as submission and completion order. |

### Verification and limits

- All 117 paths pass the original eight checks. The stricter nine teaching checks pass on **59 of 117**, up from 15. They are enforced in `npm test` for those 59, including all 45 Studio paths. No audit threshold changed.
- The teaching-order scan fell from 1,540 candidates in 79 paths to 411 in 48. Studio has no remaining scanner flags. Some changes resolved ordinary English words being misread as code. A scanner cannot tell whether the worked example is sufficient for a beginner.
- Run `node --test studio-teaching.test.cjs` for the shared teaching checks, 840 native report exercises, 1,100 Python activities and 100 concurrency activities. Named declarations can be reordered. Old print-based answers still work in those native labs. Changed editor contracts start with fresh drafts.
- Run `python3 workshop-check.py chromium warmups` and repeat with `webkit`. Both checked 44 introductions at phone width, both answers and unchanged saved data. With `series ui`, `framework ui` and `portable ui`, both browsers exercised projects and capstones across the three groups, including downloads, mixed practice and failed drafts. Chromium worker tests checked 5,200 reference answers and the supplied nonempty drafts across the three groups. They also checked 1,060 relay answers. All 110 Python chapter projects rejected an incorrect key and an incorrect value and accepted reordered entries.
- `python3 studio-report-check.py` exercised all 1,100 Python lesson exports with valid and incorrect answers. The 660 multi-result exercises read dictionary keys. The 14 projects in `series-native.py` also passed positive and negative tests. These checks cover the NumPy exercises in the two model courses. Separate PyTorch and TensorFlow projects require their own environments.
- `python3 port-native.py --mode all 37 38 39 43` compiled 40 C++ and Swift chapter downloads and rejected a wrong implementation in each. The other native SDKs were not verified in this pass.

## Batches AH through AO · 32 more courses

The strict teaching checks now pass on 91 of 117 paths, up from 59. The original eight checks still pass on all 117. The thresholds and the sequence scanner are unchanged. The wider scan fell from 411 possible teaching-order gaps across 48 paths to 173 across 21. Another five paths have only other teaching flags. Some flagged words were ordinary prose. Zero flags cannot establish that a complete beginner will understand a topic.

| Batch | Paths | What changed |
| --- | --- | --- |
| AH | ds, algo | Each chapter starts its workshop with a small unscored question. Trace a stack, a queue or a search boundary before writing a function. |
| AI | regex, fp, data | Practise patterns against short strings. Compare a transformation with its original input and distinguish a missing observation from an absent row. |
| AJ | science, ml, solar | Follow columns, units and sample boundaries in runnable examples. Identify which rows can influence a fitted model. |
| AK | pi, arduino, stm32 | Practise reading simulated device inputs and compare a worked program with a draft on the same tick sequence. |
| AL | i2c, rs485, modbus, netplus | Inspect addresses, intervals, responses and subnet fields separately. Read named measurements in the results panel. |
| AM | devops, containers, iac, sre | New starting questions and guidance on job dependencies, network access, resource changes and incident measurements. Numeric feedback shows the values for the three scenarios. |
| AN | front, react, db, back, qa | Introduce operations in earlier missions, trace visible output and request data, and identify which faulty implementations a test caught. |
| AO | oop, objpy, objjava, objjs, objcs, objcpp, three, blender | Use two instances to distinguish changing one object from changing both. Check scene positions against the correct vertical axis. |

The shared teaching changes reach 2,356 main workshop lessons. They include 113 optional questions, 110 chapter opening examples across 11 paths and separate explanations for 51 pairs of prediction and design questions. Many prompts are shared by course or exercise type. Individual lessons still benefit from learner testing.

750 main exercises now ask for a function named for its job. Of these, 310 return several named values. A learner can reorder results, inspect the label and value together, and find a missing key or incorrect calculation. The lab can run its worked example without replacing the draft or scoring an attempt. Regular expressions retain the live match view. Exercises whose function signatures changed open a separate draft.

### Verification and limits

- `npm test` includes the 91 strict paths and `academy-teaching.test.cjs`. It checks the card choices, question explanations, example signatures, answer separation, named results and JavaScript failure cases.
- `python3 workshop-check.py chromium warmups academy` and the WebKit equivalent checked both responses on all 113 cards at phone width, including unchanged saved data.
- `python3 field-lab-check.py chromium` and the WebKit equivalent ran 1,105 answers, the Python drafts and examples, 30 LED predictions, a project and a capstone in each of 15 courses. The 100 Python chapter reports accepted reordered keys and rejected wrong names and wrong values.
- Chromium checked 442 mixed exercises, 1,231 workshop exercises and 1,130 design exercises against the browser workers. Mixed practice also ran through the interface in 50 courses, including the export files. The operations walkthrough covered all four project rooms. These checks use the offline simulators. They do not verify physical devices or external SDKs.

## Batches AP through AW · remaining 26 paths

All 117 paths now run under the strict teaching checks in `npm test`, up from 91. No audit rule or threshold changed. The sequence scan went from 173 possible gaps in 21 courses to zero. Earlier code examples now cover operations such as converting a Node.js argument to a number, narrowing a TypeScript value and returning a result from a Python function. Other flags came from words such as “try” in prose. The wording now makes the intended action clearer. The scanner can recognise an operation but cannot tell whether the explanation is enough.

| Batch | Courses | What learners can do |
| --- | --- | --- |
| AP | node, ts, jslibs | Run a worked example on the selected input, compare a draft and use a function named for the task. Practise conversions, collection operations, type checks and events. |
| AQ | cs, cpp, java | Store several results in named variables. Trace a smaller example before predicting an output. Compare empty and populated inputs in advanced implementation feedback. C# Boolean values now keep their capitalisation when joined to text. |
| AR | rust, go | Practise ownership, errors, shared storage and concurrency decisions. Check a calculation using different starting values before submitting it. |
| AS | lua, ruby, php, game | Distinguish a saved false value from a missing one, trace collections and compare player movement, blocked inputs and energy changes. |
| AT | arch, solid, patterns, systems | Check a policy and its caller separately. Explore order, overlapping conditions, repeat calls and a small numerical example of a worker queue. |
| AU | workai, promptai, vibeai | Diagnose a wrong field, private information, an incomplete record or an incorrect response format in the local instruction simulator. |
| AV | engai, trainai, llmai | Check acceptance conditions, keep evaluation rows separate and name model measurements. Compare worked calls before repairing and rebuilding a function. |
| AW | ragai, agentai, skillai, evalai | Follow source IDs, permissions, repeated actions, skill activation and evaluation results using examples and named reports. |

### Scope and verification

The teaching layer reaches 2,098 main workshop lessons. This combines original examples and shared teaching logic. There are 98 optional warm-ups, 1,193 runnable demonstrations, 655 named JavaScript or TypeScript tasks plus 117 earlier-chapter checks, and 143 multi-value exercises in five compiled languages. Of the 315 AI exercises using named Python functions, 180 return dictionaries. These counts overlap.

- `node sequence-audit.cjs --strict` and `npm test` passed. The new tests check both choices, distinct hints and success text, entry points, return fields and 200 assistant tasks. Each simulator exercise rejects private data, a bad missing-value rule, duplicate instructions, an invalid format and a missing format.
- `python3 workshop-check.py chromium warmups applied` and its WebKit equivalent checked 98 optional cards on a phone layout, including both responses and unchanged saved data. Both engines also ran workshop and design project walkthroughs.
- Chromium workers checked 1,231 workshop exercises, 1,130 design exercises, 2,050 series exercises, 1,060 relay exercises and 442 mixed reviews. They checked supplied incorrect drafts, runnable examples and missing result names. The design and workshop counts include unchanged neighbours.
- `python3 studio-report-check.py` tested 1,415 downloadable Python checks locally, including 315 AI exercises. Each accepted its reference answer and rejected a wrong answer. Other language checks used the offline classroom runners. This pass did not compile each course in an external SDK.

### Next review

No batches remain in this course audit. The next useful evidence is an observed first attempt. Ask a new learner to explain what will change before running the example, predict the result on another input and solve a similar task after closing the guide. Start at Python lesson 17, Node.js lesson 2, the first C# multi-value activity and the first AI lesson that switches from instructions to code. Record unfamiliar terms and the first point where the learner needs to guess.
