# ByteQuest release history

## 13.3.0 · Phone playtest fixes

- Corrected two Python walkthroughs and added a fallback for stale line notes. A regression test checks every authored walkthrough and workshop guide.
- Removed nearly complete starters from writing tasks. Debugging exercises keep their faulty drafts.
- Kept live stages in view on phones and added a goal summary, CodeMirror shortcuts, a blinking caret and a keyboard setting.
- Added milestone celebrations, capstone requirements and reusable saved code.
- Fixed playtest recording across the Pier and main app, added CSV preview and copy, and enabled Android CSV export.

## Clearer lesson text, a simpler first visit and a playtest log

- Rewrote the generators behind about 9,500 lesson objectives. Labels such as "Repair the draft · Response body" are now sentences such as "Find and fix the mistake in a draft that works out the response body in “New booking endpoint”." Lesson text no longer opens with a label.
- Test labs now name the function and the value a broken version returns, replacing 760 copies of "You can complete the following task in …" and 636 copies of "Apply the worked example to …".
- Added four audit targets: objectives must be sentences, no objective may appear in more than three lessons, lesson text may not open with a label and generic filler is rejected. All 117 paths pass. The old generators failed 106.
- Replaced a pandas example in the Matplotlib course with a plotting call.
- The course library opens with the core and language shelves. Forty-four more subjects sit behind one toggle.
- Goals & rewards explains XP, the lesson progress counter, project stars, crystals and Island resources. It opens automatically until the first level.
- Removed developer wording from Project studio and the Repair Dock message.
- Added an optional playtest log under Settings. It records screens, button presses and feedback on the device and exports a CSV. It never records typed code.
- Moved Node tests to `tests/`, Python browser checks to `checks/` and developer documents to `docs/`. `zip.py` now packages every tracked file instead of a hand-kept list. Added a code map and a playtest guide.

## All 110 course paths meet the original automated targets

- Replaced the remaining 1,500 Studio lessons and added 75 capstone checks, 150 chapter projects within those lessons and 135 mixed recall exercises. Four lessons in each new chapter start from a blank editor.
- Added a C++ ownership timeline, Maven XML checks, JUnit tests against changed methods, service and database exercises, mobile and systems practice, and live PHP work.
- Shipped local checks for each new chapter and all 15 repair kits. Added syntax highlighting for Kotlin, Swift, Dart and XML. The release tests now check the 1,100 chapter reward keys.

## Fifteen Studio framework and library projects

- Added ten chapter projects and five additional capstone checks to each track from Flask through LINQ. All 95 upgraded paths pass the original eight automated targets. The last 15 Studio paths remain.
- Added in-game Python services, rendered charts, tests against changed implementations, interactive web components and C# practice. Downloads include native checks for all 15 project kits.
- Fixed a reload bug that discarded stars and bonus XP in courses outside the original project list. The game now checks saved stars against the course catalogue.

## Twenty AI systems and Studio paths

- Replaced 2,000 lesson activities with projects, experiments and coding tasks. Added 200 chapter projects within those lessons and another 100 capstone checks.
- Connected the first 15 Studio tracks with their parent courses. Added Python test exports, real Django request and model tests, ledger checks against changing balances, keyboard and color checks, and a Three.js frame inspector.
- The course audit now reports 80 passing paths out of 110. All eight thresholds are unchanged. The Academy has 10 choice-only lessons.

## Eighteen design, graphics and AI courses

- Added 180 chapter projects and 90 extra capstone checks. The course tracker now reports 60 of 110 passing paths.
- Added a language selector for object design, a capacity simulator, a player-state replay, interactive 3D projects and an offline assistant simulator.
- Added typed checks to 195 test-design exercises and 46 specialist reviews. Academy courses now have 315 choice-only lessons.

## Seventeen web, service and language courses

- Added 1,133 runnable activities, including 165 blank chapter projects, plus 83 extra capstone checks. JavaScript chapter projects now extend through lesson 100.
- Added interactive page and chart checks, ordered API calls, tests against broken implementations, schema migrations and repeatable language inputs.
- Added typed predictions to 148 test-design activities and 129 specialist reviews. The 17 courses join the required audit, bringing the total to 42 of 110 passing.

## Fifteen course labs

- Added 1,030 runnable activities, including 150 chapter projects, and 75 extra capstone checks across hardware, networking, data and programming courses.
- Added interactive board traces, bus simulations, scientific Python exercises, variable stepping, frozen JavaScript inputs and live pattern highlighting.
- Added 30 LED predictions and replaced answer selection with typed predictions in 228 test-design lessons.
- Added all 15 paths to the required course audit. The full catalogue now has 25 passing paths out of 110.

## Operations course batch

- Replaced 416 main activities and 20 policy checklists with offline exercises across DevOps, Docker and Kubernetes, infrastructure as code and site reliability.
- Added scenario inputs, prediction prompts, practice runs, diagnostic results, exports and 40 chapter projects with bonus stars.
- Added full-course checks for all four paths and a generated course tracker covering all 110 paths.

## Git practice repositories

- Rebuilt all 104 Git lessons and five Collaborative release stages around commands run in disposable offline repositories.
- Added a live commit graph, a side-by-side file comparison, ten chapter projects with bonus predictions and exports of commands and starting scenarios.
- Added checks for working and staged files, branches, merges, conflict resolution, reverts, rebases, bisect results and simulated publication.

