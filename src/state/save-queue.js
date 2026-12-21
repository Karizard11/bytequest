// Only draft edits are delayed. Navigation, wins and settings commit immediately.
// Keep a bounded wait even for continuous typing. Never cache a snapshot here.
export function saveQueue(write, pending, clock = globalThis) {
  let lastWrite, timer = null,
    deadline = null;
  function discard() {
    if (timer !== null) clock.clearTimeout(timer);
    if (deadline !== null) clock.clearTimeout(deadline);
    timer = deadline = null;
  }
  function persist() {
    discard();
    lastWrite=write();
  }
  function draft() {
    if (timer !== null) clock.clearTimeout(timer);
    else {
      pending();
      deadline = clock.setTimeout(persist, 800);
    }
    timer = clock.setTimeout(persist, 160);
  }
  function flush() {
    if (timer !== null) persist();
    return lastWrite;
  }
  return {
    persist,
    draft,
    discard,
    flush,
    get waiting() {
      return timer !== null;
    },
  };
}
