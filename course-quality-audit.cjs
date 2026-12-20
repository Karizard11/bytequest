// Measures how much each course asks learners to do, not just recognise.
// Report only by default. `--strict=py,js` fails when a listed course misses a target.
// `--course=py` prints one course. `--json` prints raw numbers.
// Targets are described in docs/COURSE_REVIEW.md, section "Quality gates".
const {buildSync} = require("esbuild");
const bundle = buildSync({
  stdin: {contents: "export * from './src/curriculum/catalogue';export * from './choice-feedback';export * from './teaching'", resolveDir: process.cwd()},
  platform: "node", bundle: true, write: false,
}).outputFiles[0].text;
const target = {exports: {}};
new Function("module", "exports", "require", bundle)(target, target.exports, require);
const {catalogue:library, plan, choiceHint, givesAnswer} = target.exports;

const args = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, "").split("=")));
const strict = new Set((args.strict || "").split(",").filter(Boolean));
const only = args.course;
if("pedagogy" in args||"strict-pedagogy" in args){
  require("./pedagogy-audit.cjs").report({...target.exports,library},args)
  return
}

const MATCHING = /^(What does this example show|Which example (fits this requirement|illustrates)|Choose a change for|Choose the matching term|Which idea fits this description)/;
const gates = {
  choiceOnly: [m => pct(m.choiceOnly, m.generated), v => v <= 10, "≤10% of lessons are multiple choice only"],
  matching: [m => pct(m.matching, m.questions), v => v <= 20, "≤20% of questions are term-matching cards"],
  reveals: [m => pct(m.reveals, m.questions), v => v <= 5, "≤5% of wrong-answer messages contain the answer"],
  twoOption: [m => pct(m.twoOption, m.questions), v => v <= 10, "≤10% of questions have two options"],
  maxRepeat: [m => m.maxRepeat, v => v <= 3, "no question appears in more than 3 lessons"],
  goalIsTitle: [m => m.goalIsTitle, v => v === 0, "every lesson objective differs from its title"],
  blankStart: [m => pct(m.blank, m.code), v => v >= 10, "≥10% of coding tasks start from an empty editor"],
  textDefects: [m => m.textDefects, v => v === 0, "no doubled full stops or 'module workshop' filler"],
  labelGoal: [m => m.labelGoal, v => v === 0, "every objective is a sentence, not a 'Stage · focus' label"],
  goalRepeat: [m => m.goalRepeat, v => v <= 3, "no objective is shared by more than 3 lessons"],
  leadLabel: [m => m.leadLabel, v => v === 0, "lesson text never opens with a 'Stage · focus' label"],
  genericText: [m => m.genericText, v => v === 0, "no 'Apply the worked example to …' or 'You can complete the following task' filler"],
};
const GENERIC_GOAL = /^You can complete the following task in/;
const GENERIC_TEACH = /^(Apply the worked example to|Recall an earlier skill and apply it to|Defend a decision and check an edge case in|Combine the chapter skills to build|Predict the change in) /;
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;

