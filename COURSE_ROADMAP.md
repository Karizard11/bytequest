# ByteQuest learning improvements

Claude’s [course review](COURSE_REVIEW.md) is the baseline at 57eadfb. Keep it as a snapshot. This plan sequences the work by learner impact and dependencies. A phase ends with working software and evidence. Each course gets its own checkpoint.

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
