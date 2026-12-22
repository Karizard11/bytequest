# ByteQuest 13.5

**A free game that teaches coding from scratch.** Pick a language, type your first line of code and watch Sunrise Bay light up. From there, Byte and the harbour crew take you from your first `print` to real projects across 117 courses.

- **Free, with no ads, no account and no tracking.** The standalone game makes no network requests. The hosted edition downloads game files and keeps progress in your browser.
- **Works offline.** Python, SQL, PHP, Ruby and the other runtimes are built in, so it runs without an internet connection.
- **Learn by playing.** Your code drives what happens on screen. Hints and retries never cost XP.

## Download

| Platform | Download |
|---|---|
| **Android** (9 or newer) | [ByteQuest-Android.apk](https://github.com/Karizard11/bytequest/releases/latest/download/ByteQuest-Android.apk) |
| **Any browser**, no install | [ByteQuest.html](https://github.com/Karizard11/bytequest/releases/latest/download/ByteQuest.html): download it, then open it |
| **Windows** | [ByteQuest-Windows.zip](https://github.com/Karizard11/bytequest/releases/latest/download/ByteQuest-Windows.zip) |
| **Mac** (Apple Silicon) | [ByteQuest-Mac-Apple-Silicon.zip](https://github.com/Karizard11/bytequest/releases/latest/download/ByteQuest-Mac-Apple-Silicon.zip) |
| **Linux** (x64) | [ByteQuest-Linux-x64.tar.gz](https://github.com/Karizard11/bytequest/releases/latest/download/ByteQuest-Linux-x64.tar.gz) |

Installation steps and checksums are on the [latest release page](https://github.com/Karizard11/bytequest/releases/latest).

## What's new in 13.5

- Phones use a native text editor with line numbers, undo and code shortcuts. Search courses in the in-game picker.
- Build a live radio badge in JavaScript. Try rover telemetry in Rust, dispatch routing in Go, a Lua treasure game, a Ruby scoreboard or PHP registration forms.
- Hosted play downloads optional labs on first use. Run a lab online once per release before using it offline.

## Earlier changes in 13.4

- Choose Adventure from the first tab or the ByteQuest logo. Start with one of nine flagship tracks in Library, or search all 117 paths.
- Keep Byte in view as your Arcade code runs. Tap variable and function names above the phone keyboard, try Snap Blocks through lesson 80, and see Sunrise Bay grow on the Mission tab.
- Open Scratchpad from the desktop toolbar. Drag the divider to resize the editor and press Ctrl or Cmd + / to toggle comments. Save an “I made this!” Trophy PNG from My Creations, Sky Painter or Neon Banner.
- Send a class directly to `#play/py/1`, `#play/js/1`, `#play/cs/1`, `#trail/html`, `#blitz`, `#island`, `#arcade` or `#library`. Lesson numbers start at one.
- Courses load as needed. Browser profiles migrate to IndexedDB when opened. Export a JSON backup before moving to another browser, file location or web host.
- Android 13.4.0 includes optional haptic feedback, background pausing and Auto Backup rules. Reduce motion also switches off haptics.

## What's new in 13.3

- Watch Byte and the Bug Boss while you run code on a phone. Expand Goal above the editor to check your task.
- Tap a code shortcut to type a symbol, insert a common call or undo an edit. Settings lets you switch autocorrect and automatic capitals back on.
- See levels, ranks, badges and milestone chests as you earn them. Equip new gear from the celebration card.
- Follow the requirements for each capstone and bring your previous code into the next stage.
- View, copy or export the optional playtest log from Settings.

## Highlights from 13.2

- **Choose your first course** on the pier: Python, JavaScript, HTML, CSS, SQL, C#, Java, C++, Rust, Go, Lua, or browse all 117.
- **Any course on the Adventure Trail**, with the Sunrise Bay crew, Bug Boss stops, the Field Notebook and My Creations.
- **Stages driven by your code:** harbour neon signs, ferry ticket kiosks, drawbridge gates, Bug Boss battles with HP bars, and live previews for web and visual lessons.
- **Pixel-art Byte and one Workshop Shop** for hats, visors, shell paints, emotes and pets.
- **Learning tools in every code course:** Snap Blocks and Break It on Purpose dares, X-Ray step tracing for Python and JavaScript, and programmable fireworks and neon-sign sandboxes.
- **Explorer profiles** so several people can share one device, a forgiving 7-day Supply Boat calendar, a daily Glitch Bounty and Bug Blitz arcade mode.
- **Faster:** the first screen is ready in about a quarter of a second and uses about 6 MB of memory.

See the [release history](CHANGELOG.md) for earlier versions.

## What you can learn

The **Library** holds all 117 paths: 72 Academy courses and 45 Studio project tracks. They cover programming languages, web development, databases, Git, Linux, operations, hardware, data science and AI. Every path is checked automatically for teaching order, worked examples before exercises, and chapter projects.

New to computers? Start with **Library → How Computers Work**. Its 80 lessons include a byte machine with a limited instruction set and a harbour signal project. After practising conditions, try the 60 lessons in **Logic & Math for Programmers**. The seven visual courses also cover web requests, defensive programming, project setup, operating systems and how programming languages work.

The **Adventure** tab and ByteQuest logo both open your trail. See the [player guide](Read%20me.md) for projects, scoring and runtime limits.

## Platforms

ByteQuest runs as a single offline web page in Chrome, Edge, Safari or Firefox. It's also packaged for Android 9 or newer, Windows, macOS on Apple Silicon and Linux x64. To build the browser version yourself, follow [Build and play](#build-and-play) below.

## Licence

ByteQuest is free and open source under the [MIT licence](LICENSE). Teachers, schools and anyone else can use it, share it, adapt the lessons and build on it. The MIT licence covers ByteQuest's own code, lessons and artwork. Bundled third-party components keep their own licences. These include the language runtimes (the PHP runtime is GPL-2.0-or-later), the Python packages, editor libraries and fonts. The build collects their licence texts into the game's credits from `science/notices.txt`, `science/studio-notices.txt` and each npm package in `package-lock.json`.

---

# Developer guide

Run `python3 checks/visual-check.py` with Playwright installed to check every answer, failure and repeat submission in the visual courses in Chromium and WebKit.

## Goals and rewards

Open the XP counter for the Workshop Shop, optional daily goals and your badge collection. Hints and retries keep full XP. Spend Sparks on Byte and companions. Daily goals start off. A new lesson counts once, including when its last stage is completed out of order. Goals, weekly quests and cosmetic unlocks work offline. See [the player guide](Read%20me.md) for the scoring rules.

`src/state/rewards.js` handles local calendar days, awards and unlocks. `src/adventure/rewards.js` connects them to the course list, progress dialog and chapter recap. `edge-cases.js` pairs each prediction with an explanation and, for Python and JavaScript, an additional worker input. Keep the correct option first in the data. The game shuffles the options. Run `node --test tests/rewards.test.cjs` after changing a rule.

## Repository layout

The game shell and domain content live at the root. Adventure, curriculum planning, lessons, play tools, feedback, island systems and profile state live in `src/`. Node tests are in `tests/`, Python browser checks in `checks/` and developer documents in `docs/`. See the [code map](docs/code-map.md) to find the module for a feature and the [playtest guide](docs/playtest-guide.md) to run a session with beginners. **Settings → Playtest log** records a session on the device for that guide.

## Host the PWA

After installing dependencies, run `npm run build:web`. Deploy the contents of `../outputs/web/` over HTTPS with the included Cloudflare Pages `_headers` or Vercel configuration. Use the same origin for updates. The first service worker installation caches roughly 14 MiB. Lab packs are cached when used. Wait for installation and the first lab run to finish before going offline. A waiting update offers a restart on the Pier, Adventure or Library screen.

The hosted policy blocks inline scripts except for a fixed, hash-authorized bootstrap inside sandboxed lesson frames. It permits dynamic evaluation for the programming runtimes, blob workers and inline game styles. Keep student previews sandboxed. Run `python3 checks/release134.py` with Playwright and Chrome after building the standalone page, PWA and signed APK.

## Build and play

Use Node.js with npm. The current suite has been run with Node 26. From this directory, run

```sh
npm ci
npm test
npm run build
```

Open `../outputs/ByteQuest.html` in a desktop browser. It includes the offline runtimes and needs no server. Set `BYTEQUEST_OUTPUT` to change the standalone output directory.

The build also writes `ports/ByteQuest.html` and `UE/Content/UI/index.html`. These templates load local files from `UE/Content/UI/labs/` on demand. Keep that directory in place. Run `npm run build:ferry` for the independent Last Ferry game.

For the Android build, follow [the Android instructions](android/README.md). After building both versions, run `.venv/bin/python tests/playtest-phone.py` with Playwright and Chrome to check desktop, mobile and the signed APK assets.

Run `python3 zip.py` to package tracked source and data. Stage new files first. The ZIP includes a manifest for rebuilding without Git. Generated pages, dependencies, caches and unrelated files from the output directory stay out. Extract, run `npm ci` and `npm run build` to regenerate all three pages.

Progress stays on the device. Use **Settings → Export save** before changing devices. If storage is full, the warning lets you export your work or remove drafts from completed lessons.

## Test a change

- `npm run test:smoke` checks the save queue, unused code and course paths.
- `npm run test:regressions` checks beginner feedback, grading, replay and save recovery.
- `npm test` includes both sets of checks and the curriculum, application, project and AI audits. It enforces all twelve course targets on all 117 paths, including four text checks: objectives must be sentences, no objective may repeat in more than three lessons, lesson text may not open with a “Stage · focus” label and generic filler is rejected. Run `npm run audit:courses` to inspect each measure. Regenerate [the per-course tracker](docs/COURSE_PROGRESS.md) with `npm run progress:courses` after a change to the measurements. The suite detects stale results.

After building, use Chrome with Python Playwright in an isolated environment to check the learner experience.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install playwright
.venv/bin/python -m playwright install webkit
.venv/bin/python checks/adventure-check.py
.venv/bin/python checks/course-parity.py
.venv/bin/python checks/library-check.py
.venv/bin/python checks/nav-check.py
.venv/bin/python checks/nav-check.py webkit
.venv/bin/python checks/boot-profile.py
.venv/bin/python checks/maintenance-check.py
.venv/bin/python checks/html-check.py
.venv/bin/python checks/css-check.py
.venv/bin/python checks/checkxp26.py
.venv/bin/python checks/shell-check.py
.venv/bin/python checks/smoke.py
.venv/bin/python checks/offline-check.py
.venv/bin/python checks/offline-check.py ../outputs/ByteQuest.html
```

## Edit lessons

The first Python examples live in `basics.js`, `first-steps.js` and `walkthrough.js`. Guided questions and runnable exercises live in `opening-workshops.js` and `application.js`. Python lessons 1–100 include 68 workshops in `python-foundations.js`. Use one-based lesson numbers there. Keep their titles and task briefs in sync with `review25/tracks.json` and their indexed examples in `concepts26.txt`. Run `python3 compile26.py` followed by `node tests/python-foundations.test.cjs` to check the course, including all five Field Station capstone stages.

JavaScript lessons 1–50 combine 15 three-stage lessons in `basics.js` and 35 workshops in `javascript-foundations.js`. Use one-based numbers for workshops. Keep the outline, example bank and prerequisite links in sync. `spec.stdin` checks simulated replies to `prompt()`. `spec.logCases` supplies named values to a console program. `spec.rows` checks a function’s return value and `keepInputs` checks for changes to its arguments. `spec.loader` supplies a local asynchronous function. A null fixture simulates rejection and the string "null" simulates a successful reply containing JSON null.

Use `javascriptTrial` for practice runs and exports of supplied values, functions and local loaders. `npm run test:regressions` checks the 50 lessons, both early tournament stages, altered inputs and exported examples. Rebuild before running `checks/maintenance-check.py` to check all five projects in Chrome.

HTML keeps 30 three-stage lessons in `design.js` and `web.js`. The other 70 positions and five festival builds live in `html-foundations.js`. Keep workshop numbers, prerequisites and the entries in `review25/tracks.json` and `concepts26.txt` aligned. The HTML preview uses `html-checks.js` for source diagnostics, accessibility feedback and browser checks. A rule list in `spec.html` enables these checks. An empty list still checks markup and accessibility before any lesson-specific expression runs.

Run `.venv/bin/python checks/html-check.py` to test the sandboxed runner in Chrome. Use `.venv/bin/python -m playwright install webkit` followed by `.venv/bin/python checks/html-check.py webkit` for WebKit. The suite includes valid variations, broken starters, all five project solutions and diagnostic checks. The standalone app checks in `checks/maintenance-check.py` cover previewing examples, keyboard use, error recovery and the image in the downloaded ZIP.

CSS workshops and the five noticeboard builds live in `css-foundations.js`. The `spec.css` reference uses the same fixture and base rules as the learner’s page. Each check lists a selector, computed properties or measurements, and an optional test state. `css-lab.js` uses sandboxed frames for 360px, 768px and 1200px, with additional checks on both sides of specified layout thresholds. `css-checks.js` compares browser values. Keep prompt requirements and selected measurements aligned when adding tasks.

Use `.venv/bin/python checks/css-check.py` to run Chrome and add `webkit` for WebKit. The checks include equivalent solutions, incomplete styles, repairs, breakpoint boundaries, text scaling, simulated focus, motion preferences and the live filter. `checks/maintenance-check.py` also covers the standalone inspector, exported page and keyboard navigation.

SQL keeps its 30 three-stage lessons in `sqlcourse.js`. The other 70 core positions and five staffing projects live in `sql-foundations.js`. Each workshop uses a new in-memory SQLite database for each of three datasets. `sqlworker.js` compares rows by value and type, preserves duplicates and checks order when requested. `sql-grid.js` renders tables, differences, transaction snapshots and query plans. For a write exercise, set the target table and operation in `spec.change` and specify COMMIT or ROLLBACK for a transaction. The worker checks the intermediate state as well as the final table.

Run `node sql-check.cjs` to verify the predictions, query and write tasks, alternative solutions and common mistakes in the same SQLite engine used offline. This check runs in `npm test`. The standalone tests in `checks/maintenance-check.py` also cover mobile predictions, changed records, the query plan, rollback and a downloaded SQL script.

## Hardware, networking, data and programming labs

The lesson planner applies `field-course.js` to 15 paths. The course banks live in `field-board.js`, `field-bus.js`, `field-data.js` and `field-tech.js`. Each chapter keeps its existing three-stage lessons. The new activities use three inputs and end with a blank chapter project. Each of the five capstone stages has an extra practical check. The scenario files in an export use the same format as the runner.

- `field-runtime.js` handles the Arduino and STM32 teaching subsets, JavaScript functions with frozen inputs and JavaScript regex matches with captures. The board interpreter runs per tick. No compiler, physical pins or hardware timing are involved.
- `science/field.js` runs inside the offline Python worker. It supplies the Pi and serial bus simulations, temporary CSVs, local network snapshots, scientific libraries and Python traces. The line counter measures executed editor lines. Library work can happen inside a single line.
- `field-view.js` shows switch and sensor overrides, board outputs, bus events, result charts, regex highlights and the stepper. Only draft runs accept changes to the board input.
- `node --test tests/field.test.cjs` checks the course structure and executes the JavaScript, pattern and C++ tasks. After `npm run build`, run `.venv/bin/python checks/field-lab-check.py` with Playwright and Chrome for all 1,105 submissions, Python examples, faulty drafts and phone-width walkthroughs. Use `.venv/bin/python checks/field-lab-check.py ui webkit` for the WebKit walkthrough.

## Web, service, testing and language workshops

`workshop-batch.js` installs 1,133 activities and 83 extra capstone checks across 17 paths. Each ten-lesson chapter retains its three-stage lessons. The earlier JavaScript chapters, C# Beacon exercises and introductory Rust repairs keep their own progression. The `workshop-*.js` banks supply the task, example, source, tests and any prediction. `workshop-view.js` runs a draft against one input without awarding credit.

- `scenario-runner.js` prepends input declarations for a fresh run. C#, C++, Java, Rust and Go use teaching subsets. PHP and Ruby use WebAssembly. Lua uses Fengari.
- `web-exercises.js` checks JavaScript and TypeScript transforms, local Node APIs, sequences of requests sharing a store and test suites against faulty implementations. `frame.js` checks interactions on the actual page and measures SVG elements for chart exercises.
- Database tasks run SQLite constraints and migration checks. The seed in exported Starting-data.sql includes existing bookings when required.
- `node --test tests/workshop.test.cjs` checks course structure and runs the available Node workers. After `npm run build`, use `.venv/bin/python checks/workshop-check.py workers` to check all 1,216 submissions and nonempty starters in Chrome. Run `.venv/bin/python checks/workshop-check.py ui` and `.venv/bin/python checks/workshop-check.py ui webkit` for phone-width project and prediction walkthroughs. These scripts require Playwright, Chrome and the Playwright WebKit browser.

## AI systems and Studio projects

`series-course.js` installs 100 lessons and five additional capstone checks per path. All 45 Studio tracks link back to their courses through **Extras**. Their separate kit repair exercises still compare source patches. A correct patch does not establish that the full framework application runs.

- `series-unit.js` defines four measurements and four example inputs for each Python project. `series-python.js` combines those measurements and reserves a new input for submission. After changing a Python task, inspect the resulting outputs with `python series-traces.py --write` in a Playwright environment. Review the diff and rerun without `--write` against the built game.
- `series-lab.js` supports the shell, Git, SQLite, HTML, Three.js, workflow and asynchronous JavaScript activities. `node --test tests/series.test.cjs` checks exercise and prediction contracts and executes the workflow and ledger predictions.
- Build the game, then run `python checks/workshop-check.py series workers`, `python checks/workshop-check.py series ui` and `python checks/workshop-check.py series ui webkit` in the Playwright environment. The worker pass checks reference programs, nonempty starters and incorrect project submissions. The UI passes check projects and capstones across the paths and sample predictions, downloads and navigation.
- `python series-native.py` checks a sample of exported Python solutions and the Django starter project with correct and incorrect submissions. Use an isolated environment with Django, pvlib and scikit-learn installed. No app server is needed.

### Studio 16–30

The offline game includes Flask, FastAPI, Matplotlib and pytest in the Studio Python package. The browser runs React, Vue, Plotly.js and selected D3 modules in isolated frames. Express uses in-memory requests. Next.js server exercises use local data and record calls. PyTorch and Keras lessons use NumPy to teach the calculations, with real training in the downloads. The C# runner supports a subset of expressions. Download the .NET projects to run them with the SDK.

- Run `python checks/workshop-check.py framework workers` after building to check all 1,575 answers, starters and incorrect project submissions. Run `python checks/workshop-check.py framework ui` and `python checks/workshop-check.py framework ui webkit` to check the interface, chart output, ZIPs and navigation. The older `series` commands still cover the preceding 20 paths.
- Run `python studio-native.py` with Flask, FastAPI, httpx, NumPy, Matplotlib, Plotly, pytest, PyTorch and TensorFlow available. Set `MODEL_PYTHON` to a second Python executable with NumPy, PyTorch and TensorFlow to keep the model dependencies separate. The command tests exported solutions and repair kits with both correct and faulty implementations. Add `--chapters` to cover all 60 Python chapter projects.
- Run `node studio-web-check.cjs` with Node 22 or newer. It installs packages in temporary folders unless `BYTEQUEST_NODE_TEST_ROOT` points to an absolute directory containing a prepared `node_modules` with React 19, React DOM 19, Next 16, Sucrase 3, jsdom 26, Supertest 7, Express 5, Vue 3 and D3 7. Set `CHECK_WEB_CHAPTERS=1` for all 60 chapter projects and `CHECK_NEXT_BUILD=1` for Next.js production builds. The test compares output and interactions in a local DOM. Inspect visual rendering in the game.
- Run `node studio-dotnet-check.cjs` with the .NET 8 SDK and `python3` available. It checks 1,575 C# examples and predictions, rejects incorrect exports and tests the three repair kits. The ASP.NET test starts a temporary loopback server.
- `science/download.py` refreshes the Python wheels. Verify their digests and update `science/studio-notices.txt` when changing dependencies. Keep browser and native claims separate in lesson descriptions.

### Studio 31–45

Each of these tracks has 100 lesson positions and five added capstone checks. Lessons 5, 6, 9 and 10 in each chapter start with an empty editor. Lesson 7 brings back an earlier skill from chapter 2 onward. The in-game checks use a limited expression language, an ownership simulator, Maven XML checks, a JUnit assertion subset or the bundled PHP 8.3 runtime. Build the projects locally to verify compiler syntax and framework behavior.

- Run `node --test tests/port.test.cjs tests/series.test.cjs tests/rewards.test.cjs` for course structure, negative cases and chapter credit. After `npm run build` run `python checks/workshop-check.py portable workers`, `python checks/workshop-check.py portable ui` and `python checks/workshop-check.py portable ui webkit` with Playwright. The UI checks exercise project ZIPs, the ownership timeline, parent navigation and mixed practice.
- Run `python3 port-native.py --mode sample 36 37` for a sample of two C++ tracks. Use `--mode all` for all chapters or `--mode kits` for the separate repair projects. With no track numbers the script tests all 15. Each positive check is paired with a deliberately faulty submission. Use `--jobs 2` to run two temporary projects concurrently.
- Install only the tools for the selected tracks. Studio 31 uses the .NET 8 SDK. Studio 32–35 use Maven and JDK 17 or newer. Studio 36–39 use a C++20 compiler. The rest use Go, Rust, Kotlin with a JDK, Swift, Dart or PHP 8.3 CLI respectively. Dependency downloads may require a connection. The tests invoke trusted project code.
- Spring Boot exercises use a local application context and MockMvc. Hibernate uses H2. EF Core uses SQLite. The Unreal checks compile portable logic and test the gate method with a lamp double. Run the actual actor in Unreal to check reflection and lighting. Timing labs use fixed data to make predictions repeatable.

## Design, graphics and AI workshops

`design-course.js` installs 1,410 activities and 90 added capstone checks in 18 paths. `node --test tests/design.test.cjs` checks programs, file evaluators, failure cases, capacity calculations and the expected answers in `design-forecasts.json`. For browser coverage run `.venv/bin/python checks/workshop-check.py design workers` after building, then use `design ui` and `design ui webkit` for both walkthroughs.

- `design-objects.js` gives the five object design tracks one sequence of contracts. The selector resolves a chapter and an activity in the target language so different placements of the original lessons work. Python uses an underscore naming convention. JavaScript uses private fields. Java, C# and C++ use the class grammar in `objectlab.js`.
- `design-changes.js` runs changed policies and public entry points against the same records. The line count in `web-exercises.js` encourages a small patch but has no effect on scoring. `design-systems.js` models a single burst. Each worker serves one miss per interval. Hits take 1 ms and bypass the queue. The nearest-rank p95 only includes successful responses.
- `design-game.js` feeds a copy of the previous player state into each move and compares every frame. `design-models.js` uses the orbit viewer for real Three.js meshes and the simulated Blender mesh API. Blender exports require a separate Blender installation to test natively.
- `design-workflows.js` implements a local four-instruction interpreter. It previews complete and incomplete records. The writing tasks use explicit criteria and cannot judge unrestricted natural language. JavaScript checks use the sandbox and Python repairs use Skulpt. No hosted model is involved.

## Operations labs

DevOps, Docker and Kubernetes, infrastructure as code and site reliability share the worker in `ops-worker.js`. Each has 104 lessons, ten chapter projects within those lessons, and five separate capstone stages. The four lesson banks feed `ops-course.js`. `ops-view.js` provides the scenario selector, prediction, input display, timeline and final state. Each check starts clean. Projects expose one practice scenario and run two more on submission.

- Workflow YAML runs named jobs through the bounded Linux interpreter. It models dependency status, file transfer, lock-keyed cache reuse and simulated release actions.
- Dockerfile, Compose and Kubernetes exercises model flat build inputs, simplified layers and cache costs, selected manifest fields, startup, persistence, discovery and readiness. Timing, network and rollout results come from the fixtures.
- The HCL-like station language previews plans. It models fixed resource kinds, one reusable module type, workspace checks, drift, budget and protection. It never applies a plan.
- The reliability desk uses synthetic request logs and an incident state machine. Queries, typed calculations and playbooks run against three inputs. Windows, costs and mitigation effects are teaching assumptions.

These are offline teaching subsets. No host shell, cloud account, cluster, real deployment or telemetry service is involved. Exports include the command guide and scenario data. Use `node --test tests/ops.test.cjs` for the content checks and independent outcome tests. After building, run `.venv/bin/python checks/ops-check.py` and `.venv/bin/python checks/ops-check.py webkit` for the phone layouts and project rooms.

## Git lab

The 104 Git lessons and five Collaborative release stages use `git-course.js`. The worker runs `isomorphic-git` on a fresh `git-memory.js` filesystem for each attempt. `git-engine.js` interprets a bounded command subset and models remote updates, whole-file conflict decisions, linear replay and bisect over first-parent histories. No native shell, remote connection or persistent repository is involved.

The practice panel replays accepted commands against the first fixture. Submissions start fresh on all three. The grader checks the working tree, index, refs, commit subjects, contents and ordered parents, simulated remote and required inspection output. The graph shows actual commit IDs. Use simple filenames, one command per line and at most 48 commands. Exports include the initial files and setup commands.

Run `node --test tests/git.test.cjs` for solution, example, negative and outcome tests. After building, run `.venv/bin/python checks/git-check.py` for Chrome and add `webkit` for WebKit. Run `node course-quality-audit.cjs --course=gitops101 --strict=gitops101` for the course targets.

## Linux terminal and scripts

All 104 main Linux lessons and the five Operations report capstones use the bounded interpreter in `shell.js`. `linux-course.js` supplies the teaching material and three starting workspaces per task. `shell-view.js` renders practice sessions, file previews and submitted results. The runner sends scripts to the bundled worker. Learner text is parsed as data and never passed to a host shell.

The practice prompt replays accepted commands on a fresh first workspace in order. **Copy to script** replaces the editor contents. **Check script** starts over for each workspace. The grader compares output, errors, exit status, final folder, directories, file contents, modes and simulated processes against the reference script. A different sequence of supported commands can reach the same result. Independent tests also check the ten chapter projects against explicit output and file expectations.

Run `node --test tests/shell.test.cjs` for the worker, grading and isolation tests. After building, run `.venv/bin/python checks/shell-check.py` for Chrome or add `webkit` for WebKit. Use `node course-quality-audit.cjs --course=linux --strict=linux` to check the lesson structure. Keep the first 100 titles and worked examples in sync with `review25/tracks.json` and `ops26.txt`.

## Runtime and course banks

Most Python lessons use Skulpt. Lessons 86–90, 96 and 100 use the bundled Pyodide core for CSV, local files and statistics. Scientific Python and the Blender simulation also use Pyodide. For `spec.fileInput` the first argument is file contents. The grader writes each fixture into a new temporary directory in the worker and passes its path to the learner’s function. `pythonTrial` provides the same setup in custom runs and exported programs. Use `node tests/python-foundations.test.cjs` to run both graders without the browser.

After editing the course banks in `concepts26.txt`, `ops26.txt`, `studio26.txt` or the outline in `review25/tracks.json`, run

```sh
python3 compile26.py
node paths-test.cjs
npm test
npm run build
```

Review the generated changes in `courses26.json` before committing. Keep lesson IDs stable when changing display order. The build embeds the WebP backgrounds directly. The original PNGs remain available for future exports.

See the [release history](CHANGELOG.md) for earlier platform packaging instructions, curriculum notes and specialist checks.

### Project Relay

All 1,100 chapter projects across 110 paths have a second brief with a changed requirement. Clear a chapter project, then open the course outline and choose **Practise**. A short round mixes completed chapters. You can rerun your code as often as needed. Hints and worked solutions count as support. Once your project passes, predict an edge case. The game records your first choice. If you miss it, try once more with a hint or choose **Show reasoning**. A correction appears in the recap. A project counts toward the relay total when the latest attempt passed without help and the first prediction was correct. Your original XP, stars, drafts and scheduled reviews stay the same.

The decision exercises in Studios 28–32, 35 and 37–45 ask for two new results on seven inputs. Each output must vary across the examples. Run `node studio-dotnet-check.cjs` for the .NET labs and `python3 port-native.py --mode relay --jobs 3` for the portable projects with the SDKs listed above. Each native check accepts the new program and rejects both the original program and one specific calculation mistake in `relay-errors.cjs`. The engine course checks a portable C++ model. The browser exercise uses a subset of each language except PHP, which runs in its offline interpreter.

Use `python3 checks/relay-languages.py` with .NET 8, C++17, JDK, Rust, Go, Lua, Ruby and PHP on the path to run the eight introductory language projects per chapter outside ByteQuest. Each of the 80 programs runs on seven inputs alongside the earlier answer and a boundary mistake. The TypeScript, design, game and concurrency revisions use the normal browser checks. The Node suite also runs their JavaScript and tests incorrect revisions. The browser additionally checks the TypeScript signatures.

The Python, JavaScript, HTML, CSS, SQL, Database Design, regular expressions, functional programming, Studios 6 and 7 and five introductory AI paths have 150 revised briefs with their own closing questions. Run `python3 checks/relay-core-check.py` to check the 20 Python programs and predictions with CPython. The script runs only examples from this repository. Use `node sql-check.cjs` for the 30 database projects. Studio 6 uses SQLite for the local exercises. Both check the previous answer and a plausible mistake as well as the new solution. The four AI workflow labs use fixed local records and rules. They test a specific output or routing decision and do not contact an AI service.

The frontend, React, Node.js, backend, QA, Three.js, Blender, JavaScript libraries and Studios 12 and 21–27 add 160 changed projects. Test the 60 Studio web exercises with `node studio-web-check.cjs --relay` using the Node setup above. Run `python3 checks/relay-pytest.py` with pytest installed to check all ten revised suites against correct and faulty implementations. The offline Blender adapter checks mesh properties. The browser uses local fixtures for requests and server actions.

The hardware, command line, operations and Studio 2, 3, 13, 20, 33, 34 and 36 exercises add 160 projects. The board simulations use ordered readings. The operations simulators check workflow triggers, failed builds, deployment settings, resource plans and service metrics. Git uses temporary in-memory repositories. Run `python3 checks/relay-instruments.py` with Matplotlib to test the ten Raspberry Pi programs and ten annotated figures. Run `python3 port-native.py 33 34 36 --mode relay --jobs 3` for the Maven, JUnit and C++ exercises. Omitting the track numbers runs all fifteen portable tracks.

Run `node --test tests/relay.test.cjs` to check every project, queue and save rule. Use `python3 checks/workshop-check.py relay cards chromium` and `python3 checks/workshop-check.py relay cards webkit` to mount all 1,100 prediction panels at 360 pixels and verify retries, feedback, score writes and layout. After `npm run build` use `python3 checks/workshop-check.py relay workers`, `python3 checks/workshop-check.py relay ui` and `python3 checks/workshop-check.py relay ui webkit` with the Playwright setup above. Run `python3 checks/relay-objects.py` with Python, Node, Java, a C++17 compiler and .NET 8 to compare two-step previews and their closing questions against native execution. The dashboard variants in `relay-python.js` reuse checked chapter measurements. Keep both names meaningful, include the original measurement definitions for reference and test a previous solution and a wrong field name.

The 17 dashboard paths using `series-python.js` reserve a fourth example for the closing question. Each chapter asks about a specific field or nested result. `python3 checks/workshop-check.py relay workers chromium` runs the fourth example and compares the answer with the displayed value. The course tracker counts revised closing prompts separately from revised project briefs.

In the eight language courses and Studios 28–32, 35 and 37–45, practice asks for a pair of output lines. Use **Trace your submitted code** after the code passes. Each committed prediction moves to another input when you next practise that project. Leaving before you choose an answer keeps the same input for your next attempt. The six inputs are part of the exercise checks.

The field and web questions in `relay-observations.js` refer to a particular returned value. `node --test tests/relay.test.cjs` checks all 70 web answers against JavaScript or compiled TypeScript and follows game state across moves. The 100 field answers are checked against the first Python run by `python3 checks/workshop-check.py relay workers chromium`. Each path must have ten distinct closing prompts and each prompt must differ from the original question for its chapter. These checks do not change the eight course targets.

### Prediction checks

Use `python3 checks/prediction-check.py` after building. Append `webkit` for a second browser. Both runs cover 30 paths at phone width plus native focus and submit behavior. For the portable exercises run `python3 port-native.py --mode forecasts` with the SDKs above and `python3 checks/prediction-java.py` with a JDK and Maven. The latter checks Java results and Maven profile selection in temporary projects. Maven may need to download the resources plugin on the first run.

### Mixed coding practice

Use `python3 checks/workshop-check.py mixed workers` for the 442 workshop, field and design coding exercises, then `python3 checks/workshop-check.py mixed ui` for a complete lesson and ZIP inspection in each path. Append `webkit` for WebKit or `chromium` for the Playwright headless shell. The default uses installed Chrome. Run `python3 checks/basics-check.py chromium` and `python3 checks/basics-check.py webkit` to verify the shorter prediction sequences for the ten foundations and operations paths. These checks also run the supplied traces with Python, SQLite, a POSIX shell and Git. The Git scenarios use disposable local histories with networking disabled.
