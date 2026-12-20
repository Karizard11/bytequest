const assert = require("node:assert/strict");
const {test} = require("node:test");
const {buildSync} = require("esbuild");

const contents = ["src/state/learning","src/lessons/review","src/curriculum/catalogue","src/state/progress","src/state/transfer"]
  .map(name=>"export * from './"+name+"'").join("\n");
const bundle = buildSync({stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text;
const mod={exports:{}};
new Function("module","exports","require",bundle)(mod,mod.exports,require);
const {library,plan,studyTasks,taskId,stageId,recordTask,reviewAttempt,finishReview,
  stageXP,awardWorkshop,restoreVoyage,voyageXP,readProgress,repairSession,resolveReview}=mod.exports;
const day=86400000;
const resume=v=>restoreVoyage(JSON.parse(JSON.stringify(v)));

test("First attempts survive retry, save and import. Help keeps full XP",()=>{
  let v=restoreVoyage();
  const a=taskId("learn26_0_1","",0),b=taskId("learn26_0_1","",1);
  recordTask(v,a,"wrong",1);
  v=resume(v);
  assert.equal(recordTask(v,a,"pass",2).credit,10);
  assert.equal(v.learning[a].attempts,2);
  assert.equal(v.learning[a].first,false);
  recordTask(v,b,"hint",3);
  recordTask(v,b,"solution",4);
  v=resume(v);
  assert.equal(recordTask(v,b,"pass",5).credit,10);
  assert.equal(awardWorkshop(v,"learn26_0_1",10),10);
  const save={idx:0,done:[],language:"Python",drafts:{},voyage:v};
  const file=Buffer.from(JSON.stringify({format:"ByteQuest-1",progress:save}));
  const imported=readProgress(file,21);
  v=imported.voyage;
  assert.equal(v.learning[b].solutions,1);
  assert.equal(voyageXP(imported),10);
  recordTask(v,b,"pass",7);
  assert.equal(awardWorkshop(v,"learn26_0_1",10),0);
  assert.equal(voyageXP(imported),10);
  assert.equal(repairSession(v,8).length,2);
});

test("Debugging earns full credit. An unfinished task can be reviewed after two misses",()=>{
  const v=restoreVoyage(),id=stageId("py0",2);
  const row=recordTask(v,id,"error",10);
  assert.equal(repairSession(v,11).length,0);
  recordTask(v,id,"error",12);
  assert.equal(repairSession(v,13)[0].model.tasks[0].start,"");
  reviewAttempt(row,"pass",14);
  finishReview(row,true,14);
  assert.equal(row.credit,undefined);
  assert.equal(row.attempts,2);
  assert.equal(recordTask(v,id,"pass",15).credit,10);
  assert.equal(stageXP(4),25);
  assert.equal(repairSession(v,16).length,0);
});

test("Predictions, hints and reveals preserve full credit. Old saves retain their XP",()=>{
  const v=restoreVoyage({wins:{learn26_0_1:true,project11_5_0:true}});
  assert.equal(voyageXP({voyage:v}),40);
  assert.equal(stageXP(7),40);
  const row=recordTask(v,stageId("py0",0),"prediction",2);
  assert.equal(row.first,false);
  assert.equal(row.attempts,1);
  recordTask(v,stageId("py0",1),"hint");
  recordTask(v,stageId("py0",1),"pass");
  recordTask(v,stageId("py0",2),"solution");
  recordTask(v,stageId("py0",2),"pass");
  assert.equal(stageXP(7),40);
  const bad=restoreVoyage({learning:{"py0:stage:0":{credit:500,level:88,first:"yes"},bad:42},lessonXP:{other:50}});
  assert.deepEqual(bad.learning,{"py0:stage:0":{}});
  assert.deepEqual(bad.lessonXP,{});
});

test("Independent recall reschedules after one, three and seven days. Support restarts the interval",()=>{
  const v=restoreVoyage();
  let t=100;
  const row=recordTask(v,stageId("py0",0),"prediction",t);
  finishReview(row,false,t);
  assert.equal(row.level,0);
  assert.equal(row.due,t+day);
  t+=day;
  for(const gap of [1,3,7]){
    assert.equal(repairSession(v,t).length,1);
    finishReview(row,true,t);
    t+=gap*day;
    assert.equal(repairSession(resume(v),t-1).length,0);
  }
  finishReview(row,true,t);
  assert.equal(repairSession(resume(v),t+30*day).length,0);
  assert.equal(row.level,4);
});

test("Skipped reviews keep the source task identity and old revisions are ignored",()=>{
  const linked={linked:true,l:{key:"py0"}},main={caption:"Mission"};
  const model={tasks:[linked,main],revision:"v2"};
  const state={marks:{py0:7}};
  const [visible]=studyTasks(model,state,{},"test");
  assert.equal(model.tasks.indexOf(visible),1);
  assert.deepEqual(studyTasks(model,state,{step26_testv2:1},"test"),model.tasks);
  const v=restoreVoyage();
  recordTask(v,taskId("learn26_0_9","deprecated",0),"prediction");
  assert.deepEqual(repairSession(v),[]);
});

test("Every course task can be rebuilt for review, without reading solved drafts",()=>{
  const v=restoreVoyage();
  let count=0;
  for(const c of library)for(const r of c.lessons){
    const model=plan(c.ci,r.p);
    const ids=model.anchorIndex!=null ? [0,1,2].map(i=>stageId(r.key,i)) :
      model.tasks.map((_,i)=>taskId(r.key,model.revision,i));
    assert.equal(new Set(ids).size,ids.length);
    for(const [i,id] of ids.entries()){
      v.learning[id]={misses:1};
      const item=resolveReview(id,v);
      assert.equal(item?.p,r.p,id);
      const task=item.model.tasks[0];
      assert.ok(task.choices?.includes(task.answer) || typeof task.start==="string",id);
      if(model.tasks)assert.equal(task.answer,model.tasks[i].answer,id);
      delete v.learning[id];
      count++;
    }
  }
  assert.ok(count>45000);
});

test("Workshop imports keep long names, map the active layout and never resurrect discarded drafts",()=>{
  const {openProgress,cleared}=mod.exports;
  const drafts={
    learn26_0_3py14_sequence_app1:"current",
    learn26_0_3py14_app1:"earlier layout",
    learn26_0_focus_build_a_list_with_a_comprehensionportfolio1_app1:"long name",
    learn26_36_3_sequence_rover1:"rust",
    lab0:"sandbox"
  };
  const save={voyage:{drafts,notes:{curriculum13:1,notebook:true,recent26_0:145}}};
  const {v}=openProgress(save,library,cleared);
  assert.equal(v.notes.recent26_0,145);
  assert.equal(v.drafts["learn26_0_3:py14:1"],"current");
  assert.equal(v.drafts["learn26_36_3::1"],"rust");
  assert.equal(v.drafts.learn26_0_3py14_app1,"earlier layout");
  assert.equal(v.drafts.lab0,"sandbox");
  delete v.drafts["learn26_0_3:py14:1"];
  const next=openProgress(JSON.parse(JSON.stringify(save)),library,cleared).v;
  assert.equal(next.drafts["learn26_0_focus_build_a_list_with_a_comprehension:portfolio1:1"],"long name");
  assert.deepEqual(next,v);
});

test("New profiles resume directly without historical course offsets or reward conversions",()=>{
  const {openProgress,cleared}=mod.exports;
  const save={};
  const {v}=openProgress(save,library,cleared);
  assert.equal(v.notes.curriculum13,undefined);
  assert.equal(v.notes.notebook,undefined);
  v.notes.recent26_0=145;
  v.links=["study26/0/144"];
  v.deployed.story10='{"credits":50}';
  v.rewards.sparks=3;
  const next=openProgress(JSON.parse(JSON.stringify(save)),library,cleared).v;
  assert.deepEqual(next,v);
});

test("All workshop task IDs survive a draft round trip, including skipped linked exercises",()=>{
  const drafts={};
  for(const c of library)for(const r of c.lessons){
    const model=plan(c.ci,r.p);
    model.tasks?.forEach((_,i)=>{
      const id=taskId(r.key,model.revision,i);
      assert.equal(drafts[id],undefined,id);
      drafts[id]="in progress";
    });
  }
  assert.ok(Object.keys(drafts).length>42000);
  assert.deepEqual(restoreVoyage({drafts}).drafts,drafts);
});
