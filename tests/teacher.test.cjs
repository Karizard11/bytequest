const {test}=require("node:test")
const assert=require("node:assert/strict")
const {features,scan,load}=require("../sequence-audit.cjs")
const api=load()
const helpers={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './workshop-coach';export * from './src/lessons/first-steps';export * from './javascript-foundations'",resolveDir:require("node:path").join(__dirname,"..")},
 platform:"node",bundle:true,write:false
}).outputFiles[0].text)(helpers,helpers.exports,require)
const {nudgeFor,stepHint,firstStep}=helpers.exports

test("Newcomers can try each starter and get a free pointer before opening a hint",()=>{
 for(const id of ["css","sql","linux","gitops101"]){
  const d=firstStep(id)
  assert.equal(new Set(d.names.map(d.make)).size,3)
 }
 for(const c of api.library)for(const r of c.lessons.slice(0,c.mainCount)){
  assert.doesNotMatch(r.skill.goal,/You can explain how the example in|The lab adds the supplied declaration/)
  const p=api.plan(c.ci,r.p)
  for(const t of p.tasks||[]){
   if(t.choices)continue
   const step=stepHint(t,p.lead)
   assert.ok(step&&step!==nudgeFor(t))
   if(p.lead)assert.ok(!step.includes(p.lead),c.id+" "+(r.p+1))
  }
 }
})
test("JavaScript practice accepts spacing, quotes and an equivalent comparison",()=>{
 const js=api.library.find(c=>c.id==="js").base.lessons
 for(const [n,src] of [[2,'const title="Deep beats";console.log ( title )'],[4,"Number ( volume )"],[7,"if ( 5 <= score ) {} else {}"],[8,'menu.push( "Radio" ); console.log( menu.length )']]){
  const re=new RegExp(js[n-1].test.need)
  assert.match(src,re)
  assert.doesNotMatch("console.log(3)",re)
 }
})
test("A later worked example cannot justify an earlier question or solution",()=>{
 const c={ci:0,id:"trial",mainCount:1,lessons:[{p:0}]}
 const tasks=[{file:"Prediction.txt",source:"x.map(f)"},{l:{lang:"JavaScript"},answer:"x.reduce(f)"},{l:{lang:"JavaScript"},answer:"x.reduce(f)"}]
 const issues=scan(c,{plan:()=>({tasks}),prepareGuide:(_,r,p,i)=>({sample:i===2?"a.map(f); a.reduce(f)":""})})
 assert.deepEqual(issues.map(r=>r.missing),[[".map"],[".reduce"]])
 assert.deepEqual(features("Python","p,s=x[0]"),["unpacking"])
 assert.deepEqual(features("CSS",".box { z-index: 1; }"),["z-index"])
 assert.deepEqual(features("Git","git status --short"),["git status --short"])
})

