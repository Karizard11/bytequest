import { readLab } from "../lab-assets";

let worker, url;
// Keep one Python interpreter. Load and transfer each library family once per
// worker lifetime. A cancelled or timed-out worker takes its cache with it.
const loaded = new Set();
function groups(tag) {
  if (["flask","fastapi","pytest","matplotlib"].includes(tag)) return ["core","science","studio"];
  if (tag === "solar" || tag === "ml") return ["core", "science", tag];
  if (tag === "science") return ["core", "science"];
  return ["core"];
}
const queue = [];
let active;
async function next() {
  if (active || !queue.length) return;
  const item = (active = queue.shift());
  let ready = false;
  function done(res, discard = false) {
    if (active !== item) return;
    clearTimeout(item.timer);
    if (discard) {
      worker?.terminate();
      worker = null;
      loaded.clear();
    }
    active = null;
    item.resolve(res);
    next();
  }
  item.end = done;
  const timeout = () =>
    done(
      {
        error: ready
          ? "The lab timed out. Check loops or reduce the amount of data, then try again."
          : "Loading the local Python libraries took too long. Close unused tabs and retry.",
      },
      true,
    );
  try {
    item.timer = setTimeout(timeout, 180000);
    if (!worker) {
      url ??= URL.createObjectURL(new Blob([PACK.pyRuntime], { type: "text/javascript" }));
      worker = new Worker(url);
    }
    const assets = {};
    for (const group of groups(item.data.tag)) {
      if (loaded.has(group)) continue;
      const pack = await readLab(group);
      if (active !== item) return;
      Object.assign(assets, pack);
      loaded.add(group);
    }
    worker.onmessage = (e) => {
      if (e.data.ready) {
        ready = true;
        clearTimeout(item.timer);
        item.timer = setTimeout(timeout, 15000);
      } else done(e.data);
    };
    worker.onerror = (e) => done({ error: e.message || "Could not load scientific Python." }, true);
    worker.postMessage({ ...item.data, assets });
  } catch (e) {
    done({ error: String(e) }, true);
  }
}
export function scienceJob(lesson, code, spec) {
  const item = {
    data: { code, spec, tag: lesson.science, bridge: lesson.science === "blender" ? PACK.blender : null },
  };
  const result = new Promise((r) => (item.resolve = r));
  if (!code.trim() || code.length > 16000)
    item.resolve({ error: "Write between 1 and 16,000 characters." });
  else {
    queue.push(item);
    next();
  }
  return {
    result,
    cancel() {
      if (active === item) item.end({ canceled: true }, true);
      else {
        const i = queue.indexOf(item);
        if (i >= 0) {
          queue.splice(i, 1);
          item.resolve({ canceled: true });
        }
      }
    },
  };
}
