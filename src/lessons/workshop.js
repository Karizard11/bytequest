import {haptic} from "../feedback/haptics";
import {logEvent} from "../../playtest-log"
import {stageKey} from "../state/lesson-keys"
import {explore} from "../state/collection"
import {showWarmup} from "../../studio-warmups"
import {islandLink} from "../island/projects"
import {feedbackCoach,lessonFocus} from "./coach"
import {firstStep,firstDemo} from "./first-steps"
import {studyGuide,nudgeFor,stepHint} from "../../workshop-coach"
import {relayEvent,relayPrediction} from "../../project-relay"
import {hasInputs,inputPanel} from '../../workshop-view'
import {fieldPanel,fieldResult} from '../../field-view'
import {operationsPanel,operationsResult} from '../../ops-view'
import {gitTerminal,gitResult} from '../../git-view'
import {terminal,shellResult} from '../../shell-view'
import {workshopFiles} from '../../workshop-batch'
import {fieldFiles,fieldExtension} from '../../field-course'
import {operationsFiles} from '../../ops-course'
import {gitFiles} from '../../git-course'
import {shellFiles} from '../../linux-course'
import {cases,projectSpec} from '../../edge-cases'
import {levelNotice,reviewReward,workshopBonus,unlock} from '../state/rewards'
import {isBoss} from "../adventure/trail";
import {finishLesson,chapterCard,edgeCard} from '../adventure/rewards'
import {gridHTML,sqlTables,sqlResult,sqlSeed} from '../../sql-grid'
import {cssDocument} from '../../css-checks'
import {gem} from '../../html-asset'
import {taskId, recordTask, awardWorkshop, resultLabel, reviewAttempt, finishReview} from '../state/learning'
import {choiceHint} from '../../choice-feedback'
import {controls} from '../curriculum/case-lab'
import {offerReplay} from './replay'
import {orient} from './orientation'
import {lessonLabel} from './curriculum'
import {connectLesson} from '../../project-lesson'
import {gates} from '../../project-briefs'
import { addStepper } from '../../stepper';
import { prepareGuide } from '../../teaching';
import { showLive, labControls } from "../../ai-view";
import { editor } from "../../editor";
import { executeLesson } from "../../runner";
import { assignment, pythonTrial, previewCases } from "../../python-values";
import { javascriptTrial } from "../../javascript-foundations";
import { crewArrival } from "../../application";
import { archive, audit, langFile } from "../../voyage";
import { library, cleared, earned, plan, studyTasks } from "../curriculum/catalogue";
const $ = (id) => document.getElementById(id);
import {stage as mountStage,goalPeek} from "../play/stage"
import {toys,spotlight} from '../play/tools'
import {showPrize} from '../feedback/prize'
import {esc} from '../play/text'
const clean = (s) => String(s || "").replace(/~([^~\n]+)~/g, "$1");
// Escape the full prompt before marking short calls such as print("Bay").
const promptHTML = text => esc(clean(text)).replace(/\b[\w.]+!?\([^()\n]*\)/g, "<code>$&</code>");
export function workshop({
  ci,
  p,
  state,
  v,
  mount,
  show,
  outline,
  refresh,
  saveDraft,
  icon,
  tone,
  send,
  open,
  moveTo,
  buildRoom,
  returnProject,
  replay=false,reduce=false,
  review,
}) {
  const c = library[ci],
    r = c.lessons[p],
    u = c.units[r.j],
    model = review?.model || plan(ci, p),
    tasks = review ? model.tasks : studyTasks(model, state, v.notes, r.key);
  const edge = !review && r.foundation?.mode==="Mini-project" && cases[c.id]?.[r.j];
  const ids = review ? [review.id] : tasks.map(t=>taskId(r.key,model.revision,model.tasks.indexOf(t)));
  const relay=review?.relay;
  let independent = true;
  function logAttempt(event) {
    if (relay) return relayEvent(relay,event);
    if (event !== "pass") independent = false;
    const row = review ? reviewAttempt(v.learning[review.id],event) : recordTask(v,ids[i],event);
    if (event !== "pass") refresh();
    return row;
  }
  const gate=gates.indexOf(p),begin=r.optional?c.mainCount:0,endPos=r.optional?c.lessons.length:c.mainCount;
  const key=r.key;
  const stage=stageKey(key,model.revision),help="help26_"+key,nameKey=key+"_binding";
  let i = replay && edge ? tasks.length-1 : !review && tasks[v.notes[stage]] ? v.notes[stage] : 0,
    ed,
    job,
    exampleJob,
    cssReady, practice,
    busy = false,
    closed = false;
  const narrow = matchMedia("(max-width:910px)");
  function placePreview() {
    const editor = $("editor26"),
      preview = $("live27");
    if (!preview || closed) return;
    if (narrow.matches && editor && tasks[i].lab) editor.after(preview);
    else $("more26").before(preview);
  }
  const won = () => cleared(state, v, r);
  const saved = (n) => review ? undefined : v.drafts[ids[n]];
  if (tasks[2]?.spec?.crewInput && v.drafts[nameKey]) tasks[2] = crewArrival(v.drafts[nameKey]);
  const work = (n) => (replay&&edge&&n===tasks.length-1?v.deployed["chapter_"+key]:undefined) ?? saved(n) ?? tasks[n].start;
  function exportWork() {
    const report = [
      c.name,
      "Module " + (r.j + 1) + "  /  " + u.title,
      r.title,
      "",
      ...tasks.flatMap((t, n) => [clean(t.prompt || (t.file==="Prediction.txt"?t.caption+"\n"+t.source:t.caption)), ...(t.requirements?[t.topic,...t.requirements]:[]), saved(n) ?? t.answer, clean(t.why), ""]),
    ];
    const files = { "Review.txt": report.join("\n") };
    tasks.forEach((t, n) => {
      let setup = t.spec?.inputs ? t.spec.inputs[0][0]+"\n" : "";
      let example = "";
      if(t.spec?.workshopId&&!t.lab){
        for(const [name,contents] of Object.entries(workshopFiles(t,saved(n) ?? t.answer))){
          files[(t.priorChapter?"Earlier-":"")+name]=contents;
        }
        files["Part-"+(n+1)+"-Solution."+t.spec.ext]=saved(n) ?? t.answer;
        return;
      }
      if(t.spec?.fieldLab){
        for(const [name,contents] of Object.entries(fieldFiles(t.spec.fieldLab))){
          files[(t.priorChapter?"Earlier-":"")+name]=contents;
        }
        files["Part-"+(n+1)+"-Solution."+fieldExtension(t.spec.fieldLab)]=saved(n) ?? t.answer;
        return;
      }
      if(t.spec?.ops)Object.assign(files,operationsFiles(t.spec.ops));
      if(t.spec?.git)Object.assign(files,gitFiles(t.spec.git));
      if(t.spec?.shell)Object.assign(files,shellFiles(t.spec.shell));
      if(t.l?.lang==="SQL"){
        setup=sqlSeed(t.spec)+"\n";
        if(t.spec?.change)example="\nSELECT * FROM "+t.spec.change.table+" ORDER BY id;";
      }
      if(t.spec?.css || (c.id==="css" && t.l?.lang==="CSS" && t.l.fixture))files["Part-"+(n+1)+".html"]=cssDocument(t.l.fixture,"Part-"+(n+1)+"-Solution.css");
      if(t.l?.lang==="HTML" && (saved(n) ?? t.answer)?.includes("gem.svg"))files["gem.svg"]=gem;
      if(t.spec?.stdin)files["Sample-input.txt"]=t.spec.stdin[0][0].join("\n")+"\n";
      if (t.l?.lang === "JavaScript" && (r.foundation || t.experiment)) {
        const trial=javascriptTrial(t.spec,t.experiment);
        if(trial){
          files["Part-"+(n+1)+"-Solution.js"]=trial.program(saved(n) ?? t.answer);
          return;
        }
        if(t.spec.scoreChange){setup="let score = 4;\n";example="\nconsole.log(score);\n";}
      }
      if (t.l?.lang === "Python") {
        const spec=t.spec;
        if(spec.inputPrint)setup=assignment(spec.inputPrint[0],spec.inputPrint[1][0][0])+"\n";
        if(spec.crewInput)setup=spec.crewInput+" = 3\n";
        if(spec.flags)setup="paid, ready = True, False\n";
        if(r.foundation && spec.rows){
          files["Part-"+(n+1)+"-Solution.py"]=pythonTrial(spec).program(saved(n) ?? t.answer);
          if(spec.fileInput)files["Sample-input.csv"]=spec.rows[0][0][0];
          return;
        }
      }
      if (!t.choices && !t.lab)
        files["Part-"+(n+1)+"-"+(
          t.l
            ? "Solution." +
              ({
                "Workflow YAML": "yaml", "Compose YAML": "yaml", "Kubernetes YAML": "yaml",
                "Station HCL": "hcl", Dockerfile: "Dockerfile", Reliability: "txt",
                Git: "txt",
                Shell: "sh",
                Python: "py",
                JavaScript: "js",
                SQL: "sql",
                HTML: "html",
                CSS: "css",
                React: "jsx",
                "Node.js": "js",
                TypeScript: "ts",
                "C++": "cpp",
                "C#": "cs",
                Java: "java",
                Rust: "rs",
                Go: "go",
                Lua: "lua",
                Ruby: "rb",
                PHP: "php",
              }[t.l.lang] || "txt")
            : c.kit && t.answer === c.kit.script
              ? c.kit.file
              : "Step-" + (n + 1) + ".txt")
        ] = setup + (saved(n) ?? t.answer) + example;
    });
    tasks.forEach((t, n) => {
      if (!t.lab) return;
      const s = saved(n) ?? t.answer;
      
      if (t.file === "Prediction.txt") {
        files["Part-"+(n+1)+"-Prediction.txt"] = [t.caption,t.source,"","Your prediction",s,"",clean(t.why)].join("\n");
        return;
      }
      if (t.file !== "SKILL.md") files[t.field?"Test-"+(n+1)+".txt":t.file] = s;
      if (t.files) Object.assign(files, t.files(s));
    });
    if (tasks[2]?.spec?.crewInput)
      files["Solution.py"] = (saved(1) ?? tasks[1].answer) + "\n" + (saved(2) ?? tasks[2].answer);
    archive(files, send, (a, b) => open("<h2>" + esc(a) + "</h2><p>" + esc(b) + "</p>"));
  }
  mount(`<div class="lab26 ${c.ai || tasks.some(t=>t.lab) ? "ai27" : ""}" style="--accent:${c.color}">
  <div class="rail"><button id="outline" class="subtle">${icon(c.icon, c.color)} ${esc(c.name)} ${icon("chevron-down")}</button>
  <div class="pager11"><button id="prev11" aria-label="Previous lesson" ${p===begin ? "disabled" : ""}>${icon("chevron-left")}</button><span>${lessonLabel(c,p)}</span><button id="next11" aria-label="Next lesson" ${p === endPos-1 ? "disabled" : ""}>${icon("chevron-right")}</button></div>
  <div class="stretch"></div><span id="progress26"></span><button type="button" id="guidebook" class="subtle">Guide</button></div>
  <div class="grid26"><div><section class="card brief26">
   <div class="overline">${icon("compass")} Module ${r.j + 1} · ${esc(u.title)}</div>
   <div id="overview26"><h1>${esc(r.title)}</h1><p>${esc(model.lead)}</p></div>
   <section id="teach26" hidden aria-label="Lesson explanation"></section>
   ${model.facts ? '<details class="review" id="terms27"><summary>Ideas so far</summary>' + model.facts.map(([name, desc, eg]) => "<p><b>" + esc(name) + "</b> · " + esc(desc) + "<br><small>" + esc(eg) + "</small></p>").join("") + "</details>" : ""}
   <details id="demo26" class="review"><summary>${icon("lightbulb")} Worked example · ${esc(model.focus)}</summary><pre>${esc(model.example)}</pre><p>${esc(model.meaning)}</p></details>
   <div id="live27"></div><div id="more26"></div>
  </section></div>
  <section class="card task26"><div id="steps26"></div><div id="challenge26"></div><div id="feedback26" role="status" aria-live="polite"></div><div id="actions26"></div></section>
  </div></div>`);
  let play;
  $("guidebook").onclick=()=>studyGuide(open,esc,c,tasks[i],prepareGuide(c,r,{...model,tasks},i))
  $("outline").onclick = review ? review.home : () => outline(c,!!r.optional);
  if(review){
    $("outline").textContent=relay?"‹ Back to course":"‹ Courses";
    $("prev11").hidden=$("next11").hidden=true;
    $("overview26").querySelector("h1").textContent=(relay?"Project Relay · ":"Storm Alert! Save the ferry · ")+r.title;
    $("demo26").hidden=true;
  }
  if(!review&&v.notes['back13_'+ci]&&!r.optional){
    const back=document.createElement("button")
    back.className="link"
    back.textContent="‹ Portfolio checkpoint"
    back.onclick=returnProject
    $("overview26").before(back)
  }
  if(!review && r.objectStep!=null){
    const label=document.createElement("label")
    label.textContent="Practise this step in "
    const selector=document.createElement("bq-picker")
    selector.setAttribute("aria-label","Object design language")
    for(const track of library.filter(x=>["oop","objpy","objjava","objjs","objcs","objcpp"].includes(x.id))){
      const row=track.lessons.find(x=>x.j===r.j&&x.objectStep===r.objectStep)
      selector.add(new Option(track.id==="oop"?"OOP introduction":row.foundation.task.l.lang,track.ci+"-"+row.p,false,track===c))
    }
    selector.onchange=()=>show(...selector.value.split("-").map(Number))
    label.append(selector)
    $("more26").append(label)
  }
  $("prev11").onclick = () => show(ci, p - 1);
  if(gate>=0){
    $("next11").disabled=false;
    $("next11").setAttribute("aria-label","Open capstone "+(gate+1));
  }
  $("next11").onclick = () => gate>=0?buildRoom(ci,gate):show(ci, p + 1);
  if (c.kit && !relay) {
    $("more26").innerHTML =
      '<button id="kit26" class="link">' + icon("hammer") + " Open project files &amp; repairs</button>";
    $("kit26").onclick = () => moveTo("kit/" + (ci - 55) + "/" + Math.min(c.kit.units.length, r.j));
  }
  const progress = () => {
    if(review){$("progress26").textContent=review.position;return}
    $("progress26").textContent = (r.optional?c.lessons.slice(begin).filter(item=>cleared(state,v,item)).length:earned(state,v,c)) + " / " + (endPos-begin) + (r.optional?" practice":" complete") + (won() ? "  ·  ✓ Cleared" : "");
  };
  function feedback(text, good = false) {
    if(good)logEvent("feedback","Passed");
    $("challenge26")?.classList.remove("draftResult");
    $("feedback26").textContent = text;
    $("feedback26").className = good ? "good26" : "";
  }
  function assist() {
    if(busy || closed)return;
    logAttempt("solution");
    if (!review && !v.notes[help]) {
      v.notes[help] = 1;
      refresh();
    }
  }
  $("demo26").ontoggle = () => {
    if (c.ai && !r.studio && !r.foundation && (tasks[i].l || tasks[i].lab) && $("demo26")?.open) assist();
  };
  function resetCode(s) {
    ed.dispatch({ changes: { from: 0, to: ed.state.doc.length, insert: s } });
    selectGap();
  }
  function selectGap() {
    const doc = ed.state.doc.toString(),
      gap = doc.indexOf("___");
    ed.dispatch({ selection: gap >= 0 ? { anchor: gap, head: gap + 3 } : { anchor: doc.length } });
    if (!matchMedia("(pointer: coarse)").matches) ed.contentDOM.focus({ preventScroll: true });
  }
  function destroy() {
    ed?.destroy();
    ed = null;
    job?.cancel();
    job = null;
    exampleJob?.cancel();
    practice?.cancel();
    practice=null;
    cssReady?.disconnect();
    exampleJob = null;
  }
  // Worked examples are instruction. Only requesting an actual solution
  // marks an attempt as guided.
  const grid = $("teach26").closest(".grid26");
  let lastGuide;
  function teach(t) {
    // Resuming on a coding step must also restore its teaching example.
    const visible = {...model,tasks};
    const current = prepareGuide(c,r,visible,i);
    const guide = current || (!lastGuide && i ? prepareGuide(c,r,visible,i-1) : null);
    if (!guide) {
      grid.removeAttribute("data-teaching");
      return;
    }
    if(guide===lastGuide){grid.removeAttribute("data-teaching");return}
    lastGuide = guide;
    const root = $("teach26");
    $("overview26").hidden = true;
    $("demo26").hidden = !c.ai || !!r.studio;
    root.hidden = false;
    const variants = [["Original", guide.sample, guide.trace], ...(guide.changes || [])];
    root.innerHTML = '<h1>'+esc(clean(guide.title))+'</h1><p>'+esc(clean(guide.idea))+'</p>'+
      (guide.warmup?'<section class="skillExample26" data-warmup></section>':'')+
      (guide.coach?'<details class="review studioHabit"><summary>How to think about this</summary><p>'+esc(guide.coach)+'</p></details>':'')+
      '<div class="demoBox26"><pre></pre><p aria-live="polite"></p></div>'+
      '<div class="variants26"></div>'+
      (guide.demonstrations||[]).map(([sample,trace])=>
        '<section class="skillExample26"><strong>Try a smaller example</strong><pre>'+esc(sample)+'</pre><p>'+esc(trace)+'</p></section>').join("")+
      (edge?'<p class="projectStars"><b>Three project stars</b> · Pass the checks, finish without opening the solution and predict an edge case after submission. Hints are welcome.</p>':'')+
      '<button type="button" class="primary" id="try26">'+(t.choices?'Try the question':model.mode==='Mini-project'?'Start the project':model.mode==='Debug'?'Debug the program':'Try the activity')+icon("arrow-right")+'</button>';
    if(guide.warmup)showWarmup(root.querySelector("[data-warmup]"),guide.warmup)
    const intro=p===0&&i===0&&["linux","gitops101"].includes(c.id)&&firstStep(c.id)
    if(intro)firstDemo(root.querySelector(".demoBox26"),intro,play)
    orient(root,c,r,library,show)
    if(!r.depth)connectLesson(root,c,r)
    if(r.kind==='Shared'){
      const source=library[u.from],info=document.createElement('details')
      info.className='review'
      const language=tasks.find(t=>t.l)?.l.lang || source.kit?.file || (source.ai?'Offline AI lab':'Operations lab')
      info.innerHTML='<summary>Shared workshop \u00b7 '+esc(language)+'</summary><p>'+esc(source.name)+' \u00b7 '+esc(source.prior||source.desc)+'</p><p>This exercise counts wherever the workshop appears. Completing the original lesson also earns credit here.</p><button type="button" class="subtle">Explore '+esc(source.name)+'</button>'
      info.querySelector('button').onclick=()=>outline(source)
      root.querySelector('.demoBox26').before(info)
    }
    if(guide.excerpt){
      const label=document.createElement("small")
      label.textContent="Excerpt · part of a larger program"
      root.querySelector(".demoBox26").before(label)
    }
    if(guide.decision)controls(root,guide.decision)
    const tabs=root.querySelector(".variants26");
    function select(index) {
      const [,snippet,description]=variants[index];
      const pre=root.querySelector("pre"),note=root.querySelector(".demoBox26 p");
      pre.textContent=snippet || "";
      pre.hidden=!snippet;
      if(guide.simulate)addStepper(root.querySelector(".demoBox26"),snippet);
      note.textContent=clean(description);
      note.hidden=!description;
      [...tabs.children].forEach((b,n)=>b.setAttribute("aria-pressed",n===index));
    }
    if(variants.length>1)variants.forEach(([label],n)=>{
      const button=document.createElement("button");
      button.className="subtle";
      button.textContent=label;
      button.type="button";
      button.onclick=()=>select(n);
      tabs.append(button);
    });
    select(0);
    if(c.id==="html" && r.foundation && guide.sample){
      const example=document.createElement("details");
      example.className="htmlExample26";
      example.innerHTML='<summary>Preview this example</summary><div></div><small role="status"></small>';
      tabs.before(example);
      example.ontoggle=async()=>{
        exampleJob?.cancel();
        if(!example.open || closed || !example.isConnected)return;
        const host=example.querySelector("div");
        const run=exampleJob=executeLesson(host,t.l||{lang:"HTML",view:true},guide.sample,{});
        host.querySelector("iframe").title="Worked example";
        const result=await run.result;
        if(!closed && !result.canceled)example.querySelector("small").textContent=result.error||result.output||"";
      };
    }
    $("try26").onclick=()=>{
      grid.removeAttribute("data-teaching");
      $("steps26").scrollIntoView({block:"nearest"});
    };
    grid.setAttribute("data-teaching","");
    if (grid.hasAttribute("data-panel"))
      document.querySelector("#jumps11 [data-jump11='0']")?.click();
  }
  function paint() {
    destroy();

    busy = false;
    const t = tasks[i];
    logEvent("stage",model.mode+" · "+(i+1));
    const encounter=edge?tasks.map((part,k)=>k===tasks.length-1?{...part,spec:projectSpec(part.spec,edge)}:part):tasks;
    const boss=!!review||model.mode==="Debug"||!!edge||isBoss(c,r);
    play=mountStage(document.querySelector(".grid26>div"),v,r,encounter,i,boss,tone);
    progress();
    $("steps26").innerHTML =
      `<div class="overline">${icon("zap")} ${esc(model.mode)} · ${i + 1} of ${tasks.length}</div><div>${tasks.map((_, n) => '<i class="' + (n < i ? "passed" : n === i ? "here" : "") + '"></i>').join("")}</div>`;
    if(relay)$("steps26").firstElementChild.textContent=model.mode+" · "+review.position;
    $("actions26").innerHTML = "";
    feedback("");
    const host = $("challenge26");
    const live = $("live27");
    $("more26").before(live);
    live.replaceChildren();

    if (!review && c.ai && !r.studio && !r.foundation) {
      $("demo26").querySelector("summary").textContent =
        t.l || t.lab ? "Show a worked solution" : "Review a worked example";
      $("demo26").querySelector("pre").textContent = t.lab || t.l ? t.answer : model.example;
      $("demo26").querySelector("p").textContent = t.why;
    }
    if(!review)teach(t);
    if (t.choices) {
      const [prompt, ...source] = t.prompt.split("\n");
      host.innerHTML =
        "<h2>" +
        promptHTML(prompt) +
        "</h2>" +
        (source.length ? "<pre>" + esc(clean(source.join("\n"))) + "</pre>" : "") +
        (t.tables ? sqlTables(t.spec) : "") +
        '<div class="options26'+(t.tables?" sqlChoices":"")+'">' +
        t.choices
          .map(
            (a, n) =>
              '<button class="subtle" data-choice26="' +
              n +
              '"><b>' +
              String.fromCharCode(65 + n) +
              "</b><span>" +
              (t.tables ? gridHTML(t.tables[a]) : t.codeChoices ? "<code>" + esc(a) + "</code>" : esc(a)) +
              "</span></button>",
          )
          .join("") +
        "</div>";
      host.querySelectorAll("button").forEach(
        (b) =>
          (b.onclick = () => {
            if (busy) return;
            if (t.choices[+b.dataset.choice26] === t.answer) {
              b.classList.add("right26");
              pass(t);
            } else {
              host.querySelectorAll(".wrong26").forEach(option=>option.classList.remove("wrong26"));
              b.classList.add("wrong26");
              const chosen = t.choices[+b.dataset.choice26];
              logEvent("error","Choice");
              play.error("choice");
              const attempt=logAttempt("wrong");
              feedback(clean(choiceHint(t,chosen))+(!review && attempt.misses>=2?"\nSaved for practice in Repair Dock.":""));
              if (narrow.matches) $("feedback26").scrollIntoView({block:"nearest"});
              tone(230, 0.08);
            }
          }),
      );
    } else {
      const expected = t.target ??
        t.spec?.output ??
        previewCases(t);
      const hint = t.customHint ? esc(t.customHint) : t.columns===3 ? "Use three numbers per line. Spaces and commas both work." : t.field ? "Use one pair of numbers per line. Spaces and commas both work." : t.lab
        ? "Offline lab · " +
          (t.file === "prompt.md" || t.file === "SKILL.md"
            ? "Structure checks only. Review the meaning yourself."
            : "Change the input and check the live preview.")
        : t.l
          ? hasInputs(t) ? "Try draft runs one example. Check all scenarios tests your program on the original inputs."
            : t.spec.webTest?.bugs ? "Run your tests against the working implementation and every listed fault."
            : t.spec.mode==="schema" ? "SQLite will try valid and invalid records in a fresh temporary database."
            : t.spec.fieldLab || t.spec.ops ? "Try draft runs the selected scenario. Check all scenarios compares the behaviour of your submission across all inputs."
            : t.spec.git ? "Check repository runs your editor commands from scratch in three repositories. Match the requested history, messages, files and inspections."
            : t.spec.shell ? "Check script starts fresh on three sets of files. Output, errors, status, folders and file changes all count."
            : c.id==="sql" && t.l.lang==="SQL" && ["change","query"].includes(t.spec.mode) ? "Try SQL uses a fresh copy of the starting tables. It costs no attempts. Check SQL tests your solution on multiple datasets."
            : t.l.lang==="SQL" ? (t.spec.change?"This temporary database resets on every run. The lab shows the table automatically.":"Inspect the starting tables above. Run your query to compare rows across datasets.")
            : t.spec.css ? "Try CSS to compare your draft with the target at three widths without spending an attempt."
            : t.spec.html ? "Try HTML to test your links and controls without spending an attempt. Check HTML also checks structure and accessibility."
            : t.spec.crewAssignment ? "Keep print available for the next step. Spaces around = are optional."
            : t.spec.capacity ? "The last check changes the limit to 12. Use your named constant so the calculation adapts."
            : t.spec.stdin ? "Try your own replies or run all "+t.spec.stdin.length+" checks to complete this lesson."
            : t.spec.inputs ? "C# practice subset · The input changes between tests. Use the supplied variable." : t.application ? "Try your own solution. Run it to see what happens." : "Run your solution against the lesson checks."
          : "Guided repair · Checks the supplied file structure without running a compiler. Keep its names and change only the faulty operations.";
      const repairs = t.repair ? '<details class="review"><summary>Repair brief</summary>' +
        t.repair.units.filter(x=>t.start.split("\n")[x.line-1]!==t.answer.split("\n")[x.line-1])
          .map(x=>'<p>Line '+x.line+' · '+esc(x.lesson)+'</p>').join("") + '</details>' : "";
      host.innerHTML = `<h2>${esc(clean(t.caption))}</h2>${t.nextStep?'<div class="studioPlan"><strong>First step</strong><p>'+esc(t.nextStep)+'</p><strong>Your task</strong></div>':''}<p class="${r.foundation?.series||t.spec?.workshopId||t.spec?.fieldLab||t.lab?'fieldInstructions':''}">${esc(clean(t.lab ? t.source : t.topic))}</p>${repairs}${expected != null ? "<pre>Target  ·  " + esc(expected) + "</pre>" : ""}
    <div id="tune27"></div><div class="bar26"><span>${esc(t.file || t.l?.lang || "Repair")}</span><span id="pos26"></span></div>
    <div id="editor26"></div><p class="note26">${hint}</p>
    <div class="tools26"><button class="subtle" id="reset26">${icon("rotate-ccw")} Reset</button><button class="subtle" id="nudge26" aria-controls="hintText26">Byte’s Nudge</button><button class="subtle" id="hint26" aria-controls="hintText26">Spotlight</button><button id="check26" class="primary">${icon("play")} ${t.l ? "Run code" : "Check answer"}</button></div>
    <div id="hintText26" aria-live="polite"></div><div id="previewPane"></div><pre hidden id="result26"></pre><button id="replay26" class="link" hidden></button>`;
      if(t.requirements){
        const list=document.createElement("ul")
        for(const requirement of t.requirements){
          const item=document.createElement("li")
          item.textContent=requirement
          list.append(item)
        }
        host.querySelector(".bar26").before(list)
      }
      const draftKind=c.id==="sql" && t.l?.lang==="SQL" && ["change","query"].includes(t.spec.mode) ? "SQL" :
        (c.id==="html"||c.id==="css") && t.l?.view ? t.l.lang : null
      if(draftKind){
        const button=document.createElement("button")
        button.className="subtle"
        button.id="tryDraft26"
        button.textContent="Try "+draftKind
        button.onclick=()=>run(true)
        $("check26").before(button)
        $("check26").textContent="Check "+draftKind
        if(t.sqlExperiment){
          const panel=document.createElement("details")
          panel.className="review"
          panel.innerHTML="<summary>"+esc(t.sqlExperiment.title)+"</summary><p>"+esc(t.sqlExperiment.intro)+"</p><pre>"+esc(t.sqlExperiment.code)+"</pre><p>"+esc(t.sqlExperiment.tryNext)+"</p>"
          host.querySelector(".bar26").before(panel)
        }
      }
      if(t.spec?.browserLab){
        const panel=document.createElement("details")
        panel.className="review"
        panel.open=true
        const lab=t.spec.browserLab
        panel.innerHTML="<summary>Starting page</summary><pre>"+esc(t.l.fixture)+"</pre>"+
          (lab.module?"<b>tools.js</b><pre>"+esc(lab.module)+"</pre>":"")
        host.querySelector(".bar26").before(panel)
        const tryPage=document.createElement("button")
        tryPage.className="subtle"
        tryPage.textContent="Try page"
        tryPage.onclick=()=>run(true)
        $("check26").before(tryPage)
        $("check26").textContent="Check page"
      }
      if(t.reproduce){
        const note=document.createElement("p");
        note.className="note26";
        note.textContent="Run the starter unchanged to reproduce the failure without spending an attempt. Compare the first failed check with your prediction, then repair the draft.";
        host.querySelector(".bar26").before(note);
      }
      if(hasInputs(t)||t.spec?.fieldLab||t.spec?.ops){
        practice=(hasInputs(t)?inputPanel:t.spec.fieldLab?fieldPanel:operationsPanel)(t,()=>ed.state.doc.toString(),()=>busy);
        host.querySelector(".bar26").before(practice.box);
        $("check26").textContent="Check all scenarios";
      }
      if(t.spec?.git||t.spec?.shell){
        practice=(t.spec.git?gitTerminal:terminal)(t.spec.git||t.spec.shell,resetCode,()=>busy);
        host.querySelector(".bar26").before(practice.box);
        $("check26").textContent=t.spec.git?"Check repository":"Check script";
      }
      if(t.spec?.css){
        const pane=$("previewPane");
        cssReady=new ResizeObserver(()=>{
          if(closed || job || !host.clientWidth)return;
          cssReady.disconnect();
          job=executeLesson(pane,t.l,"",{...t.spec,preview:true});
        });
        cssReady.observe(host);
      }
      if(t.l?.lang==="SQL")host.querySelector(".bar26").insertAdjacentHTML("beforebegin",sqlTables(t.spec));
      else if(t.context){
        const info=document.createElement("details")
        info.className="review"
        info.innerHTML="<summary>"+esc(t.context[0])+"</summary><pre>"+esc(t.context[1])+"</pre>"
        host.querySelector(".bar26").before(info)
      }
      const customTrial=trialFor(t);
      if(t.spec?.stdin || customTrial){
        const [lines, expected]=customTrial ? [customTrial.lines] : t.spec.stdin[0];
        if(!customTrial){
          const sample=document.createElement("div");
          sample.className="sample26";
          sample.innerHTML='<div><strong>Example input</strong><pre>'+esc(lines.join("\n"))+'</pre></div>'+
            '<div><strong>Expected output</strong><pre>'+esc(expected)+'</pre></div>';
          host.querySelector(".bar26").before(sample);
        }
        const trial=document.createElement("details");
        trial.className="trial26";
        trial.innerHTML='<summary>Try my input</summary><label for="replies26">'+(customTrial ? esc(customTrial.label) : "One reply per line · "+lines.length+" per run")+'</label>'+
          '<textarea id="replies26" spellcheck="false" maxlength="2000" rows="'+Math.max(2,lines.length)+'"></textarea>'+
          '<button type="button" class="subtle" id="trial26">Run with my input</button>';
        host.querySelector(".tools26").before(trial);
        $("replies26").value=lines.join("\n");
        $("trial26").onclick=()=>run(true);
        $("replies26").oninput=()=>{
          if(!busy){feedback(""); $("result26").hidden=true; $("replay26").hidden=true;}
        };
      }
      if(t.spec?.inputs){
        const setup=document.createElement("div");
        setup.className="input11";
        setup.innerHTML="<small>Given by the lab · "+t.spec.inputs.length+" test cases</small>"+esc(t.spec.inputs[0][0]);
        host.querySelector(".bar26").before(setup);
      }
      host.querySelector(".bar26").insertAdjacentHTML("beforebegin",goalPeek(t.caption||r.title,esc(t.topic||t.prompt||model.lead)));
      const lang=t.l?.lang || (t.repair ? langFile(t.file) : "Text");
      ed = editor(
        lang,
        work(i),
        (s) => {
          if (busy && !job) return;
          play.edited();
          if (t.lab) showLive(t, s);
          practice?.changed?.();
          if (s.length > 16000) {
            feedback(
              "Draft too long to save. Shorten it to 16,000 characters or fewer. Your previous draft is still saved.",
            );
            return;
          }
          if(!busy)$("challenge26").classList.add("draftResult");
          if(review)return;
          if (s === t.start) delete v.drafts[ids[i]];
          else v.drafts[ids[i]] = s;
          saveDraft();
        },
        run,
        $("editor26"),
        $("pos26"),
        lessonFocus,
      );
      if (t.lab) {
        placePreview();
        labControls(
          t,
          () => ed.state.doc.toString(),
          resetCode,
          () => busy,
        );
      }
      selectGap();
      toys({host:$("editor26"),ed,lang,answer:t.answer,replace:resetCode,play,early:p<80&&!review,reduce,spec:t.spec})
      $("hint26").title=relay ? "Using help marks this relay attempt as supported." : review ? "Using help schedules another review tomorrow." : "Help yourself! You keep all your XP.";
      $("check26").onclick = () => run();
      $("reset26").onclick = () => {
        if (!busy) {
          resetCode(t.start);
          if(practice){practice.clear();$("previewPane").replaceChildren();}
          feedback("Starting text restored.");
        }
      };
      const hintLabel=relay?"Hint · Supported":review?"Hint · Review tomorrow":"Spotlight"
      $("hint26").textContent=hintLabel
      let hints = 0
      $("nudge26").onclick=()=>{
        if(busy)return
        $("hintText26").textContent=nudgeFor(t)
        if(hints===2)hints=0
        $("hint26").textContent=hints?"Co-op Fix":hintLabel
      }
      $("hint26").onclick = () => {
        if(busy)return
        hints = (hints + 1) % 3;
        if (hints === 1) logAttempt("hint");
        if (hints === 2) {
          assist();
          if(t.l&&typeof t.answer==="string")spotlight(ed,t.answer,true);
        }
        $("hintText26").innerHTML =
          hints === 2
            ? "<details><summary>Finish the blank · see one solution</summary><pre>" + esc((t.spec?.inputs?t.spec.inputs[0][0]+"\n":"")+t.answer) + "</pre></details>"
            : hints === 1
              ? "<p>Line "+spotlight(ed,String(t.answer))+" · " + esc(clean(stepHint(t,model.lead))) + "</p><pre>"+esc(t.guide?.sample||model.example)+"</pre>"
              : "";
        if(hints===1&&t.scaffold){
          $("hintText26").insertAdjacentHTML("beforeend","<p>Partial example · This draft still fails a check. Use it to plan the missing step.</p><pre>"+esc(t.scaffold)+"</pre>");
        }
        $("hint26").textContent = [hintLabel, "Co-op Fix", "Hide solution"][hints];
      };
    }
  }
  function trialFor(t){
    if((!r.foundation && !t.experiment) || !t.spec)return;
    if(t.l?.lang==="Python")return pythonTrial(t.spec);
    if(t.l?.lang==="JavaScript")return javascriptTrial(t.spec,t.experiment);
  }
  async function run(trial = false) {
    haptic("run");
    if (closed || busy || !ed || $("modal").open) return;
    $("challenge26").classList.remove("draftResult");
    logEvent("run",model.mode+" · "+(i+1));
    const t = tasks[i],
      src = ed.state.doc.toString();
    if(t.file==="Prediction.txt"&&!src.trim())return feedback("Enter your guess before checking it.");
    const trialButton = $("trial26");
    const draftButton = $("tryDraft26");
    const preview = trial === true && (!!trialButton || !!draftButton || !!t.spec?.browserLab);
    let spec=t.spec, program=src;
    if(preview && draftButton && t.l.view)spec=t.spec.css ? {css:t.spec.css,practice:true} : {};
    else if(preview&&(draftButton||t.spec.browserLab))spec={...spec,preview:true};
    else if(preview){
      const lines=$("replies26").value.split("\n");
      if(spec.stdin)spec={previewInput:lines};
      else {
        try { program=trialFor(t).program(src,lines,true); }
        catch(e){ return feedback(e.message); }
        spec={};
      }
    }
    if(!preview && edge && i===tasks.length-1) spec=projectSpec(spec,edge);
    if (src.length > 16000)
      return feedback("Shorten the draft to 16,000 characters or fewer before checking it.");
    let error = "", binding, result;
    if (src.includes("___") && t.start.includes("___") && src === t.start) {
      logEvent("error","Unfilled placeholder");
      feedback("The blank is a placeholder. Replace ___ with your idea, then try again.");
      return;
    }
    if (t.lab) {
      const evaluation = t.evaluate(src);
      if (!evaluation.ok) error = evaluation.error;
    } else if (!t.l) {
      const line = audit(src, t.repair);
      if (line) {
        const fault = t.repair.units.find(x=>x.line===line);
        error = "Line "+line+" · "+(fault ? fault.lesson : "Keep the supplied structure on this line. Use Reset to restore the original file.");
      }
    } else {
      busy = true;
      $("check26").disabled = true;
      if(draftButton)draftButton.disabled=true;
      if(trialButton)trialButton.disabled=$("replies26").disabled=true;
      feedback(preview ? "Trying your input…" : "Running lesson checks…");
      job?.cancel();
      try {
        job = executeLesson($("previewPane"), t.l, program, spec);
        const res = await job.result;
        if (closed) return;
        result=res
        error = res.error || "";
        if(t.spec.fieldLab)fieldResult($("previewPane"),res,t.spec.fieldLab);
        if(t.spec.ops)operationsResult($("previewPane"),res);
        if(t.spec.git)gitResult($("previewPane"),res);
        if(t.spec.shell)shellResult($("previewPane"),res,spec.shell);
        if(t.l.lang==="SQL")$("previewPane").innerHTML=sqlResult(res);
        binding = res.binding;
        if(t.l.view && error==='The page did not pass the check yet.'&&t.guide?.trace)error+=' '+t.guide.trace;
        if (error && t.application) {
          if (relay && t.spec.probes && /previewPair/.test(error))
            error+="\nCheck previewPair(n, m). Use the first proposal as the starting point for the second, then check that a separate read still gives the original value.";
          else if (c.id==="sql" && /no such (table|column)/i.test(error))
            error+="\nOpen Starting tables and check the names. Use single quotes around a text value.";
          else if(c.id==="sql" && /syntax error|incomplete input/i.test(error))
            error+="\nCheck commas, closing quotes and parentheses. Separate statements with a semicolon.";
          else if (c.id==="py" && p===1 && /NameError|SyntaxError|ParseError/.test(error)) {
            error = /NameError/.test(error)
              ? "NameError · Without quotes, Python looks for a name you have already defined. Put matching quotes around the message inside print()."
              : "SyntaxError · Check that the message has a quote at each end and the call ends with a closing parenthesis.";
          } else if (c.id==="py" && p===8 && /SyntaxError|ParseError|bad input|Unexpected token|EOF|incomplete input/.test(error)) {
            const open = src.indexOf("("), close=src.lastIndexOf(")");
            error = "SyntaxError · " + (open>=0 && close<open ?
              "The call starts with ( but does not finish. Close the message with its matching quote, then put ) after it." :
              "Check the two pairs. Match the quotes around the message and the parentheses around the argument.");
          } else if (t.spec.loader && /Offline/.test(error))
            error += "\nThe local request failed. Check where you await it and what your catch block returns.";
          else if (c.id==="js" && /SyntaxError:.*JSON/i.test(error))
            error += "\nCheck whether malformed data reached JSON.parse outside the error handler.";
          else if (/SyntaxError|ParseError|bad input|Unexpected token/.test(error))
            error += "\nCheck the assignment sign, matching quotes and parentheses.";
          else if (/NameError|is not defined/.test(error))
            error += t.spec.crewInput ? "\nYour starting count is called "+t.spec.crewInput+". Use that name exactly as you defined it." :
              "\nDefine a name before reading it. Check for a leftover ___ or a spelling change.";
          else if (c.id==="js" && t.spec.stdin && /Expected/.test(error))
            error += p>=10 ? "\nCompare each line with the expected output. Keep labels as text and convert numeric replies before calculating." :
              p===6 ? "\nUse the same reply in both messages. Check the labels and spaces." :
              "\nCheck the order of your replies. prompt() gives you text. Convert points with Number before adding.";
          else if (c.id==="js" && (t.spec.rows || t.spec.loader) && /Got no value/.test(error))
            error += "\nCheck what the function returns. A console message alone leaves the caller with undefined.";
          else if (r.foundation && /KeyError/.test(error)) error += "\nCheck whether this key has been stored yet. Look at the first occurrence as well as later ones.";
          else if (r.foundation && /AssertionError/.test(error)) error += "\nWhich input caused the assertion to fail? Check the expected result at the boundary.";
          else if (r.foundation && /IndexError/.test(error)) error += "\nIs the list empty? Check its length before reading an item.";
          else if (c.id==="py" && t.spec.stdin && /TypeError/.test(error)) error += "\nEach reply starts as text. Use int() for whole numbers before doing arithmetic.";
          else if (c.id==="py" && t.spec.stdin && /ValueError/.test(error)) error += "\nCheck which line you are converting. A whole number can contain digits and a leading sign.";
          else if (r.foundation && t.spec.rows && /Got None/.test(error)) error += "\nCheck that your function returns a value on every path. Printing alone leaves the caller with None.";
          else if (t.spec.crewInput && /TypeError/.test(error)) error += "\nYou have a number. To add two people, use the number 2 without quotes.";
        }
        const output = res.output || (res.grid && t.l.lang!=="SQL" ? JSON.stringify(res.grid) : "");
        if(preview)$("replay26").hidden=true;
        else offerReplay($("replay26"),open,t.l,src,t.spec,res);
        $("result26").textContent = output;
        $("result26").hidden = !output;
      } catch (e) {
        error = String(e);
      }
      if (closed) return;
      busy = false;
      $("check26").disabled = false;
      if(draftButton)draftButton.disabled=false;
      if(trialButton)trialButton.disabled=$("replies26").disabled=false;
      if (src !== ed.state.doc.toString())
        return feedback("Your code changed during the run. Check the new version.");
    }
    error ||= play.fault(src);
    if (preview) {
      if(error){logEvent("error","Trial");play.error(error,result,src);}
      else play.win($("result26").textContent,result,src,true);
      const remix=!review&&!error&&t.start?.trim()&&src.trim()&&src.trim()!==t.start.trim()
        && !edge && explore(v.rewards,r.creditKey||key);
      const bonus=remix?"Explorer Bonus · +5 XP! ":"";
      if(remix)refresh();
      if(draftButton){
        feedback(error || bonus+"Practice only. Review the result below. Choose Check "+t.l.lang+" to submit your solution.")
        if(narrow.matches)$("feedback26").scrollIntoView({block:"nearest"})
        return
      }
      const badge=!relay && !t.spec.browserLab && !error && unlock(v.rewards,"input");
      if(badge) refresh();
      feedback(error || bonus+(t.spec.browserLab?"Try the page below. Choose Check page when you are ready.":(badge?badge+"\n":"")+($("result26").hidden ? "No output. " : "")+"Practice run only. Choose Run code to check all cases."));
      if (narrow.matches) $("feedback26").scrollIntoView({block:"nearest"});
      return;
    }
    if (error) {
      logEvent("error","Workshop check");
      play.error(error,result,src);
      if(t.reproduce&&src===t.start){
        feedback("Aha! We caught the bug. Now let’s patch it.\n"+error);
        if(narrow.matches)$("feedback26").scrollIntoView({block:"nearest"});
        return;
      }
      const attempt=logAttempt(t.file==="Prediction.txt"?"wrong":"error");
      tone(230, 0.08);
      const dock=!review&&attempt.misses>=2?"\nSaved for practice in Repair Dock.":""
      if(t.l&&result&&!t.lab){
        feedback("")
        const detail=error.split("\n")
        const fallback=detail.length>1&&detail.at(-1).length>15?detail.at(-1):error
        feedbackCoach({l:t.l,step:2,ed,res:result,code:src,spec,fallback,target:$("feedback26")})
        if(dock)$("feedback26").append(dock)
      }else feedback(error+dock)
      if (narrow.matches) $("feedback26").scrollIntoView({block:"nearest"});
      return;
    }
    if (binding === "print" && t.spec?.crewAssignment) {
      logAttempt("error");
      feedback("You stored 3 successfully. This name hides Python’s print function, which you need next. Choose a different name so you can still call print().");
      return;
    }
    if (!review && binding && t.spec?.crewAssignment) {
      if (v.drafts[nameKey] !== binding) delete v.drafts[ids[2]];
      v.drafts[nameKey] = binding;
      tasks[2] = crewArrival(binding);
    }
    if (!review) {
      if (src === t.answer) delete v.drafts[ids[i]];
      else v.drafts[ids[i]] = src;
    }
    pass(t,result);
  }
  function pass(t,result) {
    logEvent("complete",model.mode+" · "+(i+1));
    busy = true;
    play.win($("result26")?.textContent,result,ed?.state.doc.toString());
    tone(705, 0.12);
    if (ed) {
      $("tune27")
        .querySelectorAll("button")
        .forEach((b) => (b.disabled = true));
      if(t.spec?.stdin)$("trial26").disabled=$("replies26").disabled=true;
      $("hint26").disabled = $("nudge26").disabled = true;
      if(ed.contentDOM.tagName==="TEXTAREA")ed.contentDOM.readOnly=true;
      else ed.contentDOM.setAttribute("contenteditable", "false");
      $("check26").disabled = true;
      $("reset26").disabled = true;
      $("challenge26").querySelectorAll(".toys button").forEach(b=>b.disabled=true);
    }
    const hadChain=v.rewards.badges.chain;
    const record=logAttempt("pass");
    if(relay){
      const result=relay.helped?"Solved with help":relay.errors?"Debugged without help":"Solved without help";
      feedback(result+" · Checks passed. Use your solution to predict the next result.",true);
      relayPrediction($("actions26"),review,esc,review.trace?ed.state.doc.toString():"");
      return;
    }
    if(review){
      if(review.last)v.rewards.badges.rescue=true;
      finishReview(record,independent);
      const reward=reviewReward(v.rewards);
      const notice=levelNotice(refresh(),reward);
      const message=record.level===4?"Skill repaired. All four reviews complete.":
        (independent?"Independent recall":"Completed with support")+" · Review again in "+[1,1,3,7][record.level]+(record.level<2?" day.":" days.");
      feedback(message+(reward?" · +15 XP for daily recall":"")+(notice?"\n"+notice:"")+"\n"+clean(t.why),true);
      const end=$("actions26");
      end.innerHTML='<button class="primary" id="continue26">'+(review.last?"Finish review":"Next review")+'</button>';
      $("continue26").onclick=review.next;
      end.scrollIntoView({block:"nearest"});
      return;
    }
    let gain=0, completion;
    const final = i === tasks.length - 1,
      first = !won();

    if (final) {
      if(edge&&["py","js"].includes(c.id)&&r.j<2){
        const message=result?.observations?.[0]?.value||result?.output;
        if(message)v.deployed["pier"+r.j]=message.slice(0,100);
      }
      if(edge) v.deployed["chapter_"+key]=ed?.state.doc.toString() ?? saved(i) ?? t.answer;
      if(first){
        const creditKey=r.creditKey||key;
        const info={
          project:!!edge,
          guided:!!v.notes[help] || ids.some(id=>v.learning[id]?.solutions),
          blank:tasks.some(task=>task.l && task.start===""),
          debug:model.mode==="Debug" || tasks.some(task=>task.repair)
        };
        awardWorkshop(v,creditKey,r.kind==="Studio anchor"?15:10);
        gain=workshopBonus(v,creditKey,info);
        completion=finishLesson(c,r,state,v,info);
        if(!edge && (info.debug || info.blank))
          completion.notes.unshift(info.debug?"Includes 10 XP for debugging":"Includes 10 XP for starting from scratch");
      }
      delete v.notes[stage];
      if (v.notes[help] && first) v.notes["guided_" + key] = 1;
      else if (!first && !v.notes[help]) delete v.notes["guided_" + key];
      delete v.notes[help];
    } else v.notes[stage] = i + 1;
    const notice=levelNotice(refresh(),gain);
    progress();
    document.querySelectorAll("#steps26 i")[i].className = "passed";
    feedback(
      (final
        ? (first
            ? "Lesson clear  ·  +" + gain + " XP"
            : "Practice complete") + (v.notes["guided_" + key] ? "  ·  Guided" : "")
        : "Check passed") +
        (first ? " · "+resultLabel(record) : "") +
        (first && record.due?" · Saved for review":"") +
        "\n" +
        (t.spec?.crewAssignment ? "You can now reuse "+v.drafts[nameKey]+" whenever the crew changes." :
          t.spec?.inputs ? "Your code passed all "+t.spec.inputs.length+" inputs.\n"+t.spec.inputs.map(([line,out])=>line+" → "+(out||"No output").replaceAll("\n"," then ")).join("\n") :
          t.spec?.crewInput ? "Your calculation worked for all three starting crews, including an empty boat." : clean(t.why)),
      true,
    );
    if(notice) $("feedback26").append("\n"+notice);
    if(!hadChain && v.rewards.badges.chain) $("feedback26").append("\nBadge earned · 10 first tries in a row.");
    if(completion?.notes.length) $("feedback26").append("\n"+completion.notes.join("\n"));
    const end = $("actions26");
    end.innerHTML =
      '<button class="primary" id="continue26">' +
      (!final ? "Continue" : gate>=0 ? "Start capstone "+(gate+1) : p === endPos-1 ? "Course review" : "Next lesson") +
      icon("arrow-right") +
      "</button>";
    $("continue26").onclick = () => {
      if (!final) {
        i++;
        $("demo26").open = false;
        paint();
        if (innerWidth < 910) {
          const target=grid.hasAttribute("data-teaching") ? $("teach26") : $("steps26");
          if(target.offsetHeight)target.scrollIntoView({ block: "start" });
        }
        return;
      }
      if (gate>=0)return buildRoom(ci,gate);
      if (p < endPos-1) {
        let next=p+1;
        while(next<endPos-1&&c.lessons[next].creditKey&&cleared(state,v,c.lessons[next]))next++;
        show(ci, next);
      }
      else outline(c,!!r.optional);
    };
    if (final) {
      end.insertAdjacentHTML(
        "beforeend",
        '<button class="subtle" id="export26">' + icon("download") + (t.l?.science==="blender"?" Export to run in Blender":" Export work")+"</button>",
      );
      $("export26").onclick = exportWork;
      if(edge)islandLink(end,c,r,v,moveTo);
      if(edge && v.rewards.stars[key]) edgeCard(end,v,key,edge,refresh,esc);
      if(completion)showPrize(completion,tone,reduce);
      if(completion?.rows) chapterCard(end,c,completion.rows,v,send,open,esc);
    }
    if (end.getBoundingClientRect().bottom > innerHeight - 75) end.scrollIntoView({ block: "nearest" });
  }
  paint();

  narrow.addEventListener("change", placePreview);
  return () => {
    closed = true;
    narrow.removeEventListener("change", placePreview);
    destroy();
  };
}
