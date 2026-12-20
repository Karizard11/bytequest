# Code map

ByteQuest keeps most source modules in the repository root because `build.cjs`, `zip.py`, the desktop packager and the Unreal templates all address them by path. This map groups them by purpose so you can find things without moving them.

## Folders

| Folder | Contents |
|---|---|
| `docs/` | Developer documents: course review, roadmap, progress tracker, teaching progress, this map and the [playtest guide](playtest-guide.md) |
| `tests/` | Node test files (`*.test.cjs`, `*.test.mjs`). Run them with `npm test` from the repository root |
| `checks/` | Python Playwright checks against the built game. Run them from the root, for example `.venv/bin/python checks/smoke.py` |
| `review25/` | Course catalogue, Studio track and client data |
| `science/` | Offline Python packages (Pyodide wheels) and the field simulation |
| `ports/` | Desktop packaging (Electron) and the standalone launcher |
| `UE/` | Unreal Engine project that hosts the same lessons |

The root also keeps the player guides that ship with each release: `Read me.md`, `Sunrise Bay.md`, `Sailing guide.md`, `Capstones.md`, `Course capstones.md`, `Signal Lab.md`, `Course-guide.md`, `Field guide.md` and `AI workshop.md`.

## Source modules by area

The number in some file names (for example `ai27.js` or `curriculum13.js`) is the release in which the module was added. It isn't a version you need to match.

| Area | Start with | Related files |
|---|---|---|
| App shell, navigation and settings | `app.js`, `index.html` | `navigation.*`, `transfer.js`, `save-queue.js`, `profile.js`, `playtest-log.js`, `style.css` |
| Lesson screen | `academy.js` | `academy.css`, `lesson-*`, `editor.js`, `stepper.js`, `choices.*`, `choice-feedback.js` |
| Course catalogue and library | `paths26.js` | `course-browser.js`, `course-search.js`, `catalog.js`, `courses26.json`, `compile26.py` |
| Lesson planning and teaching text | `curriculum13.js`, `teaching.js` | `goal-text.js`, `academy-teaching.js`, `applied-teaching.js`, `studio-teaching.js`, `*-warmups.js`, `worked-examples.js` |
| Core courses | `python-foundations.js`, `javascript-foundations.js`, `html-foundations.js`, `css-foundations.js`, `sql-foundations.js` | `basics*`, `first-steps.js`, `walkthrough.js`, `opening-*`, `python-projects.js`, `javascript-projects.js` |
| Visual courses | `visual-courses.js` | `cs0.js`, `discrete.js`, `webnet.js`, `security.js`, `localdev.js`, `os-*`, `langbuild.js`, `interpreter.js` |
| Studio project tracks | `studio.js` | `studio-*`, `series-*`, `port-*`, `workshop-*` |
| Practice relays and projects | `project-relay.js` | `relay-*`, `project-*`, `practice-*` |
| Hardware, data and field labs | `field-course.js` | `field-*`, `devices.*`, `signal.*`, `energy.js` |
| Operations, Git and shell | `ops-course.js`, `git-course.js`, `linux-course.js` | `ops-*`, `git-*`, `shell*` |
| AI courses | `ai27.js` | `ai-*` |
| Code runners (workers) | `worker.js` | `sqlworker.js`, `language-worker.js`, `trace-worker.js`, `git-worker.js`, `ops-worker.js`, `threeworker.js`, `sandbox.js`, `runner.js` |
| Rewards | `rewards.js` | `rewards-ui.js`, `mastery.js` |
| Island (Sunrise Bay) | `bay.js` | `bay-*`, `island*`, `world.js`, `voyage.js` |
| Arcade and mini-games | `levels.js` | `sea*`, `rally.js`, `cargo*`, `ferry*`, `level-studio.*` |
| Capstones and clients | `cap-ui.js`, `client.js` | `cap-*`, `client*`, `clients*`, `contracts.js` |
| Build and packaging | `build.cjs` | `zip.py`, `windows11.py`, `build-assets.cjs`, `ferrybuild.cjs`, `ports/pack.py` |
| Audits | `course-quality-audit.cjs` | `pedagogy-audit.cjs`, `sequence-audit.cjs`, `course-progress.cjs`, `curriculum-audit.cjs`, `eleven-audit.cjs`, `check-unused.cjs` |

## Next steps for the layout

Moving source modules into folders needs these changes together, so do it as one dedicated change with a full test run:

1. Update the import paths with a script, because esbuild bundles from `app.js`.
2. Update every `bundle("…")` and `read("…")` call in `build.cjs`.
3. Check `ports/pack.py`, `windows11.py` and the Unreal templates for hard-coded names.
4. Rebuild, then run `npm test` and the browser checks in `checks/`.
