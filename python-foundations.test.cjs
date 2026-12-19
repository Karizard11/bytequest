// Exercise actual course plans and the same Skulpt worker as the offline game.
const assert = require("node:assert/strict");
const {buildSync} = require("esbuild");

function bundle(contents) {
  return buildSync({stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text;
}
const courseModule = {exports:{}};
new Function("module","exports","require",bundle("export * from './paths26';export {projectChecks} from './project-checks'"))(
  courseModule,courseModule.exports,require);
const {library,plan,projectChecks} = courseModule.exports;
const course = library[0];
const worker = {};
let response;
new Function("self","Sk","postMessage","require",bundle("import './sandbox'"))(
  worker,require("skulpt"),value=>response=value,require);

async function run(code,spec,pass=true) {
  response=null;
  await worker.onmessage({data:{code,spec,lang:"Python"}});
  assert.equal(!response.error,pass,code+"\n"+JSON.stringify(response));
  return response;
}

const activity = n => plan(0,n-1).tasks.at(-1);
async function checkTask(t) {
  await run(t.start,t.spec,false);
  await run(t.answer,t.spec);
  if(t.spec.stdin) {
    const [lines,want]=t.spec.stdin[0];
    const trial=await run(t.answer,{previewInput:lines});
    assert.equal(trial.output,want);
    const fixed=lines.map(()=>"input()").join("\n")+"\nprint("+JSON.stringify(want)+")";
    await run(fixed,t.spec,false);
  }
}

(async()=>{
  const projects=[],repairs=[],independent=[];
  const chapters=require("./review25/tracks.json")[0].units;
  let anchors=0;
  for(const row of course.lessons.slice(0,50)){
    const n=row.p+1;
    assert.notEqual(row.skill.goal,row.title);
    const model=plan(0,row.p);
    if(model.legacy!=null){
      const lesson=course.base.lessons[model.legacy];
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
    await run(guide.sample,{previewInput:["Bay"]});
    if(model.mode==="Mini-project"){
      projects.push(n);
      assert.equal(task.start,"");
      assert.ok((task.spec.rows||task.spec.stdin).length>=3);
    }
    if(model.mode==="Debug"){
      repairs.push(n);
      assert.ok(task.start.trim());
    }
    if(!task.start)independent.push(n);
  }
  assert.equal(anchors,15);
  assert.deepEqual(projects,[10,20,30,40,50]);
  assert.ok(independent.length>=14 && repairs.length>=12);
  for(const stage of [0,1])for(const t of projectChecks(course,stage))await checkTask(t);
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
  console.log("50 Python lessons, 2 capstone stages,",repairs.length,"debugging workshops,",independent.length,"blank starts including 5 mini-projects passed");
})().catch(e=>{console.error(e);process.exitCode=1});
