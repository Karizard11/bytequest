// A failed choice and a completed task have different teaching jobs.
// Keep the explanation for success, even if no tailored clue was written.
export function givesAnswer(message, answer) {
  const text=String(message).toLowerCase().replace(/\s+/g," ");
  const key=String(answer).toLowerCase().replace(/\s+/g," ").trim();
  if (!key) return false;
  if (key.length>3) return text.includes(key);
  return text.split(/[^\p{L}\p{N}_]+/u).includes(key) || text.trim()===key;
}

export function choiceHint(task, chosen) {
  const specific=task.feedback?.[chosen];
  const hints=[specific,task.hint];
  if (/result|display|output|print/i.test(task.prompt))
    hints.push("Trace one line at a time. Keep track of the value just before each output.");
  if (/failure|fault|repair|broken/i.test(task.prompt))
    hints.push("Reproduce the symptom with one small input. Which part of the example controls that case?");
  if (/example|requirement|matching|change/i.test(task.prompt))
    hints.push("Compare the effect of your choice with the requested outcome. What would change if you used it?");
  hints.push("Find the condition your choice misses. Check it against the worked example.",
    "Revisit the example and follow each step before choosing again.");
  return hints.find(h=>typeof h==="string" && h.trim() && !givesAnswer(h,task.answer)) || "Try again.";
}
