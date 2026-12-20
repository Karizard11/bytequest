# ByteQuest 13.0 — Consolidated Review & Codex Fix Plan

## Implementation and verification · 19 December 2026

Phases 1 and 2 are implemented. The original findings below describe the previous behavior. For setup and current commands see [README.md](../README.md).

- The Python follow-up covers lessons 1–50. The first five chapters end in independent projects. Run `node python-foundations.test.cjs` to check the lesson sequence, starter programs, solutions, alternate answers and first two Field station log stages.
- Regenerating the 100 base paths now reproduces the reviewed catalog. The audit covers 65 Academy courses, 7,869 numbered lessons and 45 Studio tracks.
- All 14 review regressions, the full npm suite, both web builds and the separate Ferry build passed.
- Offline Chrome checks at desktop and phone widths covered Lesson 1 through Mission and Lesson 2 through its prediction and code repair. The checks exercised errors, replay, navigation, keyboard focus, recovery and export. All 14 sandbox starters passed on each web build. Native packages were not tested.
- WebP backgrounds reduced each main HTML build by 6.37 MB. The source PNGs are retained.
- A local offline Chrome trial of a single print call took 38 ms on first use of Skulpt and 694 ms on first use of Pyodide. A warm Pyodide worker ran subsequent calls in about 1 ms. These are observations on one Mac. Keep Skulpt for the opening lessons pending broader device and compatibility tests.

This handoff combines two independent reviews of ByteQuest 13.0 (Claude + Gemini) verified against the actual source code in this directory. It is scoped so Codex can fix the highest-impact beginner bugs and onboarding issues cleanly without breaking existing tests or security boundaries.

---

## 1. Environment & Git Setup (Run Once Before Editing)

If `git`, `node`, or `python3` are not yet installed on this Mac:

```sh
# 1. Install Apple Command Line Tools (provides git + python3)
xcode-select --install

# 2. Install Node.js LTS (via Homebrew or https://nodejs.org)
# e.g., with Homebrew: brew install node

# 3. Initialize git and create the clean baseline commit
cd ~/Projects/ByteQuest
git init -b main
git add .
git commit -m "Import ByteQuest 13.0 source baseline with handoff plan"

# 4. Install dependencies and verify baseline
npm install
npm test                  # Existing suite — should PASS on baseline
npm run test:regressions  # New regression checks — expected to FAIL before Phase 1 fixes
```

### Repo Guardrails (Read Before Editing)
- **`check-unused.cjs` is part of `npm test`**: it runs TypeScript `noUnusedLocals` across every `.js` module reachable from `app.js` and workers. Never leave unused imports, helpers, or variables.
- **Course build pipeline**: if you edit Python course generator banks, run `python3 compile26.py` and `node paths-test.cjs` before `npm run build`.
- **Preserve security hardening**: do NOT weaken CSP headers, iframe `sandbox="allow-scripts"`, Electron `ports/desktop.cjs` sandboxing/network blocking, or worker isolation in `runner.js`.
- **Single-file vs desktop build**: `build.cjs` already lazy-loads `labs/*.js` (~94 MB of Pyodide/PHP/Ruby) for desktop/Android/UE (`ports/ByteQuest.html` is 17.2 MB). Only the standalone `outputs/ByteQuest.html` (111 MB) embeds them inline so `file://` works offline. Do not break single-file offline play.
- **Out of scope for this pass**: do NOT reorganize the ~350 flat files into new folders, do NOT rewrite all 12,369 lessons into YAML, do NOT add new courses, and do NOT touch `UE/` C++ code.

---

## 2. Phase 1 — Verified Beginner Bugs (Highest Priority)

