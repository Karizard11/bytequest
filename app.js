import "./src/play/picker";
import {landing} from "./src/adventure/pier";
import {visibleFrames} from "./src/feedback/frames";
import {schoolXP} from "./src/state/progress";
import {synth} from './src/feedback/audio'
import {installSources} from './lab-assets'
import {configureHaptics,haptic} from './src/feedback/haptics'
import {saveQueue} from './src/state/save-queue'
import {addTransfer,saveNotice} from './src/state/transfer'
import {installKeyboard} from "./src/play/keyboard";
import {logEvent,startPlaytestLog,addPlaytestPanel} from './playtest-log'
if (document.body) startPlaytestLog(); else addEventListener('DOMContentLoaded', startPlaytestLog, {once: true});
import {checkProfile,loadProfile,profileVersion,profileKey} from './src/state/profile'
import {createAcademy} from "./src/lessons/academy";
installSources(PACK);
import {explorers,colours} from "./src/state/profiles";
import {profilePanel} from "./src/adventure/explorers";
let academy;
import { validate } from "./validation";
import { review } from "./review";
import mastery from "./mastery";
import { coach, advice } from "./tutor";
levels.push(...mastery);
worlds.push("Workshop · Object-oriented design");
const native = !!window.QUEST_NATIVE;
function send(cmd, data = {}) {
  if (native && window.ue?.quest)
    window.ue.quest
      .push(JSON.stringify({ cmd, ...data }))
      .catch((e) => console.error("Bridge " + e));
}
import { initArt, animating, setScene, move, collect, burst, frame } from "./art";
import { editor } from "./editor";
import { levels, worlds, reward, choose, examples } from "./levels";
const $ = (id) => document.getElementById(id);
import {icon,chrome} from './src/adventure/chrome'
if(native)chrome()
const fmt = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replace(/~([^~]+)~/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replaceAll("\n", "<br>");
const files = {
  Python: ["main.py", "python", "#6cafff"],
  JavaScript: ["main.js", "javascript", "#ffe76f"],
  HTML: ["index.html", "html5", "#ff7a4e"],
  CSS: ["style.css", "css", "#ba91ff"],
  React: ["Counter.jsx", "react", "#72dcff"],
  "Node.js": ["gate.js", "nodedotjs", "#9fe771"],
  "C#": ["Reward.cs", "braces", "#cb99ff"],
  "C++": ["pack.cpp", "cplusplus", "#7dbdff"],
  Java: ["Gate.java", "braces", "#fcb07a"],
};
const langIcon = (l) =>
  l === "Python"
    ? icon("python").replace(
        "<path",
        '<defs><linearGradient id="py" x1="0" y1="0" x2="1" y2="1"><stop offset="49%" stop-color="#61acff"/><stop offset="51%" stop-color="#ffdb58"/></linearGradient></defs><path fill="url(#py)"',
      )
    : icon(files[l][1], files[l][2]);
let save = {
  version: profileVersion,
  idx: 0,
  language: "Python",
  done: [],
  drafts: {},
  sound: true,
  speed: 1,
  reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
  size: "",
};
let store;
if(!native)try{
  store=explorers(localStorage);
  if(window.questStore?.key!==store.key)store=null;
  document.documentElement.style.setProperty("--avatar",colours[store.current.colour]);
  $("settings").title="Settings · "+store.current.name;
}catch{/* Keep the directory and all saves intact when storage is unreadable. */}
const key=store?.key||profileKey;
const loaded = native ? {} : store ? loadProfile(key, levels.length,window.questStore) :
  {blocked:true,message:"Cannot open explorer profiles. Saving is paused to protect your progress."};
if (loaded.progress) save = {...save, ...loaded.progress};
if (loaded.message) saveNotice(save, loaded);
let warning;
let resetPending=false;
const writes=saveQueue(writeProfile,() => {
  $("saved").textContent="Saving…";
});
const {persist, draft:saveDraft}=writes;
function checkpoint(){
  writes.flush();
  window.questStore?.checkpoint?.();
}
window.addEventListener("pagehide",checkpoint);
window.addEventListener("blur",checkpoint);
document.addEventListener("visibilitychange", () => {
  if(document.hidden)checkpoint();
});
async function writeProfile() {
  if(resetPending)return;
  if(loaded.blocked)return window.saved(false);
  try {
    if (native) {
      $("saved").textContent = "Saving…";
      send("save", { state: JSON.stringify(save) });
    } else {
      await window.questStore.write(JSON.stringify(save));
      warning?.remove();
      window.saved(true);
    }
  } catch {
    window.saved(false);
    if (!native && !warning?.isConnected) {
      warning = saveNotice(save, {
        message: "Progress could not be saved. Export a copy before leaving. If storage is full, clear drafts from completed lessons.",
      }, persist);
    }
  }
}
let level,
  lang,
  ed,
  worker,
  timeout,
  running = false,
  id = 0,
  advance = null,
  stepping = false;
const idx = () => save.idx,
  slot = () => idx() + lang,
  num = (i) => String(i + 1).padStart(2, "0"),
  xp = () => schoolXP(save) + save.done.reduce((sum, i) => sum + reward(i), 0);
const modal = $("modal");
function log(s, kind = "") {
  if(kind==="error")logEvent("error","Arcade");
  let el = document.createElement("div");
  el.textContent = s;
  el.className = kind;
  $("log").append(el);
  $("log").scrollTop = $("log").scrollHeight;
}
function clear() {
  $("log").replaceChildren();
}
const sound=synth(()=>save.sound);
const tone=sound.tone;
document.addEventListener("click",event=>{
  if(event.target.closest("button") && save.sound)sound.effect("tap");
});
document.addEventListener("visibilitychange",()=>sound.ambient(save.voyage?.rewards?.collection.music));
function updateSound() {
  $("sound").innerHTML = icon(save.sound ? "volume-2" : "volume-x");
  $("sound").title = save.sound ? "Mute sound" : "Enable sound";
  $("sound").setAttribute("aria-label", $("sound").title);
}
function runLabel(active) {
  $("step").hidden = !!level?.lang || !!level?.lab;
  $("step").disabled = active;
  $("step").classList.remove("waiting");
  running = active;
  if (running) stageFrames?.wake();
  $("watch").textContent=active?"Stop":"Run code";
  $("run").classList.toggle("stop", active);
  $("run").innerHTML = active
    ? icon("square") + "Stop"
    : icon("play") +
      "Run code <kbd>" +
      (navigator.platform.includes("Mac") ? "⌘" : "Ctrl") +
      " ↵</kbd>";
}
function resetWorld() {
  setScene(level, idx(), save.reduce);
  send("world", {
    i: idx(),
    n: level.n,
    gaps: level.gaps,
    gems: level.gems,
    quiet: save.reduce,
  });
  requestAnimationFrame(panel);
  $("bubble").hidden = true;
}
function stop() {
  advance?.();
  advance = null;
  stepping = false;
  id++;
  worker?.terminate();
  worker = null;
  clearTimeout(timeout);
  runLabel(false);
}
function cancel() {
  stop();
  resetWorld();
  log("Run stopped.", "warn");
}
function load(i) {
  if($("scene").classList.contains("big"))expand();
  stop();
  modal.close();
  save.idx = i;
  level = levels[i];
  lang = level.lang || save.language;
  $("step").hidden = !!level.lang || !!level.lab;
  $("shuffle")?.remove();
  if (i === 7) {
    let b = document.createElement("button");
    b.id = "shuffle";
    b.className = "subtle";
    b.innerHTML = icon("shuffle") + "Shuffle";
    $("hint").before(b);
    b.onclick = shuffle;
  }
  $("level").innerHTML = icon("map") + "Level " + num(i) + " " + icon("chevron-down");
  $("level").onclick=map;
  academy?.arcadeVisit(i);
  persist();
  $("reward").textContent = save.done.includes(i)
    ? "✓ Complete"
    : "+" + reward(i) + " XP";
  $("title").textContent = level.title;
  const note = coach[i] || ["Design principle", level.explain];
  $("coach").innerHTML = "<strong>" + note[0] + "</strong> " + fmt(note[1]);

  $("brief").innerHTML = fmt(level.brief);
  $("guideText").textContent =
    level.lang || level.lab ? "Lesson guide" : "Examples & commands";
  $("xp").textContent = xp() + " XP";
  $("file").innerHTML = langIcon(lang) + files[lang][0];
  $("lang").innerHTML = lang + icon("chevron-down");
  $("lang").title = "Choose language";
  ed?.destroy();
  ed = editor(
    lang,
    save.drafts[slot()] ?? level.start[lang],
    (val) => {
      if (running) cancel();
      save.drafts[slot()] = val;
      saveDraft();
    },
    run,
  );
  if (innerWidth > 900) ed.focus();
  resetWorld();
  clear();
  log(
    level.lab
      ? "Run the tests. Each passing group moves Byte closer to the portal."
      : i >= 12
        ? lang + " practice • Limited syntax. See the lesson guide."
        : i === 11
          ? "Mock request tests ready."
          : "Ready. Run your code to begin.",
  );
}
function open(html) {
  $("content").innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function go(i) {
  load(i);
  window.scrollTo({ top: 0, behavior: save.reduce ? "instant" : "smooth" });
}
function map() {
  let list =
    '<div class="eyebrow">' +
    icon("map") +
    " Adventure</div><h2>Arcade</h2><p>" +
    save.done.length +
    " of " +
    levels.length +
    " complete · " +
    xp() +
    " XP</p>";
  levels.forEach((l, i) => {
    if ([0, 4, 8, 11, 15].includes(i)) {
      list += "<h3>" + worlds[i === 15 ? 4 : i === 11 ? 3 : i / 4] + "</h3>";
    }
    let done = save.done.includes(i);
    list +=
      '<button data-level="' +
      i +
      '" class="option ' +
      (i === idx() ? "selected " : "") +
      (done ? "done" : "") +
      '"><span class="num">' +
      num(i) +
      "</span>" +
      l.title +
      '<span class="stretch"></span>' +
      (done ? icon("check", "var(--mint)") : "") +
      "<small>" +
      (l.lang || save.language) +
      "</small></button>";
  });
  open(list);
  $("content")
    .querySelectorAll("[data-level]")
    .forEach((b) => (b.onclick = () => go(+b.dataset.level)));
  $("content").querySelector(".selected")?.scrollIntoView({ block: "nearest" });
}
function languages() {
  open(
    '<div class="eyebrow">Code editor</div><h2>Choose a language</h2><p>Switch between Python and JavaScript on levels 1–8 and 16–21. Other languages have their own challenges. Each draft saves separately.</p><br>' +
      Object.keys(files)
        .map(
          (l) =>
            '<button class="option ' +
            (l === lang ? "selected" : "") +
            '" data-lang="' +
            l +
            '">' +
            langIcon(l) +
            l +
            '<span class="stretch"></span><small>' +
            (l === "Python" || l === "JavaScript"
              ? "Levels 1–8 and 16–21"
              : "Level " + num(levels.findIndex((m) => m.lang === l))) +
            "</small></button>",
        )
        .join(""),
  );
  $("content")
    .querySelectorAll("[data-lang]")
    .forEach(
      (b) =>
        (b.onclick = () => {
          let l = b.dataset.lang;
          if (l === lang) return modal.close();
          if (l === "Python" || l === "JavaScript") {
            save.language = l;
            go(level.lang ? 0 : idx());
          } else go(levels.findIndex((m) => m.lang === l));
        }),
    );
}
function hint() {
  open(
    '<div class="eyebrow">' +
      icon("lightbulb") +
      " Level " +
      num(idx()) +
      " hint</div><h2>" +
      level.title +
      "</h2><p>" +
      fmt(choose(level.tip, lang)) +
      '</p><div class="row"><button class="subtle" id="show">Show solution</button><button class="primary" id="try">Try it</button></div>',
  );
  $("show").onclick = () => {
    let pre = document.createElement("pre");
    pre.textContent = level.answer[lang];
    $("show").parentElement.before(pre);
    $("show").remove();
  };
  $("try").onclick = () => {
    modal.close();
    ed.focus();
  };
}
function guide() {
  let html =
    '<div class="eyebrow">' +
    icon("book-open") +
    lang +
    "</div><h2>" +
    $("guideText").textContent +
    "</h2>";
  if (level.lab) {
    html +=
      "<p>" +
      fmt(level.explain) +
      "</p><h3>Worked example</h3><pre>" +
      fmt(level.example[lang]) +
      "</pre><h3>What the tests check</h3><p>Read each row in order. A test can reuse an object created in an earlier row.</p>" +
      level.checks
        .map(
          ([name, call, want]) =>
            '<div class="setting">' +
            name +
            "<code>" +
            fmt(call) +
            " → " +
            fmt(JSON.stringify(want)) +
            "</code></div>",
        )
        .join("");
  } else if (level.lang) {
    html +=
      "<p>" + fmt(level.guide) + "</p><pre>" + fmt(level.examples) + "</pre>";
    if (idx() >= 12)
      html +=
        "<p>This small interpreter supports the shown method, integer math, comparisons, boolean logic, if / else and return. It does not compile full programs.</p>";
  } else {
    html +=
      "<p>Byte starts at tile 0. Reach the portal at tile " +
      level.n +
      " and collect every crystal. Each run starts fresh.</p><pre>Crystals   " +
      level.gems.join(", ") +
      "\nGaps       " +
      (level.gaps.join(", ") || "None") +
      "</pre>";
    const example = examples[idx()];
    html +=
      "<h3>" +
      example.title +
      "</h3><p>" +
      example.description +
      "</p><pre>" +
      fmt(example.code[lang]) +
      "</pre><h3>Commands</h3>";
    let lines = [
      ["move(2)", "Walk two tiles, picking up crystals."],
      ["jump()", "Skip one tile and land on the next."],
      ["distance()", "Steps left to reach the portal."],
      ["gap_ahead()", "True if the next tile is a gap."],
      ["at_portal()", "True when Byte has arrived."],
      ["route()", "List of walking distances before jumps."],
      [
        lang === "Python" ? "print(42)" : "console.log(42)",
        "Show a value in the console.",
      ],
    ];
    html += lines
      .map(
        ([fn, desc]) =>
          '<div class="setting"><code>' +
          fn +
          "</code><p>" +
          desc +
          "</p></div>",
      )
      .join("");
    html += "<h3>Good practice</h3><p>" + level.lesson + "</p>";
  }
  open(
    html +
      '<div class="row"><button class="primary" id="back">Back to code</button></div>',
  );
  $("back").onclick = () => {
    modal.close();
    ed.focus();
  };
}
function applyEditorSize() {
  document.documentElement.style.setProperty("--code-size", save.size);
  $("boat8")?.contentWindow?.postMessage({ editorSize: save.size }, "*");
}
function settings() {
  open(
    '<div class="eyebrow">' +
      icon("settings") +
      " Preferences</div><h2>Settings</h2>" +
      '<label class="setting">Playback speed<bq-picker id="speed"><option value="0.5">0.5×</option><option value="1">1×</option><option value="2">2×</option></bq-picker></label>' +
      '<label class="setting">Editor font size<bq-picker id="size"><option value="">Default</option><option>14px</option><option>16px</option><option>18px</option><option>20px</option></bq-picker></label>' +
      '<label class="setting">Code keyboard (disable autocorrect &amp; auto-caps)<input type="checkbox" id="codeKeyboard"></label>' +
      '<label class="setting">Haptic feedback<input type="checkbox" id="haptics"></label>' +
      '<label class="setting">Reduce motion<input type="checkbox" id="reduce"></label>' +
      '<h3>Keyboard shortcuts</h3><p>Ctrl or ⌘ + K opens Find. Alt + Left goes back. Ctrl or ⌘ + Enter runs your code. Ctrl or ⌘ + / toggles comments. F10 steps through a path. Tab indents. Press Escape then Tab to leave the editor.</p><br><p>Progress and drafts save automatically on this device.</p><details><summary>About ByteQuest</summary><p>PHP and Ruby run locally in temporary WebAssembly workers. Python runs with Skulpt. JavaScript runs in a browser worker. React uses Sucrase and interactive components in Courses, or server rendering in Arcade. Node.js modules and backend requests are simulated. Arcade levels 13–15 use a limited interpreter.</p><details><summary>Artwork · built-in image generator</summary><pre id="artinfo"></pre></details><details><summary>Open-source licenses</summary><pre id="licenses"></pre></details></details>',
  );
  if (native) {
    const quit = document.createElement("button");
    quit.className = "subtle";
    quit.textContent = "Save and exit";
    quit.style.marginTop = "18px";
    quit.onclick = () => {
      persist();
      send("quit");
    };
    $("content").append(quit);
  }
  if(store) profilePanel(store,async()=>{await writes.flush();if(warning?.isConnected||loaded.blocked)throw Error('Back up your save first.')});
  if (store) addTransfer({save,key,levelCount:levels.length,discard:writes.discard});
  addPlaytestPanel($("content"));
  const restart = document.createElement("button");
  restart.disabled=!native&&!store;
  restart.id = "newGame23";
  restart.className = "subtle";
  restart.style.cssText = "margin:18px 0 0 8px;color:#ffb9ad";
  restart.textContent = "Reset progress";
  restart.onclick = () => {
    open(`<h2>Start from the beginning?</h2>
      <p>This clears this profile’s XP, lessons, medals, towns, projects and code drafts. Your sound, editor and motion preferences stay the same.</p>
      <p>${native?"The game will close after saving. Open it again to visit the pier.":"The game will reopen at the pier. To keep a backup, cancel and choose Export save first."}</p>
      <div class="row"><button id="keep23" class="primary">Cancel</button><button id="confirm23" class="subtle">${native?'Reset and exit':'Reset and restart'}</button></div><p id="resetNote23" role="status"></p>`);
    $("keep23").focus();
    $("keep23").onclick=settings;
    $("confirm23").onclick=async()=>{
      const state=JSON.stringify({version:profileVersion,fresh:true,idx:0,language:"Python",done:[],drafts:{},sound:save.sound,speed:save.speed,reduce:save.reduce,haptics:save.haptics,codeKeyboard:save.codeKeyboard,size:save.size});
      writes.flush();
      resetPending=true;
      $("keep23").disabled=$("confirm23").disabled=true;
      $("resetNote23").textContent="Saving your fresh start…";
      if(native){
        send("save",{state});
      }else{
        try{
          await window.questStore.write(state);
          writes.discard();
          location.reload();
        }catch{
          resetPending=false;
          $("keep23").disabled=$("confirm23").disabled=false;
          $("resetNote23").textContent="This profile could not be reset. Check storage and try again.";
        }
      }
    };
  };
  $("content").append(restart);
  $("artinfo").textContent = PACK.art;
  $("licenses").textContent = PACK.credits;
  $("haptics").checked=save.haptics!==false;
  $("haptics").onchange=()=>{save.haptics=$("haptics").checked;persist()};
  $("codeKeyboard").checked=save.codeKeyboard !== false;
  $("codeKeyboard").onchange=()=>{
    save.codeKeyboard=$("codeKeyboard").checked;
    configureHaptics(save);
  installKeyboard(save.codeKeyboard);
    persist();
  };
  for (let k of ["speed", "size", "reduce"]) {
    let prop = k === "reduce" ? "checked" : "value";
    $(k)[prop] = save[k];
    $(k).onchange = () => {
      save[k] = k === "speed" ? +$(k).value : $(k)[prop];
      persist();
      if (k === "size") applyEditorSize();
      if (k === "reduce") {
          document.body.classList.toggle("still",save.reduce);
          stageFrames?.wake();
          if(academy?.active)academy.redraw();else {stop();resetWorld();}
      }
    };
  }
}
function success() {
  logEvent("complete","Arcade");
  let i = idx(),
    first = !save.done.includes(i);
  if (first) {
    save.done.push(i);
    save.voyage.rewards.sparks+=2;
    save.voyage.rewards.badges.arcade=true;
  }
  academy.refresh();
  $("reward").textContent = "✓ Complete";
  let all = save.done.length === levels.length,
    next =
      i + 1 < levels.length
        ? i + 1
        : levels.findIndex((_, j) => !save.done.includes(j));
  log("Level complete!" + (first ? " +" + reward(i) + " XP" : ""), "good");
  if(!first)sound.effect("win");
  open(
    '<div class="eyebrow" style="color:var(--gold)">' +
      icon("trophy") +
      (first ? "+" + reward(i) + " XP" : "Level " + num(i) + " cleared") +
      '</div><h2 class="celebrate">' +
      (all ? "Quest complete!" : "Level complete!") +
      "</h2><p>" +
      level.lesson +
      "</p>" +
      (all
        ? "<br><p>You cleared all 21 levels and earned " + xp() + " XP.</p>"
        : "") +
      '<div class="row"><button class="subtle" id="review">Review code</button><button class="primary" id="next">' +
      (all ? "Arcade" : "Next level") +
      icon("arrow-right") +
      "</button></div>",
  );
  const feedback = review(i, ed.state.doc.toString(), lang);
  if (feedback) {
    const block = document.createElement("div");
    const [title, note, example] = feedback;
    block.innerHTML =
      "<h3>" +
      fmt(title) +
      "</h3><p>" +
      fmt(note) +
      "</p>" +
      (example ? "<pre>" + fmt(example) + "</pre>" : "");
    $("review").parentNode.before(block);
  }
  $("review").onclick = () => modal.close();
  $("next").onclick = () => (all ? map() : go(next));
}

function preview(text, style = {}) {
  let b = $("bubble");
  b.removeAttribute("style");
  b.textContent = text;
  Object.assign(b.style, style);
  b.hidden = false;
}
const parse = (s) => new DOMParser().parseFromString(s, "text/html").body;
function frontend(code) {
  if (lang === "HTML") {
    let tree = parse(code),
      b = tree.querySelector("button");
    if (!b)
      return {
        error: "Use a button element. A div has no built-in button behavior.",
      };
    preview(b.textContent.slice(0, 40));
    if (b.getAttribute("type")?.toLowerCase() !== "button")
      return { error: 'Add type="button" to the opening button tag.' };
    if (b.disabled || b.hidden || b.textContent.trim() !== "Launch Byte")
      return { error: "The button must be enabled and read “Launch Byte”." };
    return { logs: ["Button ready • Launch Byte"] };
  }
  let sheet = new CSSStyleSheet();
  sheet.replaceSync(code);
  let rules = [...sheet.cssRules].filter((r) => r.selectorText === ".beacon");
  if (!rules.length) return { error: "Select the beacon with .beacon { … }" };
  let tmp = document.createElement("span");
  tmp.style.cssText = rules.map((r) => r.style.cssText).join(";");
  const sty = tmp.style;
  let color = sty.color,
    bg = sty.backgroundColor;
  let resolved = document.createElement("span");
  resolved.style.color = color;
  resolved.style.backgroundColor = bg;
  document.body.append(resolved);
  const rgb = getComputedStyle(resolved),
    fgc = rgb.color,
    bgc = rgb.backgroundColor;
  resolved.remove();
  preview("BEACON", {
    color: fgc,
    backgroundColor: bgc,
    padding: Math.min(20, parseFloat(sty.paddingTop) || 0) + "px",
  });
  if (fgc !== "rgb(255, 255, 255)" || bgc !== "rgb(0, 0, 128)")
    return { error: "Set color to white and background-color to navy." };
  if (
    !["Top", "Right", "Bottom", "Left"].every(
      (k) =>
        sty["padding" + k].endsWith("px") &&
        parseFloat(sty["padding" + k]) >= 12,
    )
  )
    return { error: "Give every side at least 12px of padding." };
  return { logs: ["Beacon lit • White on navy"] };
}
const arcadeUrls=new Map();
function execute(code, token) {
  if (lang === "HTML" || lang === "CSS") return Promise.resolve(frontend(code));
  return new Promise((resolve) => {
    const mode = lang==="Python"?"sk":lang==="React"?"react":"";
    if(!arcadeUrls.has(mode)){
      const source = new Blob([mode?PACK[mode]:"","\n;\n",PACK.engine],{type:"text/javascript"});
      arcadeUrls.set(mode, URL.createObjectURL(source));
    }
    worker = new Worker(arcadeUrls.get(mode));
    const finish = (data) => {
      if (token !== id || !worker) return;
      clearTimeout(timeout);
      worker.terminate();
      worker = null;
      resolve(data);
    };
    timeout = setTimeout(
      () => finish({ error: "Time limit reached. Check that your loop ends." }),
      2600,
    );
    worker.onmessage = (e) => finish(e.data);
    worker.onerror = (e) =>
      finish({
        error:
          e.message ||
          "That code couldn’t run. Check the syntax and try again.",
      });
    worker.postMessage({ code, level, lang });
  });
}
function wait(ms, token, update) {
  return new Promise((resolve) => {
    let start = performance.now();
    function animate(now) {
      if (token !== id) return resolve();
      let p = Math.min(1, ((now - start) * save.speed) / ms);
      update?.(p);
      if (p === 1) resolve();
      else requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  });
}
function shuffle() {
  stop();
  let n = 7 + Math.floor(Math.random() * 4),
    gaps = [],
    safe = [];
  for (let i = 1; i < n; i++) {
    if (!gaps.includes(i - 1) && Math.random() < 0.39) gaps.push(i);
    else safe.push(i);
  }
  const gems = [];
  while (gems.length < 3)
    gems.push(safe.splice(Math.floor(Math.random() * safe.length), 1)[0]);
  level = { ...levels[7], n, gaps, gems: gems.sort((a, b) => a - b) };
  resetWorld();
  clear();
  log(
    "New path • Portal at " +
      n +
      " · Gaps at " +
      (gaps.join(", ") || "none") +
      ".",
  );
}
function nextStep() {
  if (advance) {
    let resume = advance;
    advance = null;
    $("step").disabled = true;
    $("step").classList.remove("waiting");
    resume();
  } else if (!running) run(true);
}
async function run(manual = false) {
  haptic("run");
  if (running) return cancel();
  if (modal.open) return;
  logEvent("run","Arcade");
  let code = ed.state.doc.toString();
  clear();
  resetWorld();
  if (!code.trim())
    return log(
      "Write some code first. Open Hint if you need a starting point.",
      "warn",
    );
  if (code.length > 16000)
    return log("Keep this solution under 16,000 characters.", "error");
  stepping = manual === true && !level.lang && !level.lab;
  let token = ++id;
  runLabel(true);
  tone(390);
  if (innerWidth <= 900) $("scene").scrollIntoView({ block: "nearest" });
  try {
    let result = await execute(code, token);
    if (token !== id) return;
    let { actions, error, logs = [], markup } = result;
    if (markup) {
      for (let [i, v] of [0, 1, 3].entries()) {
        let span = parse(markup[i]).querySelector("span"),
          text = span?.textContent.trim();
        if (!span || text !== "Crystals " + v) {
          error = "For count " + v + " render <span>Crystals " + v + "</span>.";
          break;
        }
        logs.push("count=" + v + " → " + text);
      }
    }
    if (stepping && actions?.length) logs.pop();
    for (let item of logs) log(String(item));
    if (level.lang && !error)
      actions = [1, 2, 3, 4].map((pos) => ({ from: pos - 1, pos }));
    if (lang === "React" && !error) preview("Crystals 0");
    for (let [k, { from, pos, jump, fall, command }] of (
      actions || []
    ).entries()) {
      if (stepping && k > 0) {
        $("step").disabled = false;
        $("step").classList.add("waiting");
        if (innerWidth <= 900 || $("scene").classList.contains("big")) {
          let b = document.createElement("button");
          b.textContent = "Step →";
          b.onclick = nextStep;
          $("bubble").append(b);
        }
        await new Promise((resolve) => {
          advance = resolve;
        });
        if (token !== id) return;
        if (innerWidth <= 900) $("scene").scrollIntoView({ block: "nearest" });
      }
      if (stepping) {
        log(command + " • Tile " + from + " → " + pos);
        preview(command + " · " + from + " → " + pos);
      }
      send("move", {
        from,
        to: pos,
        time: (save.reduce ? 65 : jump ? 570 : 365) / save.speed / 1000,
        jump: !!jump,
        fall: false,
      });
      if (jump) tone(500, 0.15, 0, "triangle");
      await wait(save.reduce ? 65 : jump ? 570 : 365, token, (p) => {
        let n = save.reduce ? Math.floor(p) : p;
        move(
          from + (pos - from) * n,
          jump ? Math.sin(n * Math.PI) * 46 : 0,
          true,
        );
      });
      if (token !== id) return;
      move(pos, 0, false);
      if (fall) {
        send("move", {
          from: pos,
          to: pos,
          time: 0.3 / save.speed,
          jump: false,
          fall: true,
        });
        await wait(300, token, (p) => move(pos, -p * p * 95, false));
        if (token !== id) return;
        break;
      }
      if (collect(pos)) {
        let i = level.gems.indexOf(pos);
        send("collect", { index: i });
        tone([660, 830, 990][i] || 880, 0.22);
        if (lang === "React") preview("Crystals " + (i + 1));
      }
    }
    if (stepping) $("bubble").hidden = true;
    if (error) {
      if($("scene").classList.contains("big"))expand();
      log(String(error), "error");
      let tip = advice(String(error), level, lang);
      if (tip) log(tip, "warn");
      sound.effect("bonk");
      if (innerWidth <= 900) $("log").scrollIntoView({ block: "nearest" });
    } else {
      send("finish");
      burst();
      await wait(400, token);
      if (token === id) success();
    }
  } catch (e) {
    if (token === id) log(e.message, "error");
  } finally {
    if (token === id) stop();
  }
}
$("step").onclick = nextStep;
$("run").onclick = () => run();
$("map").onclick = map;
$("lang").onclick = languages;
$("hint").onclick = hint;
$("guide").onclick = guide;
$("settings").onclick = settings;
$("clear").onclick = clear;
$("close").onclick = () => modal.close();
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});
$("sound").onclick = () => {
  save.sound = !save.sound;
  sound.ambient(save.voyage.rewards.collection.music);
  persist();
  updateSound();
  tone(620);
};
$("reset").onclick = () => {
  stop();
  resetWorld();
  if (ed.state.doc.toString() !== level.start[lang])
    ed.dispatch({
      changes: { from: 0, to: ed.state.doc.length, insert: level.start[lang] },
      selection: { anchor: 0 },
    });
  clear();
  log("Starter code restored. Undo to recover your edits.");
};
function expand() {
  let big = $("scene").classList.toggle("big");
  requestAnimationFrame(panel);
  $("expand").innerHTML = icon(big ? "minimize" : "maximize");
  $("expand").title = big ? "Exit expanded view" : "Expand game";
  $("expand").setAttribute("aria-label", $("expand").title);
}
$("watch").onclick=()=>run();
$("expand").onclick = expand;
document.addEventListener("keydown", (e) => {
  if (academy?.active || modal.open || e.defaultPrevented) return;
  if (e.key === "F10" && !level.lang && !level.lab) {
    e.preventDefault();
    nextStep();
    return;
  }
  if (e.key === "Escape" && $("scene").classList.contains("big")) expand();
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    run();
  }
});
// The full-screen island has its own renderer. Stop the lesson loop while
// the canvas is offscreen, obscured by a dialog or intentionally still.
let stageFrames;
function observeStage(){
  stageFrames = visibleFrames($("stage"), frame, () => running || (!save.reduce && animating()));
}
let started = false,
  lastPanel = "";
