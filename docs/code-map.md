# Code map

## From the pier to a saved lesson

1. `build.cjs` bundles the small browser entry in `src/adventure/arrival.js` and a separate compressed `app.js`. The pier in `src/adventure/pier.js` validates one sign using the starter patterns in `src/adventure/starters.js` without loading the catalogue. A saved profile bypasses the pier. The Unreal page exposes `startQuest` synchronously and uses the same pier after the native save handshake.
2. `app.js` owns the host bridge, storage, settings and Arcade runner. It starts `src/lessons/academy.js`, which owns route changes and editor lifetimes. A route change cancels outstanding jobs, disposes the previous view and keeps the movement canvas in Arcade.
3. `src/adventure/map.js` and `library.js` use the same catalogue and lesson IDs. The map groups each unit into pages of up to ten stops and stores the selected course in `voyage.notes.active26`. Navigation builds its full Find index on demand. `src/curriculum/catalogue.js` is the course planner and provides `cleared`, `earned` and `resumeAt`. Preserve its stable course numbers and content keys.
4. The three-stage runner tracks a bit mask per lesson. The workshop runner handles variable-length plans, visual labs have their own controls and Arcade owns movement. All share a profile. `src/play/tools.js` supplies Snap Blocks, bug dares and, for Python and JavaScript, X-Ray in both code editors. `src/play/stage.js` mounts one harbour prop or boss and leaves visual labs to their own previews. `runner.js` executes submitted programs and `trace-worker.js` runs X-Ray in isolation.
5. `src/adventure/rewards.js` connects first clears to the state rules, concept cards, chapter recap, sandbox and exports. `src/feedback/celebrate.js` compares successive totals for combos and HUD animation. Opening a save establishes the baseline. Session combos never multiply XP.

## Release 13.4 entry points

- `course-index.cjs` builds main, total and core counts, project keys and first-chapter summaries using the audit compiler. The game combines these with the stable course IDs, names, icons, colours and descriptions. `course-search.js` assigns the shelves and families. Accessing lesson data runs the course-specific parts of `depth.js` and `src/lessons/curriculum.js` once. Search, legacy migrations, the notebook and exports may request multiple courses.
- `src/adventure/routes.js` parses first-visit hashes. `arrival.js` waits for the active explorer, then loads the standalone payload or hosted game script. `src/lessons/academy.js` resolves the route and `navigation.js` maintains the active tab and recent destinations.
- `src/play/keyboard.js` obtains the current document through the CodeMirror controller in `editor.js`. `comments.js`, `split.js` and `trophy.js` own line edits, pane resizing and PNG rendering. `src/feedback/haptics.js` selects the WebView port or browser vibration.
- `build-web.cjs` emits hosted assets. `lab-assets.js` joins ordered bytes before JSON decoding. `src/web/` contains the cache worker, restart prompt and sandbox frame bootstrap. Android uses `android/build.py` for APK staging and `android/gradle/prepare.py` for Play staging.

## Where changes belong

