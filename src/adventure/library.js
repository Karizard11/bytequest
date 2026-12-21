import { filters, overview, startHere, courseFamily, courseTier, searchCourses } from "../../course-search";
import { catalogue as library } from "../curriculum/catalogue";

const batchSize = 36;
export function courseBrowser({ school, prefs, counts, recent, icon, esc, show, outline }) {
  const query = school.querySelector("#searchLessons");
  const cards = school.querySelector("#library");
  const summary = school.querySelector("#matches11");
  const tabs = school.querySelector(".filters");
  tabs.innerHTML = filters.map((name, n) => `<button data-filter="${n}">${name}</button>`).join("");
  const inProgress = (course) => recent(course) && counts.get(course) < course.mainCount;
  function collection(c) {
    const group=courseFamily(c);
    if(!group)return card(c);
    const {name,desc,courses}=group;
    const finished=courses.filter(item=>counts.get(item)===item.mainCount).length;
    return `<details class="courseFamily" style="--accent:${c.color}">
      <summary><span class="courseTitle"><i>${icon(c.icon)}</i>${esc(name)}${icon('chevron-down')}</span>
      <span class="desc">${esc(desc)}</span>
      <span class="courseFoot">${courses.length===1?"Open course":c.id==="oop"?"Choose a language":"Choose a course"} <b>${finished} / ${courses.length} complete</b></span></summary>
      <div>${courses.map(item=>card(item,true)).join("")}</div></details>`;
  }
  function featured() {
    const cards=startHere.map((id,i)=>{
      const c=library.find(item=>item.id===id), n=counts.get(c);
      return `<button class="course coreStop" data-course="${c.ci}" style="--accent:${c.color}">
        <span class="courseTier">Flagship · ${i+1}</span>
        <span class="courseTitle">${esc(c.id==="cs0"?"Visual CS Foundations · "+c.name:c.name)}${icon("arrow-right")}</span>
        <span class="desc">${esc(c.first?.title??c.units[0].title)}</span>
        <span class="courseFoot">${n} / ${c.mainCount} lessons <b>${n===c.mainCount?"Complete":n?"Continue":"Start"}</b></span>
        <span class="meter"><i style="width:${100*n/c.mainCount}%"></i></span></button>`;
    });
    return `<section class="courseGroup starterShelf"><h3>Flagship tracks · Zero to Hero</h3>
      <p>New to code? Start with Python or explore Visual CS Foundations. Each track builds toward real projects.</p>
      <div class="shelf">${cards.join("")}</div></section>`;
  }
  function card(course, compact=false) {
    const done = counts.get(course),
      total = course.mainCount;
    const complete = done === total;
    return `<button class="course" data-course="${course.ci}" style="--accent:${course.color}">
      <span class="courseTier">${esc(courseTier(course))}</span>
      <span class="courseTitle"><i>${icon(course.icon)}</i>${esc(course.name)}${icon(complete ? "trophy" : "chevron-right")}</span>
      ${compact?"":`<span class="desc">${esc(course.desc)}</span>`}
      <span class="courseFoot">${done ? done + " / " : ""}${total} lessons <b>${complete ? "Complete" : esc(course.project)}</b></span>
      <div class="meter"><i style="width:${(100 * done) / total}%"></i></div></button>`;
  }
  function lesson({ course, r }) {
    return `<button class="subtle" data-jump="${course.ci}-${r.p}">${icon(course.icon, course.color)}<span>${esc(course.name)} · ${r.optional?"Practice "+(r.p-course.mainCount+1):String(r.p + 1).padStart(2, "0")}</span>${esc(r.title)}</button>`;
  }
  function render() {
    const { filter } = prefs;
    if (prefs.query !== query.value) prefs.shown = 0;
    prefs.query = query.value;
    const q = query.value.trim();
    const { visible, found } = searchCourses(q, filter, inProgress);
    const view =
      filter || q ? [[filter === 4 ? "Continue studying" : "Matching courses", visible]] : overview;
    const shelfHtml = ([label, list]) =>
      `<div class="courseGroup"><h3>${esc(label)}</h3><div class="shelf ${list.length === 6 ? "six" : ""}">${list.map(item=>filter||q?card(item):collection(item)).join("")}</div></div>`;
    const shown = view.filter(([, list]) => list.length);
    // A beginner sees the core shelf and the language shelf first. The other
    // subjects stay one click away so the first visit is not a wall of cards.
    const tucked = !filter && !q ? shown.slice(2) : [];
    const hiddenCount = tucked.reduce((n, [, list]) => n + list.length, 0);
    const groups = (tucked.length ? shown.slice(0, 2) : shown).map(shelfHtml).join("") +
      (tucked.length
        ? `<details class="moreCourses" ${prefs.moreCourses ? "open" : ""}><summary>${icon("chevron-down")}<span>Show ${hiddenCount} more subjects<small>Data, web, computer science, AI, hardware, DevOps and more</small></span></summary>${tucked.map(shelfHtml).join("")}</details>`
        : "");
    summary.hidden = !q && !filter;
    summary.querySelector("span").textContent =
      visible.length +
      (visible.length === 1 ? " course" : " courses") +
      (q ? " · " + found.length + (found.length === 1 ? " matching lesson" : " matching lessons") : "");
    const intro =
      filter === 8 && !q
        ? `<div class="aiWelcome27"><div><strong>AI workshop · ${visible.length} courses</strong><p>Start with everyday tasks or train a small model. The labs run locally. Assistant replies are simulated.</p></div><button data-course="100" class="primary">Start with AI</button><button data-jump="104-4" class="subtle">Try a model lab</button></div>`
        : "";
    const results = found.length
      ? '<div class="courseGroup"><h3>Matching lessons</h3><div class="matches"></div><button class="subtle" id="moreLessons">Show more lessons</button></div>'
      : "";
    cards.innerHTML =
      ((!filter&&!q)?featured():"") + intro + groups + results ||
      '<div class="noLessons">' +
        (filter === 4 && !q
          ? "Open a lesson to start your first course."
          : "No matches in this section. Try a different keyword or choose All courses.") +
        "</div>";
    cards.querySelector(".moreCourses")?.addEventListener("toggle", (event) => { prefs.moreCourses = event.target.open; });
    if (!found.length) return;
    const host = cards.querySelector(".matches"),
      more = cards.querySelector("#moreLessons");
    const append = (limit = batchSize) => {
      const start = host.childElementCount;
      host.insertAdjacentHTML(
        "beforeend",
        found
          .slice(start, start + limit)
          .map(lesson)
          .join(""),
      );
      prefs.shown = host.childElementCount;
      more.hidden = prefs.shown >= found.length;
      if (start) host.children[start].focus({ preventScroll: true });
    };
    more.onclick = () => append();
    append(prefs.shown || batchSize);
  }
  cards.onclick = (event) => {
    const button = event.target.closest("button");
    if (button?.dataset.jump) show(...button.dataset.jump.split("-").map(Number));
    else if (button?.dataset.course) outline(library[button.dataset.course]);
  };
  function select(filter) {
    if (filter !== prefs.filter) prefs.shown = 0;
    prefs.filter = filter;
    for (const tab of tabs.children)
      tab.setAttribute("aria-pressed", String(+tab.dataset.filter === filter));
    render();
  }
  tabs.onclick = (event) => {
    const tab = event.target.closest("button");
    if (tab) select(+tab.dataset.filter);
  };
  school.querySelector("#clearCourse11").onclick = () => {
    query.value = "";
    select(0);
    query.focus();
  };
  query.value = prefs.query;
  query.oninput = render;
  select(prefs.filter);
}
