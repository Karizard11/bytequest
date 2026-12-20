const assert = require("node:assert/strict");
const {test} = require("node:test");
const {buildSync} = require("esbuild");
function bundle(contents){
  return buildSync({stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text;
}
const mod={exports:{}};
new Function("module","exports","require",bundle(["rewards","island","voyage","learning","rewards-ui","transfer","paths26","edge-cases"]
  .map(name=>"export * from './"+name+"'").join("\n")))(mod,mod.exports,require);
const {levelNotice,blocks,canEquip,restoreRewards,dayNumber,completeLesson,status,setGoal,reviewReward,gameReward,selectTheme,
  restoreVoyage,voyageXP,recordTask,workshopBonus,earnBonus,finishLesson,readProgress,library,
  plan,cases,projectSpec}=mod.exports;
const monday=dayNumber(new Date(2026,11,28,23,59));

test("Cosmetics unlock at the threshold and keep the original district unlocks",()=>{
  const v=restoreVoyage();
  assert.equal(canEquip(v,199,1),false);
  assert.equal(canEquip(v,200,1),true);
  assert.match(levelNotice(200,10),/Gold shell/);
  assert.equal(levelNotice(210,10),"");
  v.wins.b0=v.wins.b1=true;
  assert.equal(canEquip(v,0,1),true);
  const levels=Array(8).fill(1);
  assert.equal(blocks(levels,0,true,1,true).length-blocks(levels,0,true,1).length,32);
});

test("Optional goals count new lessons and bridge one day per calendar week",()=>{
  const r=restoreRewards();
  const finish=d=>completeLesson(r,{},monday+d);
  assert.equal(r.goal,0);
  finish(0);
  assert.equal(r.streak,0);
  setGoal(r,2,monday);
  assert.equal(r.streak,0);
  finish(0);
  finish(0);
  assert.equal(r.streak,1);
  setGoal(r,1,monday);
  assert.equal(r.streak,1);
  assert.equal(status(r,monday+2).streak,1);
  finish(2);
  assert.equal(r.streak,2);
  assert.equal(status(r,monday+2).freeze,false);
  finish(4);
  assert.equal(r.streak,1);
  assert.equal(r.best,2);
  finish(5);
  finish(6);
  finish(8);
  assert.equal(r.streak,4);
  assert.equal(status(r,monday+8).freeze,false);
  assert.equal(status(r,monday+15).streak,0);
  finish(15);
  assert.equal(r.badges.return,true);
  assert.equal(r.best,4);
  assert.equal(dayNumber(new Date(2027,0,1,0,1))-monday,4);
});

test("A Sunday absence spends last week's freeze. Switching goals cannot duplicate a day",()=>{
  const r=restoreRewards({goal:1});
  completeLesson(r,{},monday+5);
  completeLesson(r,{},monday+7);
  assert.equal(r.streak,2);
  assert.equal(status(r,monday+7).freeze,true);
  setGoal(r,0,monday+7);
  setGoal(r,1,monday+7);
  assert.equal(r.streak,2);
  completeLesson(r,{},monday+9);
  assert.equal(r.streak,3);
});

test("Independent weekly quests pay once. Side games cap at three and never pay XP",()=>{
  const v=restoreVoyage({wins:{tide20_1:true,sprint20:true,cache20_2:true,sunrise_game1_0:true}});
  const r=v.rewards;
  assert.equal(voyageXP({voyage:v}),0);
  completeLesson(r,{debug:true,project:true,guided:true},monday);
  assert.equal(r.bugs,0);
  assert.equal(r.project,false);
  for(let i=0;i<4;i++)completeLesson(r,{debug:true},monday+i);
  for(let i=0;i<2;i++)completeLesson(r,{project:true},monday+4);
  assert.equal(r.crystals,6);
  assert.equal(status(r,monday+7).bugs,0);
  assert.equal(status(r,monday+7).project,false);
  for(let i=0;i<7;i++)gameReward(r,monday+4);
  assert.equal(r.crystals,9);
  selectTheme(r,90,1);
  assert.equal(r.theme,0);
  selectTheme(r,100,1);
  assert.equal(r.theme,1);
  selectTheme(r,100,4);
  assert.equal(r.theme,1);
  selectTheme(r,100,3);
  selectTheme(r,100,0);
  selectTheme(r,100,3);
  assert.equal(r.crystals,4);
  assert.equal(gameReward(r,monday+5),1);
  assert.deepEqual(restoreRewards(JSON.parse(JSON.stringify(r))),r);
});

test("Only independent daily recall pays, replays never build a first-try chain",()=>{
  const v=restoreVoyage(), r=v.rewards;
  assert.equal(reviewReward(r,false,monday),0);
  assert.equal(reviewReward(r,true,monday),15);
  assert.equal(reviewReward(r,true,monday),0);
  assert.equal(reviewReward(r,true,monday+1),15);
  for(let i=0;i<15;i++)recordTask(v,"one::0","pass");
  assert.equal(r.chain,1);
  recordTask(v,"two::0","hint");
  recordTask(v,"two::0","pass");
  assert.equal(r.chain,0);
  for(let i=0;i<10;i++)recordTask(v,"three::"+i,"pass");
  assert.equal(r.badges.chain,true);
  assert.equal(voyageXP({voyage:restoreVoyage(v)}),30);
});

test("Bonus stars and scores survive backup import, with or without guided help",()=>{
  const key="learn26_0_9";
  for(const guided of [false,true]){
    const v=restoreVoyage({wins:{[key]:true},lessonXP:{[key]:10}});
    const xp=guided?60:70;
    assert.equal(workshopBonus(v,key,{guided,project:true,blank:true}),xp);
    assert.equal(earnBonus(v,key),true);
    const bytes=new TextEncoder().encode(JSON.stringify({format:"ByteQuest-1",progress:{idx:0,done:[],language:"Python",drafts:{},voyage:v}}));
    const save=readProgress(bytes,21);
    assert.equal(earnBonus(save.voyage,key),false);
    assert.equal(voyageXP(save),xp+10);
  }
  const broken=restoreVoyage({rewards:{goal:7,reviewDays:-4,stars:{bad:7,[key]:7},badges:{fake:true},theme:80}});
  assert.deepEqual(broken.rewards,restoreRewards());
  for(const guided of [false,true]){
    const v=restoreVoyage({wins:{abc:true},lessonXP:{abc:10}});
    assert.equal(workshopBonus(v,"abc",{blank:true,guided}),guided?10:20);
    assert.equal(voyageXP({voyage:restoreVoyage(v)}),guided?10:20);
  }
});

test("Every chapter keeps its stars and XP after backup import, without accepting unrelated keys",()=>{
  const projects=library.flatMap(c=>c.lessons.filter(r=>r.foundation?.mode==="Mini-project").map(r=>r.creditKey||r.key));
  assert.equal(new Set(projects).size,1100);
  const other=["learn26_0_10","learn26_0_09","learn26_110_9","learn26_55_109","ai27_10_9","r0_0"];
  const voyage=restoreVoyage();
  for(const key of [...projects,...other]){
    voyage.wins[key]=true;
    workshopBonus(voyage,key,{project:true,guided:false,blank:true});
    assert.equal(earnBonus(voyage,key),true);
  }
  const bytes=new TextEncoder().encode(JSON.stringify({format:"ByteQuest-1",progress:{idx:0,done:[],language:"Python",drafts:{},voyage}}));
  const restored=readProgress(bytes,21).voyage;
  for(const key of projects){
    assert.equal(restored.rewards.stars[key],7,key);
    assert.equal(restored.lessonXP[key],80,key);
    assert.equal(earnBonus(restored,key),false,key);
  }
  for(const key of other){
    assert.equal(restored.rewards.stars[key],undefined,key);
    assert.equal(restored.lessonXP[key],undefined,key);
  }
});

test("Out-of-order chapter completion includes both lesson formats and remembers solution use",()=>{
  const c=library[0], rows=c.lessons.slice(0,10);
  for(const guided of [true,false]){
    const v=restoreVoyage(), state={marks:{}};
    for(const row of [...rows].reverse()){
      if(row.kind==="Existing")state.marks[row.key]=7;
      else v.wins[row.key]=true;
      const result=finishLesson(c,row,state,v,{guided:guided&&row.p===5});
      assert.equal(!!result.rows,row.p===0);
    }
    assert.equal(!!v.rewards.badges.chapter,!guided);
    assert.equal(v.rewards.lessons,10);
  }
});

test("All 1100 chapter projects have a distinct prediction. JavaScript runs the extra cases",async()=>{
  const worker={};
  let response;
  new Function("self","Sk","postMessage","require",bundle("import './sandbox'"))(
    worker,require("skulpt"),r=>response=r,require);
  const prompts=new Set();
  for(const c of library)for(const r of c.lessons){
    if(r.foundation?.mode!=="Mini-project")continue;
    const edge=cases[c.id][r.j];
    assert.equal(new Set(edge.slice(1,4)).size,3);
    assert.ok(edge[4].length>25);
    prompts.add(edge[0]);
    const t=plan(c.ci,r.p).tasks.at(-1);
    const spec=projectSpec(t.spec,edge);
    if(c.id!=="js") continue;
    assert.notEqual(t.spec,spec);
    if(t.spec.browserLab){
      assert.equal(spec.browserLab.tests.length,t.spec.browserLab.tests.length+1)
      assert.deepEqual(spec.browserLab.tests.at(-1),edge[5])
      continue // Run the extra scenario in checks/browser-check.py with a real DOM.
    }
    response=null;
    await worker.onmessage({data:{lang:t.l.lang,spec,code:t.answer}});
    assert.ok(response && !response.error,JSON.stringify(response));
  }
  assert.equal(prompts.size,1100);
});
