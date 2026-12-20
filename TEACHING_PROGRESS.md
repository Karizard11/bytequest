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

## Batch B · examples before the first attempt

Added worked examples in 165 lessons across 39 courses. They appear before the question or coding task and remain available after a reload. Coverage includes the Git commands, JavaScript array operations, CSS properties, typed languages, data structures, terminal, database, browser APIs and AI examples raised in section 2B. The audit now recognises questions in language courses even when a coding step is absent.

The 984 compact-object flags covered both simulated environments and real code. File trees now show filenames and indented contents. Variable lists, requests and input fields preserve their values and types. Inline code and exercises about JSON still show their syntax with readable spacing. The compact-object check now reports zero. The sequence scan reports 1,557 candidates across 85 courses. The count includes repeated uses and ordinary words in questions.

Verified the rebuilt game with `npm test`, both widths in Chromium and WebKit, and 23 Chromium prediction sequences with incorrect and correct submissions. The walkthrough checks the new examples and the terminal file display. Automated checks also parse the inputs shown in design exercises and execute the examples against them.