## Linux terminal workshops

- Replaced the 104 main Linux activities and five Operations report checklists with script exercises in isolated workspaces.
- Added a practice terminal, file inspector, three scenarios per submission and ten chapter projects with bonus predictions.
- Added script and sample workspace exports, plus an automatic curriculum check for Linux.

## Offline learning rewards

- Added optional daily goals, weekly freezes and learning quests, six badges, XP levels and cosmetic rewards.
- Added star challenges to 45 projects. Completed chapters include a skill recap and a downloadable record. Project chapters include the learner’s submitted source.
- The first independent review of the day earns 15 XP. Independent blank and debugging workshops receive a bonus. Arcade coding levels now award 10–20 XP. Sailing and Bay game wins now give limited crystals instead of XP. Existing totals from those activities are recalculated.

## Python lessons 1–50

- All 50 lessons include coding. The 33 new workshops include 14 debugging exercises and 17 starts from an empty editor, including five mini-projects.
- Learners can test their own replies before submitting code for grading. Python exports include sample inputs, variable assignments or a sample call where needed.
- The first two Field station log capstones now test the supply calculation and reading counts described in the brief.

## 13.0 beginner experience update

- A fresh game starts with Python. Lesson 1 separates the demo from the prediction and Lesson 2 asks the learner to repair a name error.
- Courses shows progress for the current path. Optional activities and projects are grouped under Extras.
- The editor explains keyboard navigation. Error guidance distinguishes unsupported features from mistakes and replay requires a runnable example or recorded results.
- Save storage failures offer export and recovery. Web builds use smaller WebP backgrounds.

## Earlier development notes

The following notes preserve the release instructions and curriculum counts for earlier snapshots. Use the current README for setup and verification.

# ByteQuest 13.0 learning preview

See Read me.md and Course coverage.csv in this source archive for the scope and remaining curriculum work. Install dependencies with npm ci in this folder. Set BYTEQUEST_OUTPUT to a writable output folder to keep the previous edition separate. Run npm test, node build.cjs, node eleven-audit.cjs --cases, node project-test.cjs --cases and python -X utf8 eleven-desktop.py in that order. The last step uses Chrome with Python Playwright. The full browser file may be passed to the same script as an argument.

The companion Android source archive includes a separate packaged snapshot. To rebuild with changed content, place its android directory beside build.cjs in this source directory and rebuild the desktop template first. Follow android/README.md for the SDK and signing steps. Check the resulting APK assets with python -X utf8 android/eleven-check.py and python -X utf8 android/teaching-check.py. The signing key is private and excluded.

Course modules live in paths26.js, teaching.js, opening-traces.js, first-steps.js, specialists.js and test-bench.js. See beacon.js, clab.js, stepper.js and beacon-cases.js for C# exercises and execution. The lesson audit checks that a guide is available for each of the first ten Academy lessons' guided choice tasks. It also reports repeated question formats and missing walkthroughs separately.

## Version 13 curriculum

The course briefs and branch assignments live in blueprints13.js. curriculum13.js separates course and practice entries and remaps saved lesson locations. The projects live in portfolio13.js. Study guidance uses teaching.js, orientation13.js, replay13.js and trace-worker.js.

Run node education13.cjs --cases for the graph audit and interaction fixtures, then python -X utf8 education-ui13.py web and python -X utf8 education-ui13.py phone after building both targets. Run python -X utf8 depth-runners.py applied shared for offline reference and negative tests. For the legacy delivery checks run node depth-test.cjs --cases and python -X utf8 depth-check.py web or phone.

Edit practice13.py to author implementation labs. Only regenerate trusted developer fixtures with python -X utf8 build-practice13.py. Never feed learner text into this authoring tool. Run python native13.py java with a JDK and python3 native13.py cpp with g++ to verify the generated answers on independent compilers. The game itself uses the packaged offline runners.

## Maintenance

Use Node.js 24 and run npm ci once. Run npm test to check draft saving, unused local declarations in bundled modules, course membership, search aliases, stable lesson keys and the curriculum fixtures. Run npm run build to write the single-file browser edition at ../outputs/ByteQuest.html, the Electron template at ports/ByteQuest.html and the complete Windows interface at UE/Content/UI/. Keep index.html and its labs folder together when updating Windows. The Electron packer copies those same offline lab files and adjusts the paths for each launcher.

With Python Playwright and Chrome available, run `python -X utf8 performance-test.py` for the standalone game or `python -X utf8 performance-test.py ports/ByteQuest.html` for the desktop interface. Each run uses an isolated profile. Use `python -X utf8 offline-check.py` to exercise all 14 sandbox starters from the desktop template and pass `../outputs/ByteQuest.html` to check the standalone page. The desktop entry page loads the six local packs on demand. The single-file edition includes the same data inside the page. Neither edition needs a network connection for gameplay.

Run python -X utf8 maintenance-check.py with Playwright and Chrome to exercise course filters, pagination, the editor preference, the live preview at two screen sizes, draft recovery, all five ferry stops and the final ZIP. Pass webkit for the WebKit run. The test uses an isolated context. Run python -X utf8 navigate26.py chrome for the full course directory and 45 Studio workshop outlines. Avoid using real player profiles for tests.

