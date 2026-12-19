import { academyPaths } from "./paths26";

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
  ["AI & agents", academyPaths.filter((c) => c.ai).map((c) => c.id), ["AI & agents"]],
  ["Programming languages", "py js cs cpp java ts rust go lua ruby php", ["Languages"]],
  ["Electronics & networks", "pi arduino stm32 i2c rs485 modbus netplus", ["Hardware & networks"]],
  ["Core concepts", "oop ds algo solid regex fp", ["Core concepts"]],
  ["Software design", "arch qa patterns systems game", ["Core concepts"]],
  ["Data & markup", "sql db html css data", []],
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
const index = academyPaths.map((course) => ({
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
