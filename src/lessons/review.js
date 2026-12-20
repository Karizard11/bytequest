import {dueTasks} from "../state/learning";
import {library, plan, question} from "../curriculum/catalogue";
import {crewArrival} from "../../application";

// Reconstruct a fresh exercise from the course. A review never loads a learner's
// answer, modifies the lesson in progress or moves the course resume pointer.
function stageTask(lesson, step) {
  if (step === 0) {
    const prompt = lesson.view ? "What will this example show or do?" : "Predict the result.";
    return {...question(prompt+"\n"+lesson.example,lesson.options[0],lesson.options.slice(1),lesson.because),
      codeChoices:true};
  }
  const practice = step === 1;
  const spec = practice ? lesson.practice : lesson.test;
  return {
    l:lesson, spec,
    caption: (practice?"Practice":"Mission")+" · "+lesson.title,
    topic: practice ? "Replace "+JSON.stringify(lesson.old)+" with "+JSON.stringify(lesson.change)+" in the example." : lesson.goal,
    start:practice ? lesson.example : lesson.start,
    answer:practice ? lesson.trial : lesson.answer,
    hint:spec.hint || lesson.read.split("|")[0],
    why:practice ? lesson.changed || lesson.because : lesson.contrast || lesson.why
  };
}

let byKey;
export function resolveReview(id,v) {
  if (!byKey) {
    byKey = new Map();
    for (const c of library) for (const r of c.lessons) byKey.set(r.key,{c,r});
  }
  const [key,revision,index] = id.split(":");
  const location = byKey.get(key);
  if (!location) return;
  const {c,r} = location;
  let task;
  if (r.kind === "Existing") {
    if (revision!=="stage" || +index>2) return;
    if (+index===0 && new Set(c.base.lessons[r.old].options).size<2) return;
    task = stageTask(c.base.lessons[r.old],+index);
  } else {
    const model = plan(c.ci,r.p);
    if ((model.revision || "") !== revision) return;
    task = model.tasks[index];
    if (!task) return;
    if (task.spec?.crewInput && v.drafts[key+"_binding"]) task = crewArrival(v.drafts[key+"_binding"]);
  }
  const row = v.learning[id];
  const reason = !row.first && !row.misses && !row.hints && !row.solutions ? "You watched the example run" : row.solutions ? "You opened the solution" : row.hints ? "You used a hint" : "An earlier attempt missed a check";
  const lead = (row.level ? "Time for another recall" : reason)+". Try again from the start. Your original score stays the same. Earn 15 XP for your first rescue each day.";
  return {id,ci:c.ci,p:r.p,course:c.name,title:r.title,model:{lead,mode:"Repair Dock",tasks:[task]}};
}

export function repairSession(v,now=Date.now()) {
  const items = [];
  for (const [id] of dueTasks(v,now)) {
    const exercise=resolveReview(id,v);
    if (exercise) items.push(exercise);
    if (items.length===3) break;
  }
  return items;
}

export function dockSummary(v,items,esc) {
  const records = Object.values(v.learning).filter(row=>row.credit);
  if (!records.length && !items.length && !Object.values(v.learning).some(row=>row.due)) return "";
  const independent = records.filter(row=>row.first && row.credit===10).length;
  const next = Object.values(v.learning).reduce((date,row)=>Math.min(date,row.due||Infinity),Infinity);
  const status = items.length ? items[0].course+" · "+items[0].title :
    Number.isFinite(next) ? "Next review · "+new Date(next).toLocaleDateString(undefined,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}) :
    "All caught up";
  return '<section id="repairDock" aria-labelledby="dockTitle">'+
    '<div><h2 id="dockTitle">Repair Dock</h2><p>'+esc(status)+'</p>'+
    '<small>'+(records.length ? independent+' of '+records.length+' solved on the first try without help' : 'Practise an unfinished task in a fresh editor')+'</small></div>'+
    '<button class="subtle" id="repairBlitz">Bug Blitz</button>'+
    (items.length ? '<button id="startReview" class="subtle">Storm alert! Squash '+items.length+(items.length===1?' glitch':' glitches')+' →</button>' : "")+
    '</section>';
}