## Where to make changes

- course-search.js groups courses by stable ID. Reorder shelves without changing saved course numbers. Both searches share the spelling rules. course-browser.js handles the library controls, matching cards and lesson batches. academy.js owns navigation and reads progress.
- editor.js creates the shared CodeMirror view. The game root sets --code-size. The embedded ferry receives that preference through ferry-bridge.js, since CSS variables do not cross frame boundaries.
- build-assets.cjs reads fonts and the Python runtime. ferrybuild.cjs creates both forms of Last Ferry. The embedded version references the main game’s background and runtime. world.js supplies these before passing in the player’s saved trip. The standalone game keeps its own storage key and includes all assets. Run npm run build:ferry to rebuild it.
- sprites.js draws the shared character. art.js and port.js handle their respective scenes. Their clocks and drawing contexts remain independent.

## AI workshop

Run python ai-data.py after changing ai-topics.txt, then node ai-tests.cjs and node paths-test.cjs before node build.cjs. To exercise all AI lessons on the compiled browser build, run python -X utf8 ai-test.py chrome with Chrome and Python Playwright available. Original course identifiers stay stable. AI courses are appended at indices 100 through 109. The Studio group remains at 55 through 99.

# ByteQuest 10.0 · Sunrise Bay

## Workshop practice and debugging

lesson-scene.js draws the live input counts on the map panel, in practice and in the editor. fieldwork.js uses the rules in bay-state.js to evaluate interactive examples, two predictions per site and ten deliberately broken rules. The practice checkpoint, bug award and latest shift details are stored separately per site and mode in voyage notes. Run node bay-test.cjs to create test fixtures, then python field-check.py chrome to play every chapter and bug hunt with no side medals. Run python bay-check.py chrome campaign for both languages, side games and graduation.

## Guided island and reset

island-guide.js compares a shift against the same shift with the selected output set to zero. This separates a workshop’s contribution from base production, trade modifiers and shortages. The user-facing reset preserves preferences. On Windows the game sends the new profile and exits after the native save acknowledgement. The portable build replaces its own storage key and reloads. Run python island-check.py chrome and python island-check.py webkit using a fresh Playwright context. Never run a destructive save test against a player profile.

## Campaign and simulation

See Sunrise Bay.md for gameplay and save migration. The Windows Unreal package hosts the same offline interface in its embedded browser. bay-art.js projects the island meshes into an orthographic color and depth buffer with a cached scene and dynamic objects. No WebGL driver is required. The city route retains the existing native stage. bay-state.js models the saved town, game economy and fixed operating conditions. bay-games.js holds the twelve puzzle rule sets. bay.js connects the simulation to the sandbox, code editor, course catalog and portfolio. Campaign and creative town records live under voyage.deployed, with separate policy keys and shared academy progress. The code workers run only at test time.

After npm ci and node build.cjs, run node bay-test.cjs to generate bay-fixtures.json. Use python bay-check.py chrome and python bay-check.py webkit with Playwright. The full test uses node client-export.cjs to prepare clients19.json, then python bay-check.py chrome campaign. It finishes all 36 rounds, deploys 16 rules in both languages and completes the Festival game handover. The test opens ../outputs/ByteQuest.html. The portable desktop packaging scripts are under ports. Mac verification is structural and does not exercise an Apple device.

## Captain’s chart

Island → Sailing opens a Canvas sea chart with eight ports and 49 course beacons. The original Unreal city and its browser renderer are still available under 3D city. Each course has three Reef Rally charts generated deterministically from permanent course indices. The solver searches position, crystal mask and storm phase. Course lesson examples supply ten rotating dock signals per route. Autopilot uses the same isolated Python and JavaScript workers as the academy. Sea state uses the existing voyage save fields.

Run node tide-test.cjs for connectivity and solution checks before python reef-check.py chrome or python reef-check.py webkit. The UI tests use Playwright on the built offline game. Run node sailing.cjs to generate the guide. The chart art, vessels, weather and movement are generated locally. No network assets are required.

## Course capstones

The original 49 courses include three client briefs in the course outline and in Projects. Run node client-export.cjs to build the standalone ZIP, JSON inspection data and guide. Each project has a starter, a reference program, runtime-specific acceptance checks, an extra test proposal and a client follow-up. Written notes are self-assessed. Code is checked in the same runtimes as course missions. Native SDKs and device drivers are outside the exercises. Course deliverables vary from functions and classes to web pages and 3D scenes. They are smaller than the multi-component field capstones.

After building the game and client exports, run python verify-clients.py chrome and python client-ui.py chrome with Playwright. Substitute webkit to test WebKit. Course keys and project number are stable within each set of three. finished19 records first deliveries and draft19 retains editor state. The last successful submission is stored under deployed for portfolio export.

## Field capstones

Projects → 10 field capstones opens ten simulated client jobs. The ten briefs use 50 editable stages and 272 fixed checks. Field trials repeat the checks with all five functions together and one new player case. The incident is a multiple-choice exercise. The handover is self-assessed, with a minimum length check. The sandbox supports a teaching subset of C++, Python and JavaScript. Real-world integration with equipment, services and credentials is outside the exercise.

