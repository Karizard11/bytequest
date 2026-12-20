# Teaching improvements · 20 December 2026

The implementation follows [Neon's review](TEACHER_REVIEW_AND_CODEX_PLAN.md). The existing eight structural checks still pass for 110 courses. They cannot establish that a beginner has been taught everything a lesson asks them to use.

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
