import { learnPaths as academyPaths, catalogue as library } from "./src/curriculum/catalogue";

// Search by name or common spelling without changing the displayed course title.
export function searchText(text) {
  return text
    .toLowerCase()
    .replace(/²/g, "2")
    .replace(/\brs[ -]?485/g, "rs485")
    .replace(/\bn\+/g, "network+")
    .replace(/\bc\s*(?:\+\+|plus plus)/g, "cplusplus")
    .replace(/\bc\s*(?:#|sharp\b)/g, "csharp")
    .replace(/\bnode[. ]?js\b/g, "nodejs")
    .replace(/\bthree[. ]?js\b/g, "threejs")
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim();
}

export const filters = [
  "All courses",
  "Languages",
  "Core concepts",
  "Web & apps",
  "In progress",
  "Specialist labs",
  "Hardware & networks",
  "DevOps",
  "AI & agents",
];
const byId = new Map(academyPaths.map((course) => [course.id, course]));
// Group order controls presentation only. Filter membership travels with each shelf.
const groups = [
  ["Programming languages", "py js cs cpp java ts rust go lua ruby php", ["Languages"]],
  ["Data & markup", "sql db html css data", []],
  ["Computer science foundations", "cs0 discrete localdev os langbuild", ["Core concepts"]],
  ["Web and security", "webnet security", ["Web & apps"]],
  ["Core concepts", "oop ds algo solid regex fp", ["Core concepts"]],
  ["Software design", "arch qa patterns systems game", ["Core concepts"]],
  ["AI & agents", academyPaths.filter((c) => c.ai).map((c) => c.id), ["AI & agents"]],
  ["Electronics & networks", "pi arduino stm32 i2c rs485 modbus netplus", ["Hardware & networks"]],
  ["Application development", "front react node back", ["Web & apps"]],
  ["DevOps & infrastructure", "linux gitops101 devops containers iac sre", ["DevOps"]],
  ["Python libraries & machine learning", "science ml solar", ["Specialist labs"]],
  ["3D & JavaScript libraries", "three blender jslibs", ["Specialist labs"]],
  [
    "Object-oriented programming across languages",
    "objpy objjava objjs objcs objcpp",
    ["Specialist labs", "Core concepts"],
  ],
];
const crossListed = {
  html: ["Languages", "Web & apps"],
  css: ["Languages", "Web & apps"],
  sql: ["Languages"],
  db: ["Core concepts"],
  data: ["Core concepts"],
  three: ["Web & apps"],
  jslibs: ["Web & apps"],
};
const categories = new Map();
export const shelves = groups.map(([title, ids, tags]) => {
  const courses = (Array.isArray(ids) ? ids : ids.split(" ")).map((id) => {
    categories.set(id, [...tags, ...(crossListed[id] || [])]);
    return byId.get(id);
  });
  return [title, courses];
});
function fits(course, filter, inProgress) {
  if (!filter) return true;
  const name = filters[filter];
  return name === "In progress" ? inProgress(course) : categories.get(course.id)?.includes(name);
}

// The immutable lesson index is shared across visits. Progress is read on each visit.
const index = library.map((course) => ({
  course,
  text: searchText(
    [
      course.name,
      course.id,
      course.desc,
      course.project,
      course.ai ? "AI artificial intelligence generative AI" : "",
    ].join(" "),
  ),
  lessons: null,
}));
export function searchCourses(query, filter, inProgress) {
  const terms = searchText(query).split(" ").filter(Boolean);
  const visible = [],
    found = [];
  for (const entry of index) {
    const { course, text } = entry;
    // Projects are listed under their parent on the home shelf. A direct
    // search or the progress filter can also surface them independently.
    if (course.kit && !terms.length && filter!==4) continue;
    if (!fits(course, filter, inProgress)) continue;
    if (terms.every((t) => text.includes(t))) visible.push(course);
    if (terms.length) {
      entry.lessons ??= course.lessons.map((r) => ({ course, r, title: searchText(r.title) }));
      for (const lesson of entry.lessons) {
        if (terms.every((t) => lesson.title.includes(t))) found.push(lesson);
      }
    }
  }
  return { visible, found };
}

// Search and direct links still address individual courses. Only the initial
// view groups related subjects and moves the core courses up to Start here.
export const startHere=["py","js","html","css","sql","cs","java","cpp","cs0"]
export const families=[
 ["Object-oriented programming","Start with objects and classes or practise in a language you know.","oop objpy objjava objjs objcs objcpp"],
 ["Using AI every day","Write clearer prompts and check suggestions before using them.","workai promptai vibeai"],
 ["Engineering with AI","Review code, test changes and decide what is safe to ship.","engai"],
 ["Building AI apps and agents","Find supporting documents, use tools and build reusable skills.","ragai agentai skillai"],
 ["How AI and language models work","Train a small model, predict the next word and evaluate its answers.","trainai llmai evalai"]
].map(([name,desc,ids])=>({name,desc,courses:ids.split(" ").map(id=>byId.get(id))}))
export function courseFamily(c){
 return families.find(group=>group.courses.includes(c))
}
const tools=["studio1","linux","gitops101"].map(id=>library.find(c=>c.id===id))
export const overview=[["Developer essentials",tools],...shelves].map(([title,courses])=>[title,courses.filter(c=>{
 const family=courseFamily(c)
 return (courses===tools||!tools.includes(c))&&!startHere.includes(c.id)&&(!family||family.courses[0]===c)
})]).filter(([,courses])=>courses.length)
const previews=new Set(["cs","java","cpp","rust","go","objcs","objcpp","objjava","blender"])
export function courseTier(c){
 if(c.visual||startHere.includes(c.id))return "Core"
 if(c.kit){
  const n=Number(c.id.slice(6))
  return n>=28||[15,18,19,23].includes(n)?"Build on your computer":"In-browser project"
 }
 return previews.has(c.id)?"Practice preview · Beta":"Interactive lab"
}