Run node cap-export.cjs after npm ci to rebuild the standalone ZIP and Markdown guide in ../outputs. Run python3 cap-kit-check.py in a development environment with Python 3, Node and g++ to test the trusted examples and CSV adapters. Run python cap-check.py chrome or python cap-check.py webkit with Playwright after building the browser page. Test scripts expect an outputs folder beside the source folder. The player exports include only their own code, the brief, a regression harness, an events CSV, batch.py and a handover report. Save keys job18 store drafts and per-step successes. ship18 keeps accepted code and reports in deployed. delivery18 awards one completion per client.

## Signal Lab

The 7 hardware and networking courses occupy indexes 42 through 48. Their saved lesson keys are appended to the original catalog. Signal Lab offers two offline challenges for each subject plus eight microgrid challenges in Modbus. See microgrid.md for the fictional register map. The modbus lesson IDs 0–29 and original Signal Lab jobs 0 and 1 are unchanged. Run python energy-check.py chrome and python energy-check.py webkit after building. Runtime state uses voyage.wins keys beginning signal17_. A correct setup earns 10 XP once. Switch positions reset when you leave a tab. The board programs are examples and the classroom functions use Python and the existing C++ teaching subset. No physical interfaces, network traffic or firmware flashing are involved. Network+ is an introductory selection from the five N10-009 domains.

devices.txt contains the authored examples and requirements. Run python devices.py only on trusted course sources to generate devices.json. Then run node tools-export.cjs, followed by node build.cjs. Run python devices-check.py for reference checks with CPython and a desktop C++ compiler. The Windows version assumes Visual Studio 2022 Community. Run python signal-check.py chrome or python signal-check.py webkit with Playwright for model, CRC, navigation and progress checks.

## Code practice and encapsulation

Courses → Code practice opens 38 worked comparisons covering the 19 language and tool profiles. The cards describe precomputed examples and link to related coding labs. The wallet simulation illustrates direct field assignment and guarded spending. Find can search the review titles. Awards are stored in voyage.wins with the style16_ prefix. Each review pays 10 XP once.

Lesson 12 in the five Object design courses models encapsulation. The Java, C# and C++ teaching translator checks the field in the supplied class grammar before translating five guarded exercises. This is a focused check for the lesson template. It cannot replace a compiler or a human design review. JavaScript uses #balance in the wallet example and Python uses the _balance convention. Existing completed stages stay completed. A previously saved draft may need updating to pass the stricter tests. XP for a Mission completed before other stages now reflects its full 25-point weight.

Run node practice-guide.cjs after node tools-export.cjs to regenerate the Code Practice reference. Run java PracticeWallet.java with JDK 21 for the standalone encapsulation example.

After building, run python practice-check.py chrome and python practice-check.py webkit to exercise the reviews, state, lesson links and checks. objectcheck.py also compiles the supplied Java, C# and C++ class exercises on a Windows development machine with the JDK and Visual Studio 2022 Community tools.

## Game Design and Level Studio

Courses → Level Studio opens Crystal Crossing, a small playable tile editor. Use Inside ByteQuest for a guided look at how the game fits together. The Game Design course contains 30 JavaScript lessons. The final Mission lets you check your function against all the moves of a playtest. The board applies its own rules during play. Your JavaScript runs separately in the lesson worker after a win or retry.

game-course.js supplies the lessons and studio prompts. level-studio.js draws the editor and searches a 7 × 5 grid. A visited state combines one of 35 locations with a six-bit pickup mask. Each step has equal cost, so breadth-first search finds a shortest route that meets the current goal. The studio stores one draft in voyage.drafts.grid15, counters in voyage.best and a one-time reward in voyage.wins.design15. The current run and undo stack are temporary.

To verify the course after building, run python game-check.py chrome or python game-check.py webkit with Playwright from the source directory. The test checks examples, trials, reference solutions, map edits, last-step success, a failed game, saved state, replaying a correct and incorrect function, and mobile layout.

## Choosing languages and tools

Courses → Which language? opens a guide to 14 languages and five related technologies. Real-world uses in each lesson opens a relevant profile. Try Compare or choose a project challenge. Each of the 19 projects has two decisions about a realistic constraint. A correct choice earns 10 XP once and links to an Academy coding exercise. The cases are fictional and assume the described work environment.

field-guide.js contains the profiles, supporting links and coding exercise references. briefs.js holds the projects. choices.js and choices.css run the guide. The persisted flags use the fit14_ prefix inside voyage.wins. After npm ci, run node tools-export.cjs to verify all mappings and generate both guides, then npm run build. Run python choices-check.py chrome or python choices-check.py webkit with Playwright. Run python audit14.py to check every course link, all 171 comparisons and the linked coding activities in Chrome.

## Interactive lesson guide

In every Academy lesson, Explore the code highlights the matching part of the original example in the editor. Try a change runs the original and practice versions in a separate preview without editing the draft or awarding XP. Selected numeric and text examples also accept a custom value. Guide retains the full explanation. The feedback panel can highlight a reported error line, compare output and show the first failing call. Runner message expands longer technical details.

Ruby and PHP add 60 lessons. They run locally in fresh WebAssembly workers with Ruby 3.3 core or PHP 8.3 CLI. Use puts or echo. The PHP editor supplies the opening tag. PHP forms use local sample records. Neither course needs a server. The first 15 concepts align with Rust, Go and Lua. Compare languages shows all five versions. Go to Sandbox for ungraded practice.