Every item below has a matching regression check in `review-regressions.test.mjs` (except #5 and #10, which should be verified directly and added to `review-regressions.test.mjs` as you fix them). Once all Phase 1 fixes pass, add `node --test review-regressions.test.mjs` into the main `"test"` script in `package.json`.

### Bug 1: Wrong advice on unquoted strings in Python Lesson 1
- **Location**: `academy.js:602-605`
- **Root cause**: Core Python runs on Skulpt 1.2.0 (`runner.js:13`, `sandbox.js:45`), which reports `ParseError: bad input on line 1` when a beginner writes `print(Welcome Byte)` without quotes. Line 603 matches `/Indentation|indent|bad input/i` before the general `SyntaxError` check on line 604, telling the learner *"Check the preceding line and indentation. After a colon, indent…"* when there is no colon or preceding line.
- **Fix**:
  1. Remove `|bad input` from the indentation regex on `academy.js:603`.
  2. Add a targeted check for `bad input` / `SyntaxError` when `print(...)` has unquoted words (or general `bad input`) that suggests checking quotation marks around text as well as matching parentheses/brackets.

### Bug 2: Wrong-prediction feedback contradicts Lesson 1
- **Location**: `academy.js:651`, `basics.js:8`
- **Root cause**: `academy.js:651` formats wrong predictions as:
  `'You predicted “' + l.options[guess] + '”. The program gives “' + l.options[0] + '”. '`
  In Python Lesson 1 (`basics.js:8`), options are `["Hello", "“Hello”", "print"]`. Picking `"Hello"` outputs `You predicted ““Hello””. The program gives “Hello”.` — wrapping the answer in quotes in the exact lesson that teaches quotes do NOT appear in output.
- **Fix**: Render predicted and actual output inside distinct inline `<code>` / output-pill elements (using safe escaping) without surrounding quotation marks, and state clearly that the prediction differed from the actual output. Also change Lesson 1's option 1 in `basics.js:8` from curly `“Hello”` to straight `"Hello"` so it matches real code syntax.

### Bug 3: Python Lesson 1 spoils its own prediction quiz
- **Location**: `first-steps.js:24-41`, `lesson-coach.js:47-55`, `basics.js:8`
- **Root cause**: `firstDemo()` immediately runs `pick(0)`, displaying `What you write: print("Hello")` and `What appears: Hello` right alongside Lesson 1's prediction prompt for `print("Hello")`.
- **Fix**: Use a different word in `firstDemo` (e.g., `['Welcome', 'Ready', 'Go!']` or `['Bay', 'Ready', 'Go!']`) so the interactive demo teaches the concept without directly displaying the exact answer `Hello` for the `print("Hello")` quiz—or reveal the prediction quiz only after stepping past `First steps`.

### Bug 4: Python Lesson 2 explanation contradicts its worked example
- **Location**: `courses26.json` (Python Unit 0, item 1: `"Read a console"`), `opening-workshops.js:4`
- **Root cause**: `courses26.json` defines the worked example as `["print(\"Hi\")", "The console shows Hi without its quotes."]`, while `opening-workshops.js:4` runs `print("Wind")` with `"Quotes tell Python which characters are text. Only Wind appears on screen."` and asks about `print("Bay")`.
- **Fix**: Align the worked example and explanation across `courses26.json` and `opening-workshops.js` (make both consistently use `print("Wind")` → `Wind`, or `print("Hi")` → `Hi`), and add a test check ensuring worked examples match their descriptions.

### Bug 5: Curly quotes inside inline code in questions
- **Location**: `basics.js`, `academy.js`, `study26.js`, `opening-workshops.js`
- **Root cause**: Code fragments in prompts/choices sometimes appear in prose with typographic/curly quotes (e.g., `“Hello”` or `print(”Bay”)`), which cause syntax errors if copied into the editor.
- **Fix**: Ensure code snippets in prompts, choices, and feedback use straight ASCII quotes (`"` / `'`) and are rendered in `<code>` tags where possible.

### Bug 6: Monospace font ligatures turn `!=` into `≠`
- **Location**: All `*.css` files (`style.css`, `academy.css`, `study26.css`, `v8.css`, `ferry.css`, `signal.css`)
- **Root cause**: JetBrains Mono (`Mono`) is used across the CodeMirror editor, console, walkthroughs, prediction buttons, and Replay view, and zero CSS files disable ligatures. Beginners see `!=`, `<=`, `>=`, `==`, `=>` as single glyphs (`≠`, `≤`, `≥`) and try to type those characters.
- **Fix**: Add a global rule in `style.css` (and verify it applies to `.cm-content`, `code`, `pre`, `#printed`, `#predict button`, `.replay13`) setting:
  ```css
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0, "calt" 0;
  ```

### Bug 7: `Replay execution` offered after syntax/runtime errors
- **Location**: `replay13.js:17-25`
- **Root cause**: `offerReplay()` sets `button.hidden = !(recorded || usable || observations?.length)` without checking `res.error`. For Python/JS, `usable` is still `true` even after a SyntaxError, showing a broken `▷ Replay execution` button.
- **Fix**: Hide `Replay execution` when `res.error` is truthy and there are no recorded trace frames or test observations (`const canReplay = !res.error && (recorded || usable)`). Keep `Inspect test runs` / `Inspect rows` available only when actual `observations?.length` exist.

### Bug 8: Silent save corruption overwrite + invisible quota errors + save schema version
- **Location**: `app.js:66-97`, `transfer.js`
- **Root cause**:
  - `app.js:69`: `try { if (!native) Object.assign(save, JSON.parse(localStorage.getItem(key)) || {}); } catch {}` silently discards a corrupted save and overwrites it on the next write.
  - `app.js:91-95`: `localStorage.setItem` quota failures only set `$("xp").title`, which almost no learner will notice.
  - The live `localStorage` save object has no explicit schema version field (only exports in `transfer.js` have `format: "ByteQuest-1"`).
- **Fix**:
  1. Add `version: 1` to the default `save` object in `app.js` and preserve/validate it on load and in `transfer.js`.
  2. When `JSON.parse(raw)` fails on a non-empty `localStorage.getItem(key)`: back up the raw string to `bytequest.save.corrupt.<timestamp>` (best-effort) before resetting, and show a visible status banner/dialog explaining that recovery failed and how to export/inspect it.
  3. On `writeProfile()` failure (`QuotaExceededError`), show a visible inline warning banner (not just a hover tooltip) with a direct button to **Export save** and an option to clear old lesson drafts to free space.

### Bug 9: CodeMirror keyboard focus trap (Accessibility — WCAG 2.1.2)
- **Location**: `editor.js:101-118`
- **Root cause**: `indentWithTab` captures `Tab` unconditionally inside the CodeMirror editor, trapping keyboard-only users with no way to Tab out to the Run button.
- **Fix**: Add an `Escape` key handler (or `Esc` then `Tab` mode) so pressing `Escape` blurs the editor or temporarily releases `Tab` focus navigation, and document the shortcut cleanly (`aria-description` or subtle hint).

### Bug 10: Overly brittle regex grading (`spec.need`) rejects valid beginner solutions
- **Location**: `basics.js`, `sandbox.js:118`
- **Root cause**: Exercises validate output *and* a source regex (`spec.need`) such as `items\.append\(['"]shield` or `len\s*\(supplies` or `for\s+\w+\s+in\s+weights`. Valid beginner solutions like `item = "shield"; items.append(item)` or `len( supplies )` fail with *"The result looks right. Try using the technique from this lesson too."*
- **Fix**: Relax `spec.need` patterns in `basics.js` (at minimum Python lessons 1–30) so they check for the concept (`\.append\s*\(`, `\blen\s*\(`, `\bfor\b`) rather than rigid literal arguments or spacing. Add unit tests for valid alternative beginner answers.

---

## 3. Phase 2 — First-5-Minutes Onboarding & UI Simplification

Once Phase 1 is green and committed, tackle the highest-impact UX improvements:

1. **Direct beginner entry (`academy.js:678-690`)**:
   - Currently a fresh save (`!state.page`) lands on `voyage.show(v.view)` (Sunrise Bay, ~78 buttons, 4 currencies).
   - Change fresh first-run boot (when XP === 0 and no completed lessons/arcade levels) to show a clean welcome banner or open **Python Lesson 1** directly, with a single clear path to **Explore Courses** or **Sunrise Bay** later.
   - Preserve existing users' saved `state.page` so returning learners aren't disrupted.
2. **Courses library hierarchy (`course-search.js:29-45`, `academy.js:309`)**:
   - Move `"Programming languages"` and `"Data & markup"` above `"AI & agents"` and `"Electronics & networks"` in `course-search.js`.
   - Replace the overwhelming `0 / 7869 lessons complete` header counter (`academy.js:309`) with per-course progress and a clear **"Continue"** / **"Recommended: Start Python"** top card.
   - Keep `paths-test.cjs` passing (verify filter counts stay intact).
3. **Declutter Lesson 1 & Course Outline**:
   - Group secondary buttons (Signal Lab, Level Studio, Which language?, Optional practice, Reef Rally, etc.) into a collapsible **"More / Extras"** menu so beginners see one primary action per step.
4. **Honest error messages for simulated runtimes (`clab.js`, `systems-lab.js`, `sandbox.js`)**:
   - When the C#/Java/C++ classroom interpreter, Rust/Go subset, or simulated Node/Blender modules reject unsupported language features, clearly state *"This offline teaching subset does not support X yet"* instead of implying the learner's syntax is wrong.
   - For core Python (Skulpt 1.2.0), catch common unsupported Python 3 features (e.g., `match`/`case`, unsupported stdlib imports) with a clear message rather than a cryptic Skulpt traceback.

---

## 4. Phase 3 — Quick Wins (Optional Follow-Up)

- **Compress background PNGs**: convert `valley.png`, `forest.png`, and `harbor.png` (~6 MB raw / ~8 MB base64) to WebP and update `build.cjs:40` (saves ~6–7 MB in every single build).
- **Trim `README.md`**: move historical release notes into `CHANGELOG.md` and keep `README.md` focused on what ByteQuest is, how to install/test/build, and accurate counts.
- **Evaluate Pyodide for core Python**: long-term, migrating core Python off Skulpt 1.2.0 onto Pyodide (or offering Pyodide when available) eliminates Python 3 edge-case bugs, though keep startup latency in mind.

---

## 5. Verification Checklist Before Handing Back

- [x] `npm run test:regressions` passes 100%
- [x] `npm test` passes 100% (including `check-unused.cjs`, `paths-test.cjs`, `education13.cjs`, `application-test.cjs`, `ai-tests.cjs`)
- [x] `npm run build` succeeds and produces `../outputs/ByteQuest.html` and `ports/ByteQuest.html`
- [x] Chrome walkthrough of Python Lesson 1 (Learn → Practice → Mission) and Lesson 2 (predict and repair) confirms:
  - First-time user reaches Lesson 1 cleanly without Sunrise Bay clutter
  - `print(Welcome Byte)` gives a helpful quotes/syntax hint, not an indentation hint
  - Wrong prediction on Lesson 1 does not wrap `Hello` in quotes
  - Lesson 1 does not leak `Hello` in `What appears` before predicting
  - Lesson 2 worked example matches its explanation
  - `!=` renders as two characters, not `≠`
  - Syntax errors do not show `Replay execution`
  - Corrupting `localStorage["bytequest.save.v1"]` backs up the corrupt string and shows a visible notice instead of silently wiping it
