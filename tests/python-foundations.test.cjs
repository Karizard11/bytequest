// Exercise actual course plans and the offline Skulpt and Pyodide graders.
const assert = require("node:assert/strict");
const {buildSync} = require("esbuild");

function bundle(contents) {
  return buildSync({stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text;
}
const courseModule = {exports:{}};
new Function("module","exports","require",bundle("export * from './src/curriculum/catalogue';export * from './edge-cases';export {pythonTrial} from './python-values';export {projectChecks} from './project-checks'"))(
  courseModule,courseModule.exports,require);
const {library,plan,projectChecks,pythonTrial,cases,projectSpec} = courseModule.exports;
const course = library[0];
const worker = {};
let response;
new Function("self","Sk","postMessage","require",bundle("import './sandbox'"))(
  worker,require("skulpt"),value=>response=value,require);

// Use the packaged interpreter and the actual Python grading function.
let runtime;
async function run(code,spec,pass=true,science=false) {
  response=null;
  if(science){
    if(!runtime){
      const mod={exports:{}};
      new Function("self","module","exports","require",bundle("export {execute} from './science/runtime'"))(
        {},mod,mod.exports,require);
      runtime=await require("pyodide").loadPyodide();
      runtime.runPython(mod.exports.execute);
    }
    const grade=runtime.globals.get("_quest_execute");
    try {response=JSON.parse(grade(JSON.stringify({code,spec,tag:"core"})));}
    finally {grade.destroy();}
  }else await worker.onmessage({data:{code,spec,lang:"Python"}});
  assert.equal(!response.error,pass,code+"\n"+JSON.stringify(response));
  return response;
}

const activity = n => plan(0,n-1).tasks.at(-1);
async function checkTask(t) {
  await run(t.start,t.spec,false,t.l.science);
  await run(t.answer,t.spec,true,t.l.science);
  if(t.spec.rows){
    const trial=pythonTrial(t.spec);
    const example=await run(trial.program(t.answer),{},true,t.l.science);
    assert.ok(example.output || t.spec.rows[0][1]==="",t.caption);
  }
  if(t.spec.stdin) {
    const [lines,want]=t.spec.stdin[0];
    const trial=await run(t.answer,{previewInput:lines});
    assert.equal(trial.output,want);
    const fixed=lines.map(()=>"input()").join("\n")+"\nprint("+JSON.stringify(want)+")";
    await run(fixed,t.spec,false);
  }
}

(async()=>{
  // Lesson 10 used two print calls. The new comma syntax belongs in
  // the teaching step after recall, not in the learner's first prediction.
  const [recall,labelled]=plan(0,16).tasks;
  assert.doesNotMatch(recall.source+recall.guide.sample,/print\([^)]*,/);
  assert.equal((await run(recall.guide.sample,{})).output,"Dock\nBay");
  assert.equal((await run(recall.source.split("\n").slice(1).join("\n"),{})).output,recall.answer);
  assert.ok(recall.evaluate("Ahoy\nLia").ok);
  assert.ok(!recall.evaluate("Ahoy Lia").ok);
  assert.match(labelled.guide.idea,/comma/);
  assert.equal((await run(labelled.guide.sample,{})).output,"Bags\n4\nBags 4");
  await run('delivered = int(input())\nused = int(input())\nprint("Left")\nprint(delivered - used)',labelled.spec,false);
  for(let n=17;n<=97;n+=10){
    const t=plan(0,n-1).tasks[0];
    assert.ok(t.prerequisiteLessons.every(p=>p<=n-7),n+" tests a later lesson");
    assert.ok(t.guide.sample&&t.guide.trace&&t.guide.idea.includes("lesson "+t.prerequisiteLessons[0]));
    await run(t.guide.sample,{},true,n>=87);
    const code=t.source.split("\n").slice(1).join("\n");
    assert.equal((await run(code,{},true,n>=87)).output,t.answer);
    if(n===67){
      assert.match(code,/\.split\(\)/);
      assert.doesNotMatch(code,/^\w+,\s*\w+\s*=/m);
      assert.ok(!t.evaluate("A7 03").ok);
    }
  }
  const projects=[],repairs=[],independent=[];
  const chapters=require("../review25/tracks.json")[0].units;
  let anchors=0;
  for(const row of course.lessons.slice(0,100)){
    const n=row.p+1;
    assert.notEqual(row.skill.goal,row.title);
    const model=plan(0,row.p);
    if(model.anchorIndex!=null){
      const lesson=course.base.lessons[model.anchorIndex];
      await run(lesson.example,{});
      await run(lesson.trial,lesson.practice);
      await run(lesson.answer,lesson.test);
      await run(lesson.start,lesson.test,false);
      anchors++;
      continue;
    }
    const coding=model.tasks.filter(t=>t.l);
    assert.ok(coding.length,"Missing code in lesson "+n);
    for(const t of coding)await checkTask(t);
    if(!row.foundation)continue;
    const {guide,task,requires}=row.foundation;
    assert.equal(row.title,guide.title);
    assert.equal(chapters[row.j].rows[row.k][2],task.topic);
    assert.deepEqual(row.skill.refs.map(ref=>ref.p+1),requires);
    assert.ok(requires.every(k=>k>0 && k<n));
    assert.ok(task.hint && task.hint!==task.why);
    if(row.info)assert.deepEqual(row.info,[guide.sample,guide.trace]);
    await run(guide.sample,{previewInput:["Bay"]},true,task.l.science);
    if(model.mode==="Mini-project"){
      projects.push(n);
      await run(task.answer,projectSpec(task.spec,cases.py[row.j]),true,task.l.science);
      assert.equal(task.start,"");
      assert.ok((task.spec.rows||task.spec.stdin).length>=3);
    }
    if(model.mode==="Debug"){
      repairs.push(n);
      assert.ok(task.start.trim());
    }
    if(!task.start)independent.push(n);
  }
  assert.equal(anchors,30);
  assert.deepEqual(projects,[10,20,30,40,50,60,70,80,90,100]);
  assert.ok(independent.length>=42 && repairs.length>=24);
  for(const [stage,count] of [1,2,2,3,4].entries()){
    const tasks=projectChecks(course,stage);
    assert.equal(tasks.length,count);
    for(const t of tasks)await checkTask(t);
  }
  const check=(n,code,pass=true)=>run(code,activity(n).spec,pass,activity(n).l.science);
  await check(60,'def cargo(lines, limit):\n    return [["A", 4], ["B", 2]]',false);
  await check(65,"def verify(stock, amount):\n    assert amount <= stock",false);
  await check(66,"def record(history, value):\n    history.append(value)\n    return history",false);
  await check(70,activity(70).answer.replace("value >= 0","value > 0"),false);
  await check(80,activity(80).answer.replace("else:\n            first[tag]", "if True:\n            first[tag]"),false);
  await check(90,activity(90).answer.replace("(-r[1], r[0])","-r[1]"),false);
  await check(99,"def check(change):\n    assert change(2, 4) == 2",false);
  await check(100,activity(100).answer.replace("change = None","change = 0"),false);
  await check(100,activity(100).answer.replace("change = None","change = False"),false);
  const fileTrial=pythonTrial(activity(87).spec);
  const input=['  East Port ', '', 'a "quoted" tag'];
  const preview=await run(fileTrial.program(activity(87).answer,input),{},true,true);
  assert.match(preview.output,/EAST PORT.*QUOTED/);
  await check(87,activity(87).answer);
  assert.throws(()=>pythonTrial(activity(70).spec).program("",["3","oops"]),/line 2/);
  const first=activity(8);
  assert.match((await run("input()\ninput()",first.spec,false)).error,/no more input lines/);
  assert.match((await run('print("Sam")',first.spec,false)).error,/unread/);
  await run("who=input()\nprint(who)\nprint(who)",first.spec);
  const custom=await run(first.answer,{previewInput:['A "B" <C>']});
  assert.equal(custom.output,'A "B" <C>\nA "B" <C>');
  assert.match((await run("print(missing)",activity(14).spec,false)).error,/on line 1/);
  assert.match((await run(activity(39).start,activity(39).spec,false)).error,/IndexError/);
  await run('print(" ".join(tag for tag in tags if tag != "HOLD"))',activity(38).spec);
  await run('def fits(w, max_w):\n    return 0 < w <= max_w',activity(48).spec);
  assert.match((await run(activity(46).start,activity(46).spec,false)).error,/Got None/);
  assert.match((await run('def fits(w, max_w):\n    return 1',activity(48).spec,false)).error,/Expected True/);
  await run('def manifest(items, cap):\n    return [c["tag"] for c in items if 0 < c.get("weight",0) <= cap]',activity(50).spec);
  await run('def manifest(items, cap):\n    return ["A"]',activity(50).spec,false);
  console.log("100 Python lessons, 5 capstone stages,",repairs.length,"debugging workshops,",independent.length,"blank starts including 10 mini-projects passed");
})().catch(e=>{console.error(e);process.exitCode=1});
