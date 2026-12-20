// Conversions belong at the save boundary. Never use a release number to
// select gameplay, rewards or the lesson shown to a current player.
import {taskId} from "./lesson-keys";
import {plan,studyTasks} from "../curriculum/catalogue";

export function migrateWallet(v,raw){
  if(raw.rewards?.sparks===undefined){
    const crystals=raw.rewards?.crystals;
    if(Number.isInteger(crystals)&&crystals>0&&crystals<=10000000)v.rewards.sparks=crystals;
    if(v.deployed.story10){
      try {
        const coins=JSON.parse(v.deployed.story10)?.credits;
        if(Number.isInteger(coins)&&coins>0&&coins<=99999)v.rewards.sparks+=coins;
      } catch { /* Ignore an unreadable island inside an otherwise valid save. */ }
    }
    if(v.notes.music10)v.rewards.collection.music=true;
  }
  delete v.notes.music10;
}

// The old catalogue put optional practice before the final review. Advanced
// work was inserted just before that review. Only saved addresses need moving.
function movedPosition(course,p){
  if(course?.extensionStart==null || p<course.extensionStart)return p;
  const review=course.extensionStart+course.lessons.length-course.mainCount;
  if(p===review)return course.mainCount-1;
  return p<review ? course.mainCount+p-course.extensionStart : p;
}

export function migrateRoutes(v,library){
  if(v.notes.curriculum13)return;
  for(const key of Object.keys(v.notes)){
    const match=/^recent26_(\d+)$/.exec(key);
    if(match && v.notes[key])v.notes[key]=1+movedPosition(library[match[1]],v.notes[key]-1);
  }
  v.links=v.links.map(link=>link.replace(/^study26\/(\d+)\/(\d+)$/,
    (_,id,p)=>"study26/"+id+"/"+movedPosition(library[id],+p)));
  v.notes.curriculum13=1;
}

// Previously the editor named drafts by the exercise layout and the visible
// step. Match only that exact layout so a superseded answer stays archived.
function hadSequence(c,r){
  const spec=r.foundation?.task?.spec;
  const lab=spec?.fieldLab;
  return spec?.fields || spec?.webTest?.entry || lab?.reportKeys || spec?.reportFields ||
    (lab?.entry && lab.entry!=="solve") || (c.ai && lab?.kind==="script") ||
    c.id==="studio14" || (c.id==="studio1" && r.p>=50) ||
    (c.ci===0 && [3,8,41,43].includes(r.p)) || (c.ci===1 && r.p>=13 && r.p<=31) ||
    (c.ci===36 && r.p===3);
}

function migrateDrafts(state,v,library){
  const entries=Object.keys(v.drafts).filter(k=>/_(app|s|rover)\d+$/.test(k));
  if(!entries.length)return;
  // Index only possible stems of drafts actually present. No need to construct
  // tens of thousands of plans to import a handful of unfinished exercises.
  const stems=new Set();
  for(const entry of entries){
    const stem=entry.replace(/(_sequence)?_(app|s|rover)\d+$/,"");
    for(let n=stem.length;n>=Math.max(1,stem.length-40);n--)stems.add(stem.slice(0,n));
  }
  for(const c of library){
    if(c.visual)continue;
    for(const r of c.lessons){
      if(!stems.has(r.key))continue;
      const model=plan(c.ci,r.p);
      if(!model.tasks)continue;
      const prefix=r.key+(model.revision||"")+(hadSequence(c,r)?"_sequence":"");
      const tasks=studyTasks(model,state,v.notes,r.key);
      tasks.forEach((t,n)=>{
        const suffix=t.application && c.id==="rust" ? "_rover" : t.application||t.linked||t.repair ? "_app" : "_s";
        const from=prefix+suffix+n;
        if(v.drafts[from]===undefined)return;
        const to=taskId(r.key,model.revision,model.tasks.indexOf(t));
        if(v.drafts[to]!==undefined)return;
        v.drafts[to]=v.drafts[from];
        delete v.drafts[from];
      });
    }
  }
}

export function migrateProgress(state,v,library,cleared){
 migrateDrafts(state,v,library);
 migrateRoutes(v,library);
 if(!v.notes.notebook){
  const cards=new Set(v.rewards.collection.cards)
  const chapters=new Set(v.rewards.collection.chapters)
  if(Object.keys(v.wins).length || Object.keys(state.marks).length){
   for(const course of library){
    const progress=new Map()
    for(const item of course.lessons){
     if(!cleared(state,v,item))continue
     cards.add(item.creditKey||item.key)
     if(item.p>=course.coreCount)continue
     const count=(progress.get(item.j)||0)+1
     progress.set(item.j,count)
     if(count===10)chapters.add(course.ci+'_'+item.j)
    }
   }
  }
  v.rewards.collection.cards=[...cards]
  v.rewards.collection.chapters=[...chapters]
 }
 delete v.notes.curriculum13
 delete v.notes.notebook
}
