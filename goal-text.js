// Turn a workshop stage and its focus into a learning goal a beginner can read.
// The generators used to join them as "Stage · focus", which read like a
// breadcrumb and leaked into lesson text. Every goal is now one sentence.

const VERBS = "accept add adjust align allow animate apply ask avoid build calculate call cap centre center change check choose clamp clean clear close collect combine commit compare compute configure confirm connect convert copy count create declare define deploy describe detect display draw emit enable encode escape estimate evaluate explain expose extract fetch filter find fit fix flag format generate give group guard handle hide highlight hold identify ignore implement include insert join keep label let limit list load lock log make map mark match measure merge move name normalise normalize offer open order parse pass pin place plan plot predict prevent print probe promote protect provide push query raise rank read record reduce reject release remove rename render repair repeat replace replay report request require reset resolve respond restore retry return reuse rotate round route run save scale schedule score search select send set share show sign simulate skip slice sort split stack start stay stop store stream style submit subtract sum summarise summarize swap tag test throw toggle trace track train trim tune turn undo unpack update use validate verify wait warn watch wire wrap write".split(" ")
const verbSet = new Set(VERBS)
const ARTICLELESS = /^(GET|POST|PUT|PATCH|DELETE|Get|Post|Put|Patch|Delete) \/|^(whether|how|which|what|when|where|why|if|the|a|an|each|every|all|both|one|two|three|four|its|their|your|no|any|some|only|zero|[0-9])\b/i

const clean = text => String(text || "")
  .replace(/~([^~\n]+)~/g, "$1")
  .replace(/\s+/g, " ")
  .replace(/\s+[•+]\s+/g, ", ")
  .replace(/^(Combine|Explore|Adapt|Compare|Debug|Practice|Write|Build|Repair|Test) · /, "")
  .trim()
  .replace(/[.:;]+$/, "")
  .replace(/^(.+?) · ([^·]+)$/, (_, head, tail) => `${head.replace(/ · /g, ": ")} (${tail})`)

const lowerFirst = s => /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s
const isAction = s => verbSet.has(s.split(/[\s,]/)[0].toLowerCase())
const nounPhrase = s => {
  const n = lowerFirst(s)
  return ARTICLELESS.test(n) || /[()=<>{}\[\]"“`]/.test(n.split(" ")[0]) ? n : "the " + n
}

// [sentence for an action, sentence for a noun phrase]
const forms = {
  repair: [a => `Find and fix the mistake in a draft that should ${a}`, n => `Find and fix the mistake in a draft that works out ${n}`],
  identify: [a => `Change one starting value and trace its effect, then ${a}`, n => `Change one starting value and trace how it affects ${n}`],
  adapt: [a => `Adapt the worked example to ${a}`, n => `Adapt the worked example to work out ${n}`],
  write: [a => `Without a starter, write code to ${a}`, n => `Without a starter, write code that works out ${n}`],
  rebuild: [a => `Starting from an empty editor, ${a}`, n => `Starting from an empty editor, work out ${n}`],
  project: [a => `Complete this project step: ${a}`, n => `Complete the project step that produces ${n}`],
  newCase: [a => `Apply the rule to a new case: ${a}`, n => `Apply the rule to a new case and work out ${n}`],
  connect: [a => `Reuse a skill from an earlier chapter to ${a}`, n => `Reuse a skill from an earlier chapter to work out ${n}`],
  compare: [a => `${a[0].toUpperCase() + a.slice(1)}, then compare your result with the example’s`, n => `Compare two calculations of ${n} and find where they differ`],
  boundary: [a => `${a[0].toUpperCase() + a.slice(1)}, testing values on both sides of the limit`, n => `Test values on both sides of the limit for ${n}`],
  combine: [a => `Meet two requirements at once: ${a}`, n => `Combine two rules to work out ${n}`],
  check: [a => `Check the draft against an expected result, then ${a}`, n => `Check ${n} against an expected result`],
  follow: [a => `Follow the worked example step by step, then ${a}`, n => `Follow the worked example to see how it works out ${n}`],
  rule: [a => `Apply the chapter rule to ${a}`, n => `Apply the chapter rule to work out ${n}`],
  independent: [a => `Write it yourself: ${a}`, n => `Write your own code that produces ${n}`],
  select: [a => `Select only the requested fields, then ${a}`, n => `Select only the fields requested for ${n}`],
  respond: [a => `Use the evidence to ${a}`, n => `Choose a response for ${n} using the evidence`],
  order: [a => `Order and test the steps to ${a}`, n => `Order and test the steps for ${n}`],
  acceptance: [a => `Fix the acceptance check so it can ${a}`, n => `Fix the acceptance check for ${n}`],
  practise: [a => `Practise the chapter skill: ${a}`, n => `Practise the chapter skill by working out ${n}`]
}
const stageForm = {
  "Repair the draft": "repair", "Repair a draft": "repair", "Find and correct the mistake": "repair",
  "Find the fault in a draft": "repair", "Debug the function": "repair", "Repair the acceptance check": "acceptance",
  "Identify the input": "identify", "Adapt the example": "adapt", "Write independently": "write",
  "Write the function": "write", "Write an independent solution": "independent", "Rebuild independently": "rebuild",
  "Finish the project": "project", "Build the project": "project", "Build and test": "project",
  "Deliver and check the result": "project", "Try a new case": "newCase", "Handle a new case": "newCase",
  "Connect earlier work": "connect", "Compare results": "compare", "Check a boundary": "boundary",
  "Combine two requirements": "combine", "Combine two rules": "combine", "Test the draft": "check",
  "Check the result": "check", "Check the outcome": "check", "Check a change": "check",
  "Test a change in the simulator": "check", "Follow the example": "follow", "Apply the rule": "rule",
  "Select the requested fields": "select", "Choose a response using the evidence": "respond",
  "Order and test the steps": "order", "Practise": "practise"
}

// stage: the workshop step, focus: what this lesson produces, fallback: chapter title.
export function goalSentence(stage, focus, fallback) {
  const form = forms[stageForm[stage]]
  const context = clean(fallback)
  const build = (text, where) => {
    const f = clean(text)
    if (!f) return ""
    // Short foci repeat across chapters, so name the chapter they belong to.
    const tag = where && f.split(" ").length <= 9 && !f.endsWith(")") && !f.toLowerCase().includes(where.toLowerCase()) ? ` in “${where}”` : ""
    if (!form) return `${stage} in ${nounPhrase(f)}${tag}.`
    return (isAction(f) ? form[0](lowerFirst(f)) : form[1](nounPhrase(f))) + tag + "."
  }
  const goal = build(focus, context)
  return goal && goal.length <= 195 ? goal : build(fallback) || stage + "."
}
