const esbuild = require("esbuild");
const code = esbuild.buildSync({
  stdin: {
    contents: "export * from './src/curriculum/catalogue'; export {prepareGuide} from './teaching'; export {audit} from './voyage'; export * from './course-search'",
    resolveDir: process.cwd(),
  },
  bundle: true,
  platform: "node",
  write: false,
}).outputFiles[0].text;
const obj = { exports: {} };
new Function("module", "exports", "require", code)(obj, obj.exports, require);
const { prepareGuide, catalogue:library, plan, cleared, audit, originalPos, earned } = obj.exports;
const assert = require("node:assert/strict");
const { shelves, learnPaths:academyPaths, searchCourses, filters } = obj.exports;
const ids = (list) => list.map((c) => c.id).sort();
assert.deepEqual(shelves.slice(0,2).map(([title])=>title), ["Programming languages", "Data & markup"]);
assert.deepEqual(ids(shelves.flatMap(([, list]) => list)), ids(academyPaths));
assert.equal(new Set(library.map((c) => c.id)).size, library.length);
assert.equal(
  library.flatMap((c) => c.lessons).length,
  new Set(library.flatMap((c) => c.lessons.map((r) => r.key))).size,
);
const {startHere,overview,courseFamily,courseTier,families}=obj.exports;
const sections=overview.flatMap(([,list])=>list.flatMap(c=>courseFamily(c)?.courses||[c]));
const first=startHere.map(id=>library.find(c=>c.id===id));
assert.equal(first.length,9);
assert.ok(first.every(c=>courseTier(c)==="Core"));
assert.deepEqual(families.map(f=>f.courses.length),[6,3,1,3,3]);
assert.deepEqual(ids([...sections,...first]),ids([...academyPaths,library.find(c=>c.id==="studio1")]));
for(const c of library.filter(c=>c.kit)){
 assert.ok(academyPaths.some(parent=>parent.id===c.parentPath),c.id);
 assert.ok(courseTier(c));
}
const sizes = [72, 14, 23, 10, 1, 11, 7, 6, 10];
filters.forEach((label, i) =>
  assert.equal(searchCourses("", i, (c) => c.id === "py").visible.length, sizes[i], label),
);
for (const [term, id] of [
  ["Debugging for beginners","studio1"],
  ["Django","studio15"],
  ["c sharp", "cs"],
  ["rs 485", "rs485"],
  ["i²c", "i2c"],
  ["c++", "cpp"],
  ["n+", "netplus"],
]) {
  assert(
    searchCourses(term, 0).visible.some((course) => course.id === id),
    term,
  );
}
const counts = {},
  err = [];
let checks = 0,
  taught = 0,
  runs = 0,
  done = 0;
const verify = (ok, c, p, msg) => {
  if (!ok) err.push([c.id, p, msg]);
};
for (const c of obj.exports.library) {
  const s = { marks: {} },
    v = { wins: {} };
  verify(c.coreCount === 100 && c.lessons.length >= c.coreCount, c, -1, "length");
  for (const r of c.lessons) {
    const p = r.p,
      model = plan(c.ci, p);
    done++;
    counts[r.kind] = (counts[r.kind] || 0) + 1;
    if (model.anchorIndex != null) {
      verify(originalPos(c.ci, r.old) === p, c, p, "route");
      s.marks[r.key] = 7;
      continue;
    }
    verify(model.tasks.length > 0, c, p, "empty");
    for (const t of model.tasks) {
      checks++;
      verify(typeof t.answer === "string" && t.answer.trim().length, c, p, "answer");
      if (t.choices) {
        verify(t.choices.length > 1 && t.choices.includes(t.answer), c, p, "choices");
        const guide = prepareGuide(c,r,model,model.tasks.indexOf(t));
        verify(guide?.title && guide.idea?.trim() && guide.sample?.trim(),c,p,"pre-question example");
        if ((c.id==="py" || c.id==="rust") && r.info && t===model.tasks[0])
          verify(guide.trace?.length>35,c,p,"worked reasoning");
        taught++;
      }
      else if (t.l) {
        runs++;
        verify(t.spec && t.answer !== t.start, c, p, "runner");
      } else if (t.lab)
        verify(
          t.evaluate(t.answer).ok && !t.evaluate(t.start).ok && !t.evaluate("").ok,
          c,
          p,
          "lab " + t.caption,
        );
      else
        verify(
          t.repair && !audit(t.answer,t.repair) &&
            audit(t.start,t.repair) && audit("invalid "+t.answer,t.repair) && audit("",t.repair),
          c, p, "repair",
        );
    }
    v.wins[r.creditKey||r.key] = true;
  }
  verify(earned(s, v, c) === c.mainCount, c, -1, "progress");
}
console.log({ done, checks, taught, runs, counts, errors: err.length }, err.slice(0, 8));
if (err.length || done !== obj.exports.library.reduce((n,c)=>n+c.lessons.length,0)) process.exit(1);