Run `python guide-check.py chrome` and `python verify13.py chrome` after building. Replace chrome with webkit for WebKit. The browser suite verifies the Ruby and PHP missions with extra input cases. The language-kit script creates programs for all five courses and verifies Rust, Go and Lua in Node.

## Rust, Go and Lua

Choose Courses → Languages or use Find to open any of the 90 lessons. Compare languages shows equivalent examples for the first 15 lessons. Each language has its own five-lesson chapters, final project and saved Sandbox draft. Rust covers ownership, references, collections and Option. Go covers slices, maps and closures. Lua covers tables, callbacks and methods.

Rust and Go run in a small offline interpreter supporting the course exercises. Full program shows the main function that surrounds each fragment. The interpreter models simple ownership transfers, integer arithmetic, collections and local functions. It omits full borrow, type and lifetime analysis, and advanced language features. Use the native tools for definitive diagnostics. Lua uses the Fengari Lua 5.3 VM with base, table, string, math and UTF-8 libraries. All three run in a fresh worker with a time limit.

To regenerate the Language Kit, run `node tools-export.cjs` then `node language-kit.cjs`. For Rust, Go and Lua the second command verifies the examples, practice edits, reference solutions, starter failures and alternate input cases. Use `python3 verify-languages.py` with rustc, Go, lua5.4, Ruby and PHP on PATH to cross-check all five languages in native tools. Run `python language-check.py chrome` or `python language-check.py webkit` after building for the interactive checks.

## Navigation

navigation.js indexes the course library, individual lessons, projects, repairs, districts, sandboxes, Cargo Yard and Arcade. The game stores up to eight recent activity identifiers in voyage.links. It validates those identifiers when loading a profile. Search filters, the Back list and scroll positions stay in memory for the session. Select the XP counter for a progress summary. Use Ctrl or Command + K for Find. Use Alt + Left for Back. The embedded ferry sends resize and in-page navigation events to its host.

Use python -X utf8 nav-check.py to exercise the navigation in Chrome. Append webkit for Playwright WebKit. Use a fresh profile for the desktop launch tests.


## Code steps and mystery shipments

Open Island → Cargo Yard. Select a crate, edit your function and choose Code steps. Recording uses a separate worker. Skulpt debug suspensions supply the Python frames. The JavaScript tracer uses the Lezer parser to mark statement boundaries in ordinary function bodies. Values are copied and shortened for display. Some constructs have no separate step. Run belt always tests the original source.

After a normal win, open Mystery shipment to predict an answer and practice on five new inputs. The save keeps a seed for the active bonus round and a separate draft. Bonus stars add up to 400 XP. Use node trace-test.cjs for worker and generator checks and python -X utf8 trace-check.py for the interactive debugger checks. Append webkit to run the latter with Playwright WebKit.


Open Island → Cargo Yard to practice the same twenty programming tasks in Python and JavaScript. The scanner checks results using the game’s Python interpreter or JavaScript worker. Each passing solution earns 25 XP once per language. Portfolio exports your most recent passing functions. The first Project Studio course also runs its Python script and checks eight boarding decisions.

Edit cargo-lessons.js to change the progression or test cases. Run node tools-export.cjs to regenerate the guide and standalone Cargo Yard archive. Run python -X utf8 cargo-check.py to exercise all forty solutions in Chrome, or append webkit to use Playwright WebKit.

## Start here

Open Island → Harbor → Start my first shift. Use Courses for 49 full Academy courses, Projects for 14 project courses and 31 specialist workshops, and Arcade for the platform challenges. The island contains a five-stop Python game and seven further district challenges. Dispatch combines several of your saved solutions. Some visual changes are rewards for passing a challenge. The island does not run arbitrary services. The skill tree suggests relevant lessons without locking them.

Use Portfolio to export code. In Unreal, exports go to the game’s Saved/Portfolios folder. For Windows progress, exit with Save and exit and keep a copy of Saved/SaveGames/Adventure.sav. The browser, Linux and Mac desktop editions have JSON export and import in Settings and can import the Windows save. The Windows edition cannot import their JSON. Always keep a backup before replacing progress.

## Island development

Run npm ci, then npm run build. The build calls buildFerry(true) in ferrybuild.cjs to include the ferry. Run node tools-export.cjs to generate the course guide. Edit projects.txt and specialists.txt, then run python -X utf8 kits.py to rebuild kits.json and the separate example archive, followed by another UI and guide build. The output directory is ../outputs. Run python -X utf8 play8.py for the island walkthrough with Playwright and Chrome, or add webkit for Playwright WebKit. These tests use isolated profiles. The Unreal -QuestTest option also uses a separate profile.

world.js handles the editor, reviews, practice queue, project navigation and simulation. voyage.js handles progress, guided reference checks and exports. missions.js supplies the district assignments. island.js defines the island geometry and software renderer. UE/Source/ByteQuest/Stage.cpp renders the Windows island.

Guided repairs check a particular source solution. Use a project’s README to try other implementations in the appropriate toolchain. The local code review offers heuristic suggestions. The workshop rebuilds and extensions are shorter than Academy courses. Standalone kits may require package downloads, development tools and additional setup.

## Unreal project


