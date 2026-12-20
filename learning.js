import {trackAnswer} from './rewards'

// Task positions refer to the authored plan before optional linked work is skipped.
// Revision changes isolate rewritten tasks from a previous version's history.
export const taskId = (key, revision, index) => [key, revision || "", index].join(":");
export const stageId = (key, step) => taskId(key, "stage", step);
const day = 86400000;

// Latest relay result per project. This is intentionally separate from the
// scored first attempt, the original draft and the scheduled review history.
export function restoreRelay(raw) {
  const records = {};
  for (const [key, row] of Object.entries(raw || {})) {
    if (!/^[\w-]{1,80}$/.test(key) || key in Object.prototype || !row) continue;
    if (!Number.isSafeInteger(row.at) || row.at < 1 || row.at >= 8640000000000000) continue;
    if (typeof row.helped !== "boolean" || typeof row.predicted !== "boolean") continue;
    if (!Number.isSafeInteger(row.errors) || row.errors < 0) continue;
    records[key] = {at:row.at, helped:row.helped, predicted:row.predicted, errors:row.errors};
    if (Number.isInteger(row.trace) && row.trace >= 1 && row.trace <= 6) records[key].trace = row.trace;
  }
  return records;
}

export function restoreLearning(raw) {
  const records = {};
  for (const [id, row] of Object.entries(raw || {})) {
    if (!/^[\w-]{1,80}:[\w-]{0,40}:\d{1,3}$/.test(id) || !row || typeof row !== "object") continue;
    const clean = {};
    for (const field of ["attempts","misses","hints","solutions","at","due","level","pending","credit","reviews","reviewMisses","reviewHints"]) {
      const n = row[field];
      if (Number.isSafeInteger(n) && n >= 0 && n < 8640000000000000) clean[field] = n;
    }
    if (typeof row.first === "boolean") clean.first = row.first;
    if (![2,5,10].includes(clean.credit)) delete clean.credit;
    if (clean.level > 4) delete clean.level;
    if (clean.pending > 2) delete clean.pending;
    records[id] = clean;
  }
  return records;
}

// Only a completed submission can lock a score. Editing, running custom inputs,
// inspecting examples and cancelled jobs never reach this function.
export function recordTask(v, id, event, now = Date.now()) {
  const row = v.learning[id] ??= {};
  trackAnswer(v.rewards,event,row);
  row.at = now;
  if (event === "hint" || event === "solution") {
    const field = event === "hint" ? "hints" : "solutions";
    row[field] = (row[field] || 0) + 1;
    row.pending = Math.max(row.pending || 0, event === "solution" ? 2 : 1);
    return row;
  }
  if (!["pass","prediction","wrong","error","example"].includes(event)) throw Error("Unknown lesson event");
  // Reading the result without making a prediction earns partial credit.
  const success = event === "pass";
  row.first ??= success;
  row.attempts = (row.attempts || 0) + 1;
  if (event === "example") {
    row.pending = Math.max(row.pending || 0, 1);
  } else if (!success) {
    row.misses = (row.misses || 0) + 1;
    if (row.misses >= 2 || row.credit) {
      row.due = Math.min(now,row.due || now);
      row.level = 0;
    }
    if (event === "wrong" || event === "prediction") row.pending = Math.max(row.pending || 0, 1);
    // In the original Learn stage, running the prediction reveals the result
    // and completes the stage in a single submission, even after a miss.
    if (event !== "prediction") return row;
  }
  // A failed code run is normal debugging. It schedules practice without
  // reducing credit. A missed prediction or a clue halves the task's weight.
  if (!row.credit) {
    row.credit = row.pending === 2 ? 2 : row.pending ? 5 : 10;
    if ((row.misses || row.pending) && !row.due && !row.level) row.due = now;
  }
  delete row.pending;
  return row;
}

// A review is separate from the original submission. In particular, completing
// one before the lesson is solved cannot grant or consume the lesson reward.
export function reviewAttempt(row,event,now=Date.now()) {
  row.at=now;
  if (event==="pass") row.reviews=(row.reviews||0)+1;
  else if (event==="hint" || event==="solution") row.reviewHints=(row.reviewHints||0)+1;
  else row.reviewMisses=(row.reviewMisses||0)+1;
  return row;
}

export function finishReview(row, independent, now = Date.now()) {
  // After three spaced returns, retire the task on the fourth clean recall.
  row.level = independent ? Math.min(4, (row.level || 0) + 1) : 0;
  if (row.level === 4) delete row.due;
  else row.due = now + [1,1,3,7][row.level] * day;
}

export function dueTasks(v, now = Date.now()) {
  return Object.entries(v.learning).filter(([,row])=>row.due && row.due <= now)
    .sort(([,a],[,b])=>a.due-b.due);
}

export function stageXP(v, key, marks) {
  return [5,10,25].reduce((total, base, i)=>{
    if (!(marks & (1 << i))) return total;
    const weight = v?.learning?.[stageId(key,i)]?.credit ?? 10;
    return total + Math.round(base * weight / 10);
  },0);
}

export function awardWorkshop(v, key, ids, base) {
  if (v.wins[key]) return 0;
  const points = ids.reduce((sum,id)=>sum+(v.learning[id]?.credit ?? 10),0);
  const gain = Math.round(base * points / (ids.length * 10));
  v.lessonXP[key] = gain;
  v.wins[key] = true;
  return gain;
}

export function resultLabel(row) {
  if (row.credit === 2) return "Guided · solution opened";
  if (row.credit === 5) return row.hints ? "With a hint" : "After a retry";
  return row.first ? "First try" : "Solved independently";
}