function measure(c) {
  const m = {id: c.id, name: c.name, main: c.mainCount, anchors: 0, generated: 0, choiceOnly: 0,
    questions: 0, matching: 0, reveals: 0, legacyRevealFlags: 0, twoOption: 0, code: 0, blank: 0, labs: 0,
    goalIsTitle: 0, textDefects: 0, legacyTextFlags: 0, maxRepeat: 0,
    labelGoal: 0, goalRepeat: 0, leadLabel: 0, genericText: 0};
  const repeats = new Map(), goals = new Map();
  for (const r of c.lessons.slice(0, c.mainCount)) {
    if (r.skill?.goal === r.title) m.goalIsTitle++;
    const goal = String(r.skill?.goal || ""), teaches = String(r.skill?.teaches || "");
    if (goal.includes(" · ")) m.labelGoal++;
    if (teaches.split(/(?<=[.!?])\s/)[0].includes(" · ")) m.leadLabel++;
    if (GENERIC_GOAL.test(goal) || GENERIC_TEACH.test(teaches)) m.genericText++;
    if (goal) goals.set(goal, (goals.get(goal) || 0) + 1);
    const p = plan(c.ci, r.p);
    if (p.anchorIndex != null) { m.anchors++; continue; }
    m.generated++;
    if (/module workshop to practi/.test(p.lead || "")) { m.textDefects++; m.legacyTextFlags++; }
    let onlyChoices = p.tasks.length > 0;
    for (const t of p.tasks) {
      if (!t.choices) {
        onlyChoices = false;
        if (t.l) { m.code++; if (!String(t.start || "").trim()) m.blank++; }
        else m.labs++;
        continue;
      }
      m.questions++;
      const prompt = String(t.prompt), why = String(t.why || ""), answer = String(t.answer);
      if (MATCHING.test(prompt)) m.matching++;
      if (t.choices.length <= 2) m.twoOption++;
      const tailored = t.feedback && Object.keys(t.feedback).length;
      // Retain the review's original proxy separately for comparison. The UI
      // now shows a distinct hint per incorrect choice, never the success text.
      if (!tailored && answer.length > 3 && why.includes(answer)) m.legacyRevealFlags++;
      if (t.choices.some(v => v !== answer && givesAnswer(choiceHint(t,v),answer))) m.reveals++;
      // Two dots in 0..5 and ../logs are part of the example. Look for
      // duplicated sentence endings, including those shown after a miss.
      if (/[^.]\.\.(?!\.)/.test(why + prompt)) m.legacyTextFlags++;
      const hints=t.choices.filter(v=>v!==answer).map(v=>choiceHint(t,v));
      if ([why,prompt,...hints].some(s=>/[^\s.]\.\.(?=\s|$)/.test(s))) m.textDefects++;
      // Templates vary the first line, so compare the requirement on the last
      // line. Short tails such as "}" end code samples and need the whole prompt.
      const tail = prompt.split("\n").filter(Boolean).at(-1).trim();
      const key = (tail.length >= 25 ? tail : prompt) + "→" + answer;
      repeats.set(key, (repeats.get(key) || new Set()).add(r.p));
    }
    if (onlyChoices) m.choiceOnly++;
  }
  m.maxRepeat = Math.max(0, ...[...repeats.values()].map(s => s.size));
  m.goalRepeat = Math.max(0, ...goals.values());
  m.results = Object.fromEntries(Object.entries(gates).map(([k, [get, ok]]) => [k, {value: get(m), pass: ok(get(m))}]));
  return m;
}

const rows = library.filter(c => !only || c.id === only).map(measure);
// --strict=all enforces every target on every course in the report.
if (strict.has("all")) { strict.delete("all"); rows.forEach(row => strict.add(row.id)); }
const missing = [...strict].filter(id => !rows.some(row => row.id === id));
if (!rows.length || missing.length || ("strict" in args && !strict.size)) {
  console.error("Select an existing course ID for the audit. Check --course and --strict.");
  process.exit(2);
}
if ("json" in args) {
  console.log(JSON.stringify(rows, null, 1));
} else {
  const cols = Object.keys(gates);
  console.log(["course".padEnd(12), "main", "anch", ...cols.map(c => c.slice(0, 10).padStart(10))].join(" "));
  for (const m of rows) {
    console.log([m.id.padEnd(12), String(m.main).padStart(4), String(m.anchors).padStart(4),
      ...cols.map(k => ((m.results[k].pass ? " " : "✗") + m.results[k].value).padStart(10))].join(" "));
  }
  console.log("\nTargets: " + Object.entries(gates).map(([k, [, , d]]) => k + " " + d).join(" · "));
  const passing = rows.filter(m => Object.values(m.results).every(r => r.pass)).length;
  console.log(passing + " of " + rows.length + " courses meet every target.");
}
const failed = rows.filter(m => strict.has(m.id) && Object.values(m.results).some(r => !r.pass));
if (failed.length) {
  for (const m of failed) console.error("✗ " + m.id + " misses: " + Object.entries(m.results).filter(([, r]) => !r.pass).map(([k]) => k).join(", "));
  process.exit(1);
}