test("A worked example precedes the reviewed operations, including prediction-only tasks",()=>{
 const cases={
  gitops101:{2:"git status --short",23:"git switch",25:"git merge-base",26:"git merge",30:"git switch",36:"git merge-base"},
  studio3:{2:"git branch",3:"echo",5:"git commit -m",13:"git diff --staged",23:"git tag",25:"git show",52:"git merge",83:"git revert",93:"git cherry-pick"},
  cpp:{128:"public",129:"map"},java:{102:"null"},rust:{114:"enum"},
  go:{56:"range"},ruby:{56:"do"},lua:{56:"ipairs"},
  css:{58:"text-decoration-style",95:"z-index",97:"margin-left",104:"--custom-property",106:"padding-top"},
  js:{51:".querySelector",67:".addEventListener",73:".querySelector",80:".getItem",116:".trim",123:".reverse"},
  ts:{16:".filter",18:"??",28:".trim",48:"new Set"},ds:{18:"enumerate",20:"enumerate",26:".join",58:".items"},
  algo:{16:"max",36:"lambda",58:".fromkeys"},studio1:{53:"sum",55:"set",83:"zip"},
  studio2:{1:"pwd",21:"head"},studio6:{83:"JOIN"},studio27:{31:".setItem",41:".toUpperCase"},
  trainai:{33:"map"},llmai:{33:".items",93:".join"},agentai:{18:".strip"},evalai:{18:".intersection"}
 }
 let lessons=0,paths=0
 for(const c of api.library){
  let count=0
  const issues=cases[c.id]?scan(c,api):[]
  for(const r of c.lessons.slice(0,c.mainCount)){
   const m=api.plan(c.ci,r.p)
   if(!m.tasks)continue
   const i=m.tasks.findIndex(t=>t!==r.foundation?.recall)
   if(i<0)continue
   const g=api.prepareGuide(c,r,m,i)
   const key=cases[c.id]?.[r.p+1],label=c.id+" "+(r.p+1)
   if(key){
    assert.ok(g?.demonstrations?.length,label)
    assert.ok(!issues.some(f=>f.lesson===r.p+1&&f.missing.includes(key)),label+" "+key)
   }
   if(!g?.demonstrations)continue
   count++
   for(const [code,note] of g.demonstrations){
    assert.ok(code&&note.length>40,label)
    assert.ok(!m.tasks.some(t=>t.l&&t.answer.trim()===code.trim()),label+" copies the answer")
   }
  }
  if(count)paths++
  lessons+=count
 }
 assert.ok(paths>=39&&lessons>=160)
 console.log("Worked examples in",lessons,"lessons across",paths,"courses")
})
test("Prediction pages present the actual files, variables and input types",()=>{
 const read=(id,n)=>api.plan(api.library.find(c=>c.id===id).ci,n-1).tasks.find(t=>t.file==="Prediction.txt").source
 const shell=read("studio2",1)
 assert.match(shell,/• app\/.version\n    3.10/)
 assert.match(shell,/port,seats\n    East,2/)
 assert.match(shell,/SITE = "East"/)
 assert.match(read("studio13",1),/• source\n    Bay/)
 assert.match(read("studio16",1),/x\[3\].aboard = "3"/)
 assert.match(read("studio17",1),/x.party = 5/)
 for(const c of api.library)for(const r of c.lessons.slice(0,c.mainCount)){
  for(const t of api.plan(c.ci,r.p).tasks||[])if(t.file==="Prediction.txt"){
   assert.doesNotMatch(t.source,/\{"[\w.-]+":/,c.id+" "+(r.p+1))
  }
 }
})

test("Python 101–201 builds six runnable projects with progressively less scaffolding",()=>{
 const c=api.library.find(c=>c.id==="py")
 const projects=c.lessons.filter(r=>r.portfolio)
 assert.equal(projects.length,101)
 assert.deepEqual(scan(c,api),[])
 const releases=[]
 for(const [i,r] of projects.entries()){
  assert.equal(r.p,100+i)
  const model=api.plan(c.ci,r.p)
  const task=model.tasks.at(-1)
  const lab=task.spec.fieldLab
  assert.equal(lab.kind,"portfolio")
  assert.equal(lab.cases.length,lab.expected.length)
  assert.equal(lab.cases.length,lab.calls.length)
  assert.ok(lab.cases.length>=3)
  assert.ok(new Set(lab.cases.map(x=>JSON.stringify(x))).size===lab.cases.length,r.title)
  assert.ok(task.answer!==task.start && !task.answer.includes("def solve("))
  assert.ok(task.guide.sample && task.guide.trace && task.hint!==task.guide.trace)
  if(i<10)assert.match(task.start,/def /)
  if(lab.launch){
   assert.equal(task.start,"")
   assert.ok(r.studio.release && lab.blind)
   releases.push(r.p+1)
  }
 }
 assert.deepEqual(releases,[120,132,152,171,181,201])
})

test("Git and Linux show a distinct next step and takeaway for each command exercise",()=>{
 for(const id of ["gitops101","linux"]){
  const c=api.library.find(c=>c.id===id)
  const hints=new Set(),takeaways=new Set()
  for(const r of c.lessons.slice(0,c.mainCount)){
   const model=api.plan(c.ci,r.p)
   const t=model.tasks.at(-1)
   const label=id+" "+(r.p+1)
   assert.equal(stepHint(t,model.lead),t.hint,label)
   assert.ok(t.hint.length>30 && t.why.length>30,label)
   assert.ok(!t.hint.includes(t.answer) && !t.hint.includes(model.lead),label)
   assert.ok(![model.lead,t.guide.trace,t.hint].includes(t.why),label)
   hints.add(t.hint)
   takeaways.add(t.why)
  }
  assert.equal(hints.size,104)
  assert.equal(takeaways.size,104)
 }
})

test("HTML, CSS and SQL teach mission syntax and give individual feedback",()=>{
 for(const [id,total,examples] of [["html",78,7],["css",78,2],["sql",82,2]]){
  const c=api.library.find(c=>c.id===id)
  const outcomes=new Set()
  let count=0
  for(const r of c.lessons.slice(0,c.mainCount)){
   const model=api.plan(c.ci,r.p)
   if(model.anchorIndex!=null){
    const l=c.base.lessons[model.anchorIndex]
    if(!l.missionExample)continue
    count++
    const [sample,note]=l.missionExample
    assert.ok(sample && sample!==l.answer && note.length>40,r.title)
    continue
   }
   for(const t of model.tasks.filter(t=>t.l)){
    assert.ok(t.why && t.hint && ![t.guide.trace,model.lead,t.hint].includes(t.why),r.title)
    assert.equal(stepHint(t,model.lead),t.hint,r.title)
    outcomes.add(t.why)
   }
  }
  assert.equal(count,examples)
  assert.equal(outcomes.size,total)
  assert.deepEqual(scan(c,api),[])
 }
})

test("JavaScript projects run edited examples, exports and every original case without mutating their inputs",async()=>{
 const c=api.library.find(c=>c.id==="js")
 const names=new Set()
 for(const r of c.lessons.slice(100,c.mainCount)){
  const t=api.plan(c.ci,r.p).tasks[0]
  if(!t.experiment)continue
  const {spec,answer,start,experiment}=t
  assert.ok(!names.has(spec.expr))
  names.add(spec.expr)
  assert.ok(t.hint && t.why && t.hint!==t.why)
  assert.doesNotMatch(JSON.stringify(t),/\bsolve\(/)
  const fn=Function(answer+"\nreturn "+spec.expr)()
  for(const [args,want] of spec.rows){
   const input=structuredClone(args)
   assert.deepEqual(fn(...input),want,r.title)
   assert.deepEqual(input,args,r.title)
  }
  const trial=helpers.exports.javascriptTrial(spec,experiment)
  const logged=[],sink={log:x=>logged.push(x)}
  Function("console",trial.program(answer))(sink)
  await Promise.resolve()
  assert.deepEqual(logged,[experiment.output],r.title)
  const [args,want]=spec.rows.find(([args])=>JSON.stringify(args[0])!==trial.lines[0])
  const lines=args.map(x=>JSON.stringify(x))
  const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor
  await new AsyncFunction("console",trial.program(answer,lines,true))(sink)
  assert.deepEqual(logged[1],want,r.title)
  assert.throws(()=>trial.program(start,["["]),/line 1/)
 }
 assert.equal(names.size,66)
})