This is the editable Unreal Engine 5.9 project and the source for its embedded lesson editor. The Windows build runs offline. To play, keep the packaged game folder intact and open the top-level ByteQuest.exe. The project files in this archive are for editing or rebuilding.

## New labs

From Courses, choose New labs. Each of the eleven courses has 30 lessons. Use Learning paths to plan a sequence or enter any chapter directly. Drafts and stars are separate for each language.

- **Scientific Python, Machine Learning and Solar Energy** run in a separate local Pyodide 0.28.3 worker with CPython, NumPy, pandas, SciPy, scikit-learn and pvlib. The first run loads local packages and may take a moment. Use the supplied data. The original Python courses use Skulpt and have different import support. Model outputs in solar and ML lessons are practice calculations on small examples.
- **JavaScript Libraries** provides Lodash as _ and d3-array as d3. It covers transformations, summaries and preparation of chart data.
- **Three.js and Blender Python** share modeling projects. Drag to orbit, use the mouse wheel to zoom or focus the viewer and use arrow keys and + or -. The Three.js runner creates real meshes, then shows supported primitives and transforms in an offline software viewer. Blender lessons execute Python with a simulated subset of bpy. The separate workshop has a native Blender project, scripts and Three.js snippets.
- **Object design** compares Python, Java, JavaScript, C# and C++. Use Compare languages for the same example in another language. Exercises share the same design brief. Stateful tests can call several methods on a single object. The typed labs support only the lesson syntax. Check a complete project with the appropriate native compiler.

### Rebuilding the new material

The generated course data and scientific Python packages are included. The ordinary npm build only needs the files supplied here and npm ci. To edit the library exercises, update tools-data.mjs and run node tools-data.mjs. For scientific Python, update science/curriculum.txt and run python science/generate.py in an environment with NumPy, SciPy, scikit-learn, pandas and pvlib. The generator executes the trusted reference programs. The runtime package names and hashes are in science/manifest.json and third-party notices are in science/notices.txt.

Run node tools-export.cjs to generate the guide and test inputs. Run python fieldkit.py with the scientific libraries installed to produce the practice archive. Run blender --background --factory-startup --python-exit-code 1 --python blender7.py with Blender 5.3 for the gallery. On Windows with Visual Studio 2022, JDK and Roslyn, python objectcheck.py checks reference examples and outputs against the native compilers.

## Desktop portability

The macOS arm64 and Linux x86-64 releases ship the offline 2D version inside Electron. They include the same courses, Arcade, local editor and teaching runtimes. Only the Windows package uses the Unreal 3D stage. See ports/Start Here.txt for launch and transfer instructions. The browser version is also a single self-contained HTML file. Settings can import a copy of a Windows Adventure.sav in the current UQuestSave format. JSON backups move between the two Electron builds and the browser. The Windows Unreal game continues to use its own native save slot.

### Rebuild the desktop packages

1. Run npm ci and npm run build at the project root. Put Course-guide.md at ../outputs/ByteQuest-course-guide.md if you have not regenerated the guide.
2. For packaging use Linux with Python 3.11+, unzip, zip and tar. A temporary directory on a Linux filesystem is needed for the macOS symlinks. Obtain electron-v45.7.0-linux-x64.zip and electron-v45.7.0-darwin-arm64.zip from https://github.com/electron/electron/releases/tag/v45.7.0 and store them under ports as linux-x64.zip and darwin-arm64.zip. The packer verifies SHA-256 digests and includes the runtime licenses.
3. The Mac packer uses rcodesign from apple-codesign 0.29.0. Set RCODESIGN to its executable path. The resulting signature is ad hoc. No Apple Developer ID certificate or notarization is supplied. The local verification checks arm64 code and resource digests. A hardware launch test still requires a Mac.
4. Run each command below from the source root with a fresh staging folder and a fresh output path.

```sh
stage=$(mktemp -d)
python3 ports/pack.py linux-x64 "$stage"
python3 ports/pack.py darwin-arm64 "$stage"
```

### Test on Linux

The app does not need Node or Playwright installed. For development tests, use npm ci --prefix ports and a normal non-root Linux user with a graphical session or Xvfb. The launch test assumes a fresh test profile. It checks the editor, Run shortcut, saved progress after restarting, file export and import, and Arcade access. The suite tests all 1,470 lessons. Pass labs instead of suite to run just the 480 newer lessons. The import test needs Python Playwright with WebKit and Chrome, plus a separate Unreal QuestTest.sav generated with -QuestTest.

```sh
xvfb-run -a node ports/linux-check.cjs "$stage/linux-x64"
xvfb-run -a node ports/linux-check.cjs "$stage/linux-x64" suite
python3 ports/transfercheck.py ../outputs/ByteQuest.html /path/to/QuestTest.sav webkit chromium
```

## Courses

Choose Start Python for a first programming experience. Learning paths offers seven optional study sequences. Search the library by course or lesson title, or choose In progress to pick up a course. Choose a course card to see its lesson plan and prerequisites. Each lesson has three stages and a guided walkthrough. Use Walkthrough below the editor to read the worked example in small steps. Each stop highlights the relevant code. Guide explains the concept and the lab setup.