| Folder | Responsibility |
|---|---|
| `src/adventure/` | Arrival, header, navigation, trail, Library, notebook, Workshop Shop and reward presentation |
| `src/curriculum/` | Course catalogue and planner, AI courses, chapter cases, operations, policies and advanced workshop banks |
| `src/lessons/` | Academy controller, workshop runner, curriculum assembly, first steps, coach, replay, review sessions and project portfolio |
| `src/play/` | Reactive stage, shared editor interactions, Sky Painter, Bug Blitz and play styles |
| `src/state/` | Profile validation, migration, draft keys, persistence, transfer, learning records, rewards and collection rules |
| `src/feedback/` | Synth, ambient music, visibility-aware animation scheduling, particles, prizes and combos |
| `src/island/` | Sunrise Bay controller, renderer, simulation, guides, projects and 12 challenge games |
| `tests/` | Node regressions and domain tests, including `adventure.test.cjs` |
| `checks/` | Playwright checks. Start with `game-feel.py`, `adventure-check.py`, `library-check.py` and `nav-check.py` after a build |
| `review25/` | Authored catalogue and Studio track data. See the [editing instructions](../README.md#runtime-and-course-banks) |
| `science/` | Python packages, runtime manifests, wheels and simulation data |
| `ports/`, `UE/` | Desktop launchers and the Unreal host |
| `docs/` | [Performance measurements](performance.md), course tracking and [playtest guide](playtest-guide.md). Earlier reviews and handoff notes describe previous releases |

## Play and rewards

- `sandbox.js` at the root runs the worker checks. Its observations keep actual values and pass flags separate from the text console. The stage uses those values for the sign, ticket and gate, and counts passed checks for the gremlin. A disposable execution replay identifies visited branch bodies for supported Python and JavaScript examples. Traces never decide credit.
- `src/adventure/byte.js`, `props.js` and `crew.js` draw SVG actors. The wardrobe maps saved slot IDs and original suit unlocks onto one preview. Keep shop indices stable when adding prizes.
- `src/play/sandbox.js` runs Sky Painter through the Python or JavaScript lesson worker and renders a live HTML/CSS sign in a sandboxed frame. The canvas accepts at most 32 validated rockets. `src/island/toys.js` is the SVG control layer for the challenge rules in `games.js`. The first two Python and JavaScript chapter projects record their output in `voyage.deployed.pier0` and `pier1`. Completed chapter IDs switch on the signs and masts.
- `src/play/blitz.js` pairs active-course puzzles with prediction cards from completed lessons. It also owns the clock and combo. `src/state/harbour.js` grants supplies and settles rounds. The calendar increments on a claim, with a local day guard on both the crate and the bounty. Missed dates never advance or reset the counter. Sprint and relaxed records are separate.

## Save contract

Keep `bytequest.save.v1`. The profile envelope contains Arcade progress, `academy` (stage marks and drafts) and `voyage` (activity wins, notes, deployed work, drafts, learning and rewards). Names such as `recent26_`, `story10` and `project11` are durable storage identifiers. Avoid changing them when renaming a module or label.

- `src/state/profiles.js` takes a storage adapter. The browser directory `bytequest.explorers.v1` keeps names, colours and the active ID. The home explorer owns the original key unchanged. Other slots append a random ID. Switching flushes drafts and reloads the selected slot. Export, import and reset apply to the current explorer. The Unreal bridge continues to own its native save.
- `src/state/storage.js` imports each opened explorer into the `profiles` store of the `ByteQuest` database. Saves up to 4,096 characters keep a synchronous mirror. Larger saves leave a marker after commit. Blur, hide and page exit checkpoint pending writes. When IndexedDB is unavailable a local JSON save still works. A marker without readable database content blocks writes to protect the original. Browser persistence is a best-effort request.
- `profile.js` validates the envelope and protects unreadable data. `transfer.js` checks imported JSON and Unreal saves. `save-queue.js` coalesces draft writes and flushes on page exit.
- `progress.js` validates the voyage. `migrations.js` converts earlier wallet balances, addresses, notebook entries and draft names on load. Fresh profiles and converted profiles skip the historical course conversion. The editor writes the same `lesson:revision:index` identity used by review. Use the authored task index even when a linked exercise is hidden. Change the revision when a task changes meaning. See `lesson-keys.js` and `tests/learning.test.cjs`.
- `learning.js` records attempts and review dates separately from XP. `rewards.js` owns daily and weekly goals, XP rules and badges. `collection.js` owns Sparks purchases, ranks, equipment and chests. Only the first clear pays. Persist cosmetic IDs in a stable order.

## Build boundaries

Run `npm ci`, `npm test` and `npm run build` from the root. The standalone page embeds data and compressed workers. `lab-assets.js` inflates worker source on demand. Desktop and Unreal pages use the same scripts with local packs in `UE/Content/UI/labs/`. Both `windows11.py` and `ports/pack.py` consume generated pages. Build before packaging. `zip.py` packages the sorted tracked source list, including the guides in this repository, and validates the archive. Stage new sources before running it.

## Root content, engines and audits

`src/curriculum/catalogue.js` assembles the current course list. `src/lessons/curriculum.js` groups units in one pass and stores a shared chapter index per course. Goals, teaching points and prerequisites are computed independently on first access. Three-stage missions return an `anchorIndex` into the authored lessons. Workshop plans return an array of tasks. Both run in the current game.

Some source data and generators retain release numbers in filenames. Use the table below to find their owners.

| Area | Start with | Related files |
|---|---|---|
| Shell and Arcade | `app.js`, `index.html` | `art.js`, `style.css`, `editor.js`, `playtest-log.js` |
| Course catalogue | `src/curriculum/catalogue.js` | `course-search.js`, `catalog.js`, `courses26.json`, `compile26.py` |
| Lesson planning and teaching text | `src/lessons/curriculum.js`, `teaching.js` | `goal-text.js`, `academy-teaching.js`, `applied-teaching.js`, `studio-teaching.js`, `*-warmups.js`, `worked-examples.js` |
| Core courses | `python-foundations.js`, `javascript-foundations.js`, `html-foundations.js`, `css-foundations.js`, `sql-foundations.js` | `basics*`, `src/lessons/first-steps.js`, `walkthrough.js`, `opening-*`, `python-projects.js`, `javascript-projects.js` |
| Visual courses | `visual-courses.js` | `cs0.js`, `discrete.js`, `webnet.js`, `security.js`, `localdev.js`, `os-*`, `langbuild.js`, `interpreter.js` |
| Studio project tracks | `studio.js` | `studio-*`, `series-*`, `port-*`, `workshop-*` |
| Practice relays and projects | `project-relay.js` | `relay-*`, `project-*`, `practice-*` |
| Hardware, data and field labs | `field-course.js` | `field-*`, `devices.*`, `signal.*`, `energy.js` |
| Operations, Git and shell | `ops-course.js`, `git-course.js`, `linux-course.js` | `ops-*`, `git-*`, `shell*` |
| AI courses | `src/curriculum/ai-courses.js` | `ai-*` |
| Code runners (workers) | `worker.js` | `sqlworker.js`, `language-worker.js`, `trace-worker.js`, `git-worker.js`, `ops-worker.js`, `threeworker.js`, `sandbox.js`, `runner.js` |
| Island (Sunrise Bay) | `src/island/bay.js` | `island*`, `world.js`, `voyage.js` |
| Arcade and mini-games | `levels.js` | `sea*`, `rally.js`, `cargo*`, `ferry*`, `level-studio.*` |
| Capstones and clients | `cap-ui.js`, `client.js` | `cap-*`, `client*`, `clients*`, `contracts.js` |
| Build and packaging | `build.cjs` | `zip.py`, `windows11.py`, `build-assets.cjs`, `ferrybuild.cjs`, `ports/pack.py` |
| Audits | `course-quality-audit.cjs` | `pedagogy-audit.cjs`, `sequence-audit.cjs`, `course-progress.cjs`, `curriculum-audit.cjs`, `eleven-audit.cjs`, `check-unused.cjs` |
