// Versionless profiles predate the first schema stamp.
export const profileKey = "bytequest.save.v1";
export const profileVersion = 1;
const record = value => value && typeof value === "object" && !Array.isArray(value);

export function checkProfile(data, levelCount) {
  const academy = data?.academy;
  const level = n => Number.isInteger(n) && n >= 0 && n < levelCount;
  if (!record(data) || (data.version !== undefined && data.version !== profileVersion) ||
      !level(data.idx) || !Array.isArray(data.done) || !data.done.every(level) ||
      !record(data.drafts) || !["Python", "JavaScript"].includes(data.language) ||
      (academy !== undefined && !(record(academy) && record(academy.marks) &&
        record(academy.drafts) && record(academy.recent)))) {
    throw Error("Unsupported or damaged ByteQuest save");
  }
  return {...data, version: profileVersion};
}

export function loadProfile(key, levelCount, source) {
  let raw;
  try {
    raw = source ? source.initial : localStorage.getItem(key);
    if (raw === null) return {};
    return {progress: checkProfile(JSON.parse(raw), levelCount)};
  } catch {
    if (raw === undefined) return {blocked: true, message: "Cannot read storage. Saving is paused to protect existing progress."};
    const backup = "bytequest.save.corrupt." + Date.now();
    try {
      localStorage.setItem(backup, raw);
    } catch {
      return {blocked: true, raw, message: "Cannot back up the unreadable save. Saving is paused. Download the original before freeing space and reloading."};
    }
    return {raw, message: "This save is damaged or needs a different version. A new game started. Download the original to inspect it or import a backup in Settings. Original stored as " + backup};
  }
}

// Only remove drafts for finished lessons. Keep in-progress work, projects and
// the lesson currently open, even if the learner is replaying it.
export function completedDrafts(save, activeLesson) {
  const {academy, voyage} = save;
  const completed = [];
  for (const slot of Object.keys(academy?.drafts || {})) {
    const lesson = slot.slice(0, -2);
    if (lesson !== activeLesson && academy.marks[lesson] === 7) completed.push([academy.drafts, slot]);
  }
  for (const slot of Object.keys(voyage?.drafts || {})) {
    const match = /^(learn26_(\d+)_(\d+))(?:_.*(?:app|rover|s)|:[\w-]*:)\d+$/.exec(slot);
    if (!match || !voyage.wins[match[1]]) continue;
    const active = academy?.page === "study26" && voyage.notes.active26 === +match[2]+1 &&
      voyage.notes["recent26_"+match[2]] === +match[3]+1;
    if (!active) completed.push([voyage.drafts, slot]);
  }
  return completed;
}