function panel() {
  if (!native || !started || document.getElementById("city8")) return;
  const { x, y, width: w, height: h } = $("scene").getBoundingClientRect();
  const info = {
    x: (x + w / 2) / innerWidth,
    y: (y + h / 2) / innerHeight,
    w: w / innerWidth,
    h: h / innerHeight,
  };
  let encoded = JSON.stringify(info);
  if (encoded !== lastPanel) {
    send("panel", info);
    lastPanel = encoded;
  }
}
window.saved = (ok) => {
  if(resetPending&&native){
    if(ok){send("quit");return}
    resetPending=false;
    persist();
    open("<h2>Reset failed</h2><p>Could not save a new profile. Your current game is still open.</p>");
  }
  if(ok && writes.waiting)return;
  $("saved").textContent = ok ? "✓ Saved" : "Save unavailable";
  $("saved").classList.toggle("error", !ok);
};
window.startQuest = (data, test = false) => {
  if (started || (native && !window.ue?.quest)) return;
  started = true;
  if (data) {
    try {
      const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
      const progress = JSON.parse(new TextDecoder().decode(bytes));
      save = {...save, ...checkProfile(progress, levels.length)};
    } catch (e) {
      loaded.blocked = true;
      saveNotice(save, {message: "This save could not be read. Saving is paused to protect the original."});
      console.error("Invalid save " + e);
    }
  }
  configureHaptics(save);
  installKeyboard(save.codeKeyboard !== false);
  initArt(() => stageFrames?.wake());
  updateSound();
  applyEditorSize();
  if (native) {
    $("orbit").hidden = false;
    // Invalidate the entire transparent browser surface on the first layout.
    const curtain = document.createElement("div");
    curtain.style.cssText =
      "position:fixed;inset:0;pointer-events:none;z-index:6000;background:#0b0e1c;transition:opacity .24s ease";
    document.body.append(curtain);
    setTimeout(() => {
      curtain.style.opacity = "0";
    }, 300);
    setTimeout(() => curtain.remove(), 760);
    const scene = $("scene");
    let x = 0,
      yaw = 0;
    scene.onpointerdown = (e) => {
      if (e.target.closest("button")) return;
      x = e.clientX;
      scene.setPointerCapture(e.pointerId);
    };
    scene.onpointermove = (e) => {
      if (scene.hasPointerCapture(e.pointerId)) {
        yaw = Math.max(-18, Math.min(18, yaw + (e.clientX - x) * 0.14));
        x = e.clientX;
        send("orbit", { yaw });
      }
    };
    window.addEventListener("scroll", panel);
    window.addEventListener("resize", panel);
    new ResizeObserver(panel).observe(scene);
  } else observeStage();
  const header=$("global11");
  new ResizeObserver(()=>$("arcade").style.setProperty("--arcadeTop",header.offsetHeight+"px")).observe(header);
  console.log("Quest ready, level " + (idx() + 1) + ", XP " + xp());
  academy=createAcademy({sound,levels,save,persist,saveDraft,send,icon,fmt,files,xp,open,tone,
  leaveArcade(){stop();ed?.destroy();ed=null;if($("scene").classList.contains("big"))expand()},
  arcade(i){ $("map").onclick=map;go(i??idx()) }})
  if (!test && ((native && !data) || save.fresh)) {
    delete save.fresh;
    return landing(academy.start,save.sound);
  }
  academy.start(window.questDestination)
  if(test)academy.autoTest(validate)

};
if (!native) window.startQuest("");
if (!native) window.verifyAll = validate;
