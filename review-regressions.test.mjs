// Regression checks for verified beginner-facing bugs from the ByteQuest 13.0 review.
// Run with: npm run test:regressions
// These checks are expected to FAIL before Phase 1 fixes are applied and PASS once fixed.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (file) => fs.readFileSync(new URL(`./${file}`, import.meta.url), "utf8");

test("Bug 1: academy.js does not misclassify Skulpt 'bad input' syntax errors as indentation errors", () => {
  const src = read("academy.js");
  assert.doesNotMatch(
    src,
    /Indentation\|indent\|bad input/i,
    "Remove 'bad input' from the indentation regex in academy.js so syntax errors like unquoted print(Welcome Byte) do not show an indentation/colon hint.",
  );
});

test("Bug 2: academy.js prediction feedback does not wrap program output in curly quotes", () => {
  const src = read("academy.js");
  assert.doesNotMatch(
    src,
    /The program gives “/,
    "Do not wrap the expected output in quotation marks in academy.js (contradicts Python Lesson 1).",
  );
});

test("Bug 3: Python Lesson 1 does not display 'Hello' as 'What appears' while asking to predict print('Hello')", () => {
  const firstSteps = read("first-steps.js");
  const basics = read("basics.js");
  // Lesson 1 asks the learner to predict print("Hello"). If firstDemo defaults to "Hello",
  // the answer is visible right beside the prediction quiz.
  const lesson1UsesHello = /print\("@Hello@/.test(basics);
  const firstDemoStartsWithHello = /const names=\['Hello'/.test(firstSteps) && /pick\(0\)/.test(firstSteps);
  assert.ok(
    !(lesson1UsesHello && firstDemoStartsWithHello),
    "Python Lesson 1's firstDemo shows print('Hello') -> Hello immediately beside the print('Hello') prediction quiz. Use a different demo word or hide the prediction until the learner clicks through.",
  );
});

test("Bug 4: Python Lesson 2 worked example matches its courses26.json explanation", () => {
  const courses = JSON.parse(read("courses26.json"));
  const py = courses.find((c) => c.id === "py" || c.id === "python" || c.name === "Python");
  assert.ok(py, "Python course should exist in courses26.json");
  const lesson2 = py.units?.[0]?.items?.[1];
  const opening = read("opening-workshops.js");
  const pyOpening = opening.match(/\bpy:\s*\[([^\]]+)\]/)?.[1] || "";
  const courseMentionsHi = JSON.stringify(lesson2).includes('print(\\"Hi\\")') || JSON.stringify(lesson2).includes('"Hi"');
  const openingUsesWind = pyOpening.includes('print("Wind")');
  assert.ok(
    !(courseMentionsHi && openingUsesWind),
    "Lesson 2 mismatch: courses26.json describes print(\"Hi\") while opening-workshops.js runs print(\"Wind\"). Align both sources (and ensure Lesson 2 renders one consistent worked example).",
  );
});

test("Bug 6: Code font ligatures are disabled globally in CSS so != does not render as ≠", () => {
  const cssFiles = fs.readdirSync(new URL("./", import.meta.url)).filter((f) => f.endsWith(".css"));
  const combined = cssFiles.map(read).join("\n");
  assert.match(
    combined,
    /font-variant-ligatures\s*:\s*none/i,
    "Set font-variant-ligatures: none on monospace code elements (editor, console, snippets, replay) so beginners never see != rendered as ≠.",
  );
});

test("Bug 7: replay13.js does not offer 'Replay execution' after a syntax/runtime error with no trace", () => {
  const src = read("replay13.js");
  assert.match(
    src,
    /!res\.error|res\.error\s*\?/,
    "offerReplay in replay13.js should hide Replay execution when res.error is present (unless there are valid observations/trace frames to inspect).",
  );
});

test("Bug 8: app.js preserves corrupt localStorage saves and warns visibly instead of silently overwriting", () => {
  const src = read("app.js");
  assert.doesNotMatch(
    src,
    /Object\.assign\(save,\s*JSON\.parse\(localStorage\.getItem\(key\)\)\s*\|\|\s*\{\}\);\s*\}\s*catch\s*\{\}/,
    "Do not silently catch JSON.parse errors on localStorage in app.js; back up the raw corrupt payload under a recovery key and notify the user.",
  );
});

test("Accessibility: editor.js documents or handles keyboard escape from indentWithTab", () => {
  const src = read("editor.js");
  const hasIndentWithTab = /indentWithTab/.test(src);
  const hasEscapeHandling = /Escape|tabFocus|indentWithTab\s*,\s*\/\/|disableTab/i.test(src);
  assert.ok(
    !hasIndentWithTab || hasEscapeHandling,
    "editor.js uses indentWithTab without an Escape-to-leave-focus mechanism (WCAG 2.1.2 keyboard trap).",
  );
});