1. Learn. Predict the original result, run the example and try other values. Incorrect predictions have no penalty.
2. Practice. Replace the highlighted code and run the result. Reset restores the example and selection.
3. Mission. Solve a new task with the same idea. Try the hint before revealing the solution. Read the output or interact with the live preview. The game checks the result when you run the code.

The three stages earn crystals worth 5, 10 and 20 XP. Collecting all three gives 5 more XP. Replays are free. Work is saved separately for each stage and course. Courses and Arcade share an XP total. Select Courses to return to the course picker.

The Academy has 65 paths with 100 lessons each. Projects has 45 tracks with 100 activities each. Run python compile26.py and node paths-test.cjs before node build.cjs after editing course source data. The three text banks feed courses26.json. paths26.js merges the ordered modules with the original catalog and kit keys at runtime. The original runner exercises remain in catalog.js and carry forward all existing marks. study26.js separates reference drills from runnable tasks. incidents26.js contains offline operations scenarios. Course-guide.md lists every chapter, lesson and project. The first 1,080 lessons retain their original identifiers to preserve existing saved progress. Previous projects appear as milestones before the extended chapters. There is no requirement to redo those projects.

Use Jump to a chapter in a course plan. Lesson notes & terms explains common words from the current program. For many function missions, Compare test cases shows the expected results. In the new function workshops it also shows how the example function differs. The new Data Analysis course uses Python. Regular Expressions and Functional Programming use JavaScript.

Some challenges are deliberately shared across courses. The C#, C++ and Java practice labs let you transfer the same calculation and loop skills between languages. Frontend and React let you implement the same interactions in two ways. Each lesson is scored in its own course. Passing a mission means its educational checks passed. Equivalent solutions are often possible and this does not guarantee that every detail of the implementation is correct.

### Language labs

C#, C++ and Java have independent courses covering output, variables, constants, arithmetic, text, choices, loops, collections and integer functions or methods. The lab handles the surrounding program. Edit the snippet, then use Full program to view your code in its context. After running, select Follow the values to inspect up to 90 recorded changes, conditions and outputs. The classroom interpreter implements a limited subset. Some valid programs are outside its vocabulary and it does not reproduce every compile-time error or numeric edge case. For arbitrary code use a full compiler. The 270 supplied examples, practice changes and solutions were also checked with the installed Java, C# and C++ compilers during development.

The TypeScript course builds on JavaScript. The embedded TypeScript compiler checks the source in strict mode using a selection of standard library declarations, then executes the JavaScript in a local worker. This lab focuses on self-contained code. External modules and project configuration are outside its scope.

### Concept pathways

Use Python for Object-Oriented Programming, Data Structures and Algorithms. The Algorithm lab has two illustrated examples for each of the first ten algorithm lessons. They are independent, step-by-step demonstrations. Run your own solution in the code editor to check it against the mission tests.

Use JavaScript for SOLID Principles, Design Patterns and System Design. The first two build on Architecture. System Design exercises are small, sequential simulations of capacity, request distribution, caching, queues and retries. They are designed to teach the underlying decisions. They do not run a distributed deployment.

### Software design path

Select SQL in the library to open its course plan. Take SQL first if you have never written a query. In the editor, Data opens a map of the starting tables. Select a table to see its columns and rows. Explore SELECT, sorting, joins, aggregation and report design. Graded SQL queries run on two datasets, including a larger roster where two pilots share a name. Compare expected rows is available when a query returns the wrong data on the starting roster.

Database Design follows SQL. Start with one table and work toward keys, constraints, normalization, transactions, migrations, indexes and views. The booking project tests your schema by writing data, including conflicting bookings. The lab uses SQLite through sql.js in an offline worker. All records are fictional. Each run creates a fresh database, so an experiment cannot change your next attempt. The query preview shows up to 50 rows. Results over 300 rows require a smaller query.

After JavaScript, take Architecture to practice contracts, ownership of state, replaceable dependencies, adapters and service boundaries. Follow it with Software Testing. You will write checks for correct and deliberately faulty implementations, then refactor under tests. These are independent exercises set in the same fictional flight service. They do not deploy a shared server.

Open Design review in SQL, Database Design, Architecture or Software Testing for three short decisions. Try either response to see its consequences. Review progress is saved independently from lesson XP.

Python, JavaScript and HTML introduce programming or markup from scratch. Follow HTML with CSS. Start Frontend after HTML, CSS and JavaScript, React after HTML and JavaScript, and Node.js after JavaScript. Backend builds on JavaScript and Node.js. The courses cover selected foundations. Try Arcade for additional object-oriented design puzzles.

## Arcade

Choose a level on the map. Edit the program, then press Ctrl+Enter or Run code. On levels 1–8 you can use Step or F10 to inspect one tile or jump at a time. Drag the 3D scene horizontally to orbit. The expand button enlarges the world. Use Settings to change playback speed, reduce motion, adjust text size, or save and exit. If the editor captures Tab for indentation, use Escape then Tab to leave it.

Open the lesson guide to see a worked example. Try your own approach first. Hint reveals one idea and then, only if requested, a complete answer. Reset restores the starter program. Undo can recover the last edit.

- 1–8 cover movement, names, loops, functions, conditions, lists and route planning. Level 8 supports extra shuffled paths.
- 9–15 cover HTML, CSS, React, simulated Node.js requests and short C#, C++ and Java challenges.
- 16–21 cover refactoring, constructors, object state, encapsulation, composition and polymorphism. Passing test groups move the robot, and a complete suite opens the portal.

Both the path and object chapters support Python and JavaScript. Drafts save separately per language. XP is awarded once per level. The native application writes an Unreal SaveGame slot called Adventure. The optional browser edition uses its own local storage. These saves do not synchronize.

## Rebuilding

The Unreal project is UE/ByteQuest.uproject. It includes Unreal material and texture assets in UE/Content/World and a ready-made editor page in UE/Content/UI. With the Visual Studio 2022 C++ gaming tools and Unreal Engine 5.9 installed, build ByteQuestEditor for Development Win64 and run the project. The map uses the engine Entry level. The world is created in StartPlay, so use Play to see it.

From the extracted source folder, set the path to your engine in PowerShell if it differs from this example.

```powershell
$Engine = "$env:USERPROFILE\Epic Games\UE_5.9\Engine"
$Project = (Resolve-Path .\UE\ByteQuest.uproject).Path
& "$Engine\Build\BatchFiles\Build.bat" ByteQuestEditor Win64 Development "-Project=$Project" -WaitMutex
& "$Engine\Build\BatchFiles\RunUAT.bat" BuildCookRun "-project=$Project" -platform=Win64 -clientconfig=Development -build -cook -map=/Engine/Maps/Entry -stage -pak -NoIoStore -nop4 -unattended -nodebuginfo
```

Find the staged Windows build under UE/Saved/StagedBuilds/Windows. The UI folder must be staged as loose NonUFS files, as configured. To rebuild just the lesson editor, install Node.js and run `npm ci`, then `npm run build`. This regenerates UE/Content/UI/index.html, the sibling labs folder and the optional browser edition at ../outputs/ByteQuest.html. The first dependency install needs internet access. With Google Chrome and Playwright for Python installed, run `python -X utf8 smoke.py` after building the UI. Run python -X utf8 testall.py to run five checks for each of the 1,470 lessons. Run python -X utf8 pathcheck.py for project, review, negative and persistence checks in the browser. Run python -X utf8 librarycheck.py to verify the search, paths, traces, compiler errors and responsive layout. The native -QuestTest argument is for automated testing. It uses a separate save slot and exits automatically.

Run python -X utf8 studies.py to verify every new project, chapter links, test comparisons, a complete data lesson and saved drafts. The regular UI build consumes the embedded JSON files as shipped. If editing the instructor exercises, regenerate labs.json using node forge.cjs with Python available on PATH. Use node makeweb.cjs for events.json and node makeqa.cjs for qa.json. These build tools evaluate the bundled reference programs. Never supply player code to them. Bundle catalog.js to library.cjs using esbuild for Node, then run node syllabus.cjs to refresh the guide.

## Source map

- workshops.js and lineguide.js turn instructor examples into prediction, practice and coding missions. concepts.js provides the reference cards. The exercises in programs.txt, applied.txt, typedlab.txt, designlab.txt and more.txt supply the function workshops. They are stored in labs.json for the game.
- web.js handles HTML, CSS and client exercises. interact.txt supplies parallel DOM and React challenges. database.js contains the SQL and schema workshops. testing.js supplies additional test-writing exercises.

- languages.js builds standalone program views and the three beginner labs. clab.js implements the bounded interpreter. tscheck.js runs the bundled TypeScript compiler in the lesson worker.
- topics.js, foundations.js and designpaths.js contain the TypeScript and concept courses. explorer.js provides the interactive algorithm examples.

- academy.js and academy.css handle course selection, saved drafts, lessons, walkthroughs, hints and progression.
- catalog.js combines lessons in basics.js, design.js, client.js, server.js, sqlcourse.js, schema.js and engineering.js. walkthrough.js parses the line annotations. decisions.js contains the design reviews.
- sqlworker.js creates temporary SQLite databases and checks returned rows, table metadata and behavior. build.cjs embeds SQLite in the offline page.
- runner.js launches sandbox.js in a worker or frame.js in an isolated page with optional React support from jsx.js. validation.js runs the course checks.


- UE/Source/ByteQuest/QuestMode controls the camera, bridge, lifetime and native save slot. Stage.cpp generates the 3D geometry, movement, effects and orbital camera. The three original backgrounds were made with the built-in image generator. See art.txt for prompts. The material and texture assets are included.
- index.html, style.css, app.js and editor.js implement the interface, CodeMirror editor, native messages and lesson flow. art.js draws icons and the browser edition's 2D view.
- levels.js and mastery.js contain the campaign and examples. tutor.js and review.js provide guidance and code feedback.
- worker.js runs path programs and request tests. labtests.js checks class behavior. react.js transforms JSX and renders React components. typed.js interprets the small method exercises.

Python uses Skulpt with Python 3 syntax. JavaScript uses Chromium. Node.js exercises simulate a subset of the APIs with temporary files and local requests. Backend runs JavaScript handlers against in-memory test data. Frontend previews support simple event handlers. Use array methods in live previews and the JavaScript course for loop practice. The HTML preview displays markup with scripts disabled. The C#, C++ and Java Arcade challenges evaluate a small subset of expressions, conditions and returns. They are not full compilers. The checks are educational. Use your own code and do not treat the offline game as a secure environment for third-party programs.
