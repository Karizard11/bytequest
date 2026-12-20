const {toolMiss}=require("../relay-tools-errors.cjs")
const {interfaceMiss}=require("../relay-interfaces-errors.cjs")
const {coreMiss}=require("../relay-core-errors.cjs")
const {nearMiss,revisionMiss}=require("../relay-errors.cjs")
const assert=require("node:assert/strict")
const {test}=require("node:test")
const {buildSync}=require("esbuild")
const contents=["project-relay","studio-router","web-exercises","src/curriculum/catalogue","src/state/progress","src/state/transfer","edge-cases","git-engine","shell","ops-engine","field-runtime","port-maven","port-owners","port-junit","relay-readings","series-python","relay-observations"]
 .map(name=>"export * from './"+name+"'").join("\n")
const m={exports:{}}
new Function("module","exports","require",buildSync({stdin:{contents,resolveDir:process.cwd()},platform:"node",bundle:true,write:false}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,restoreVoyage,relayButton,relayPool,relayRound,relayItem,relayEvent,finishRelay,predictionAttempt,readProgress,projectSpec}=m.exports
const projects=c=>c.lessons.slice(0,c.mainCount).filter(r=>r.foundation?.mode==="Mini-project")
const all=library.flatMap(c=>projects(c).map(r=>({c,r,item:relayItem(c,r),original:plan(c.ci,r.p).tasks[0]})))
if(process.argv.includes("--cases")){
 process.stdout.write(JSON.stringify(all.map(({c,r,item,original})=>{
  const t=item.model.tasks[0]
  const reading=t.spec.fieldLab?.report&&m.exports.reportReading(c.id,r.j,t.spec.fieldLab.labels)
  const dashboard=reading?{...reading,input:m.exports.pythonBanks[c.id][r.j].cases[0]}:undefined
  const retry=item.trace?relayItem(c,r,{trace:item.trace.index}).edge[1]:undefined
  return {dashboard,retry,observation:m.exports.observation(c.id,r.j)?.path,near:t.spec.toolsRevision?toolMiss(c.id,r.j,t.answer):t.spec.interfaceRevision?interfaceMiss(c.id,r.j,t.answer):t.spec.coreRevision?coreMiss(c.id,r.j,t.answer):t.spec.decision?nearMiss(c.id,r.j,t.answer):t.spec.webTest?.revision?revisionMiss(c.id,r.j,t.answer):undefined,ci:c.ci,p:r.p,key:r.key,id:c.id,l:t.l,spec:t.spec,answer:t.answer,start:t.start,lab:t.lab,edge:item.edge.slice(0,4),old:original.answer!==t.answer?original.answer:undefined}
 })))
}else{
 test("Every course can rehearse ten projects with an empty editor and one prediction",()=>{
  assert.equal(all.length,1100)
  assert.equal(new Set(all.map(x=>x.r.key)).size,1100)
  const reports=new Set(),pairs=new Set(),decisions=new Set(),revisions=new Set(),core=new Set(),interfaces=new Set(),tools=new Set()
  for(const {c,r,item,original} of all){
   const [t]=item.model.tasks
   assert.equal(item.key,r.key)
   assert.notEqual(item.edge[0],m.exports.cases[c.id][r.j][0],r.key)
   assert.equal(item.model.tasks.length,1)
   assert.equal(t.start,"")
   assert.ok(t.answer&&t.hint&&t.why,r.key)
   assert.equal(new Set(item.edge.slice(1,4)).size,3,r.key)
   assert.ok(item.edge[4]?.trim(),r.key)
   assert.equal(item.edge.slice(1,4).every(x=>String(x).length>0),true)
   if(t.spec.toolsRevision){
    tools.add(c.id)
    assert.equal(item.model.mode,"New brief")
    assert.equal(item.edge.length,5,r.key)
    assert.notEqual(t.answer,original.answer,r.key)
    assert.notEqual(t.topic,original.topic,r.key)
    assert.equal(original.spec.toolsRevision,undefined)
    assert.notEqual(item.edge[0],m.exports.cases[c.id][r.j][0],r.key)
    const wrong=toolMiss(c.id,r.j,t.answer)
    assert.notEqual(wrong,original.answer,r.key)
    if(t.spec.fieldLab)assert.equal(t.spec.fieldLab.cases.length,4,r.key)
   }else if(t.spec.interfaceRevision){
    interfaces.add(c.id)
    assert.equal(item.model.mode,"New brief")
    assert.equal(item.edge.length,5,r.key)
    assert.notEqual(t.answer,original.answer,r.key)
    assert.notEqual(t.topic,original.topic,r.key)
    assert.equal(original.spec.interfaceRevision,undefined)
    assert.notEqual(item.edge[0],m.exports.cases[c.id][r.j][0],r.key)
    const wrong=interfaceMiss(c.id,r.j,t.answer)
    assert.notEqual(wrong,original.answer,r.key)
    if(t.spec.page)assert.ok(t.spec.page.keyboard&&t.spec.page.reset)
    if(t.spec.pySuite)assert.equal(t.spec.pySuite.mutants.length,5)
    if(t.spec.webTest?.bugs)assert.equal(t.spec.webTest.bugs.length,6)
   }else if(t.spec.coreRevision){
    core.add(c.id)
    assert.equal(item.edge.length,5,r.key)
    assert.notEqual(item.edge[0],m.exports.cases[c.id][r.j][0],r.key)
    assert.equal(item.model.mode,"New brief")
    assert.notEqual(t.answer,original.answer)
    assert.notEqual(t.topic,original.topic)
    if(original.target)assert.notEqual(t.target,original.target,r.key+" retained the old example")
    if(t.spec.logCases)assert.ok(t.target.includes(t.spec.logCases.rows[0][1]))
    if(t.spec.loader)assert.ok(t.target.includes(JSON.stringify(t.spec.loader.cases[1][2])))
    assert.equal(original.spec.coreRevision,undefined)
    const wrong=coreMiss(c.id,r.j,t.answer)
    if(t.lab){
     for(const bad of [wrong,original.answer])assert.equal(t.evaluate(bad).ok,false,r.key)
     assert.equal(t.evaluate("").ok,false,r.key)
     if(c.id==="promptai"){
      assert.equal(t.evaluate(t.answer.replace(/keep (\w+)/,"keep $1 $1")).ok,false,r.key)
      assert.equal(t.evaluate(t.answer.split("\n").reverse().join("\n")).ok,true,r.key)
     }
     if(c.id==="skillai"){
      const rule=JSON.parse(t.answer)
      rule.require.reverse()
      assert.equal(t.evaluate(JSON.stringify(rule)).ok,true,r.key)
      rule.require[0]=rule.require[1]
      assert.equal(t.evaluate(JSON.stringify(rule)).ok,false,r.key)
     }
     if(c.id==="workai"||c.id==="vibeai")assert.equal(t.evaluate(t.answer.split("\n").reverse().join("\n")).ok,true)
    }
   }else if(t.spec.webTest?.revision){
    revisions.add(c.id)
    assert.equal(t.spec.blind,true)
    assert.equal(item.model.mode,"New brief")
    assert.notEqual(t.answer,original.answer)
    assert.ok(t.spec.webTest.inputs.length>original.spec.webTest.inputs.length)
    assert.equal(original.spec.webTest.revision,undefined)
   }else if(t.spec.decision){
    decisions.add(c.id)
    const {decision,replay,blind}=t.spec
    assert.equal(item.model.mode,"New brief")
    assert.equal(blind,true)
    assert.ok(t.topic.includes("seven inputs"))
    assert.doesNotMatch(t.topic,/download|exported/i,r.key)
    assert.equal(replay.length,7)
    assert.equal(new Set(replay.map(([setup])=>setup)).size,7,r.key)
    assert.equal(new Set(decision).size,2)
    assert.equal(original.spec.decision,undefined)
    assert.notEqual(nearMiss(c.id,r.j,t.answer),t.answer)
    assert.notEqual(t.answer,original.answer)
    assert.ok(replay.every(([,out])=>out.split("\n").length===2))
    for(const [i,label] of decision.entries()){
     assert.ok(t.topic.includes("\n"+(i+1)+". "+label))
     assert.ok(new Set(replay.map(([,out])=>out.split("\n")[i])).size>=2,r.key+" constant "+label)
    }
   }else if(t.spec.fieldLab?.report){
    reports.add(c.id)
    const lab=t.spec.fieldLab
    assert.equal(lab.cases.length,3)
    assert.equal(new Set(lab.labels).size,2)
    assert.equal(lab.blind,true)
    assert.ok(lab.labels.every(k=>/^[a-z][a-z0-9_]*$/.test(k)&&t.topic.includes('"'+k+'"')))
    assert.notEqual(t.answer,original.answer)
    assert.equal(lab.answer,t.answer)
    assert.equal(original.spec.fieldLab.report,undefined)
    if(lab.expected)for(const expected of lab.expected)assert.deepEqual(Object.keys(expected),lab.labels)
    else{
     assert.equal(new Set(lab.cases.map(x=>JSON.stringify(x))).size,3,r.key)
     assert.notDeepEqual(lab.cases,original.spec.fieldLab.cases)
     assert.equal(lab.transaction,original.spec.fieldLab.transaction)
     assert.equal(lab.budget,original.spec.fieldLab.budget)
     assert.ok(!t.topic.includes("Return a list in this order"))
    }
   }else if(t.spec.probes&&t.answer.includes("previewPair")){
    pairs.add(c.id)
    assert.match(t.topic,/previewPair\(n, m\)/)
    assert.equal(t.spec.probes.filter(([call])=>call.includes(".previewPair(")).length,18)
    assert.ok(!original.answer.includes("previewPair"))
    assert.ok(item.edge.slice(1,4).every(x=>/^\d+, \d+$/.test(x)),r.key)
    assert.match(item.edge[0],/previewPair/)
    assert.equal(item.model.mode,"New brief")
   }else{
    assert.deepEqual(t.spec,projectSpec(original.spec,item.edge))
    assert.equal(t.answer,original.answer)
   }
   if(t.lab){
    assert.equal(t.evaluate(t.answer).ok,true,r.key)
    assert.equal(t.evaluate("incomplete").ok,false,r.key)
   }
  }
  for(const c of library){
   const prompts=all.filter(x=>x.c.id===c.id).map(({item})=>item.edge[0])
   assert.equal(new Set(prompts).size,10,c.id+" duplicate closing question")
  }
  assert.equal(reports.size,27)
  assert.equal(pairs.size,6)
  assert.equal(decisions.size,23)
  assert.equal(core.size,15)
  assert.equal(interfaces.size,16)
  assert.equal(tools.size,16)
  for(const id of [...decisions,...revisions,...core,...interfaces,...tools]){
   const programs=all.filter(({c})=>c.id===id).map(({item})=>item.model.tasks[0].answer)
   assert.equal(new Set(programs).size,10,id+" duplicate relay solution")
  }
  assert.equal(revisions.size,7)
  assert.equal(all.filter(({item})=>item.model.mode==="New brief").length,1100)
 })
 test("Field and web follow-ups select actual report values and game frames",async()=>{
  let fields=0,web=0
  for(const {c,r,item} of all){
   const t=item.model.tasks[0],lab=t.spec.fieldLab,w=t.spec.webTest
   const query=m.exports.observation(c.id,r.j)
   if(!query)continue
   assert.deepEqual(item.edge,query.edge)
   assert.equal(query.edge.length,5)
   assert.ok(query.edge.every(part=>part.trim()))
   if(lab?.report){
    assert.ok(lab.labels.includes(query.path[0]))
    fields++
    continue
   }
   assert.ok(w.revision)
   const [index,...path]=query.path
   const code=w.kind==="ts"?require("esbuild").transformSync(t.answer,{loader:"ts"}).code:t.answer
   // Built-in reference programs only, never learner submissions.
   const solve=new Function(code+"\nreturn "+(w.entry||"solve"))()
   const input=structuredClone(w.inputs[index])
   let value
   if(w.kind==="game"){
    let state=input.state
    value=[]
    for(const move of input.moves){
     state=solve({...state,move})
     value.push(state)
    }
   }else value=await solve(input)
   for(const part of path)value=value[part]
   const shown=typeof value==="boolean"?(value?"True":"False"):String(value)
   assert.equal(item.edge[1],shown,c.id+" "+r.j)
   web++
  }
  assert.equal(fields,100)
  assert.equal(web,70)
 })
 test("Decision projects visit six different non-demo inputs and restore the next one after a reload",()=>{
  let projects=0
  for(const {c,r,item} of all){
   if(!item.trace)continue
   const v=restoreVoyage(),seen=new Set()
   for(let i=0;i<6;i++){
    const next=relayItem(c,r,v.relay[r.key])
    const {replay}=next.model.tasks[0].spec
    const {index,input}=next.trace
    assert.equal(index,i+1)
    seen.add(input)
    assert.equal(input,replay[i+1][0])
    assert.notEqual(input,replay[0][0])
    assert.equal(next.edge[1],replay[i+1][1].split("\n").join(" · "))
    assert.equal(new Set(next.edge.slice(1,4)).size,3)
    assert.notEqual(next.edge[0],m.exports.cases[c.id][r.j][0])
    const result=finishRelay(v,next,next.edge[i%2?1:2],i+1)
    assert.equal(result.trace,index)
    v.relay=restoreVoyage({relay:v.relay}).relay
   }
   assert.equal(seen.size,6)
   assert.equal(relayItem(c,r,v.relay[r.key]).trace.index,1)
   projects++
  }
  assert.equal(projects,230)
 })
 test("Each series dashboard asks about one named field from the unused run",()=>{
  const prompts=new Set()
  for(const {c,r,item} of all){
   const lab=item.model.tasks[0].spec.fieldLab
   if(!lab?.report||!lab.expected)continue
   const {field,path,edge,expected}=m.exports.reportReading(c.id,r.j,lab.labels)
   assert.ok(lab.labels.includes(field))
   assert.deepEqual(item.edge,edge)
   assert.match(edge[0],new RegExp("“"+field+"”"))
   assert.notEqual(edge[0],m.exports.cases[c.id][r.j][0])
   assert.ok(edge.every(x=>typeof x==="string"&&x.trim()),r.key)
   assert.equal(edge.length,5)
   assert.deepEqual(Object.keys(expected),lab.labels)
   assert.ok(path.every(k=>/^(length|size|\d+|[a-zA-Z]+)$/.test(k)))
   prompts.add(edge[0])
  }
  assert.equal(prompts.size,170)
 })
 test("Tools and operations reject both the old project and a plausible mistake",async()=>{
  const {checkGit,checkShell,checkOps,fieldRun,checkJUnit,checkPom,checkOwners}=m.exports
  let count=0
  for(const {c,r,item,original} of all){
   const t=item.model.tasks[0],s=t.spec
   if(!s.toolsRevision||["pi","studio20"].includes(c.id))continue
   const run=code=>s.git?checkGit(code,s.git):s.shell?checkShell(code,s.shell):s.ops?checkOps(code,s.ops):
    s.junit?checkJUnit(code,s.junit):s.pom?checkPom(code,s.pom):s.owner?checkOwners(code,s):fieldRun(code,s.fieldLab)
   const result=await run(t.answer)
   assert.ok(!result.error,r.key+" "+result.error)
   for(const code of [original.answer,toolMiss(c.id,r.j,t.answer)])assert.ok((await run(code)).error,r.key+" accepted "+code)
   if(s.ops?.mode==="pipeline"){
    const onlySuccess=t.answer.replace("when: always","when: success")
    assert.ok((await run(onlySuccess)).error,r.key+" accepted a conditional handoff")
   }
   if(s.ops?.mode==="docker"){
    assert.equal(result.runs.at(-1).state.rejected,true)
    assert.match((await run(t.answer.replace("test -s app","test -f app"))).error,/empty app/)
    assert.ok(!(await run(t.answer.replace("test -s app","[ -s app ]"))).error)
   }
   if(s.owner){
    const [prompt,answer]=item.edge
    const replay=s.replay.find(([setup])=>prompt.includes(setup.trim()))
    assert.ok(replay&&prompt.endsWith(t.answer))
    const field=prompt.match(/^What is (\S+) after/)[1]
    const column=["a","b","c","observed","shared","held","watch.expired()"].indexOf(field)
    assert.notEqual(column,-1)
    const {lifetime}=checkOwners(t.answer,{...s,replay:[replay]})
    assert.equal(lifetime.at(-1).split(" ")[column],answer)
   }
   if(s.fieldLab){
    const tick=fieldRun(t.answer,{...s.fieldLab,cases:s.fieldLab.cases.slice(-1)}).view[s.predictionTick]
    assert.equal(tick.serial.length,2,r.key)
    assert.equal(String(tick.serial[0]),item.edge[1],r.key)
   }
   count++
  }
  assert.equal(count,140)
 })
 test("Trace the revised JavaScript, functional and regular expression predictions",async()=>{
  // Only run the course author's examples. The built game checks learner
  // submissions in isolated workers, including old answers and near misses.
  const projects=id=>all.filter(x=>x.c.id===id).map(({item})=>item)
  const compact=result=>JSON.stringify(result).replaceAll(",",", ")
  const players=rows=>rows.map(([name,score])=>({name,score}))
  const sample=[
   ["Sam","7","2"],["Show","2","1","3"],[players([["Jo",0]]),0],[[2,6],2,1],
   [async()=>JSON.stringify(players([["Jo",4],["Ali",5],["Jo",7],["Ali",8]])),5],
   [[4,-4,4,2]],[players([["Bo",-1],["Di",-1],["Jo",-2]])],[["Ada","Adi","Ada"]],
   [players([["Lee",0]])],[players([["A",2],["B",9],["A",7]])]
  ]
  for(const {chapter:j,edge,model:{tasks:[t]}} of projects("js")){
   if(j>=5){
    assert.ok(t.l.view&&t.spec.browserLab.tests.length)
    assert.ok(t.answer.includes(edge[1].split(" ")[0]))
    continue // Real DOM, storage and network checks run in checks/browser-check.py.
   }
   const args=sample[j]
   let result
   if(j<3){
    const output=[]
    const log=(...values)=>output.push(values.join(" "))
    new Function("console","prompt","team","index",t.answer)({log},()=>args.shift(),...args)
    result=j===2?output[0]:output.at(-1).split(" ").at(-1)
   }else{
    const fn=new Function(t.answer+"\nreturn "+(t.spec.expr||t.spec.loader?.name||"solve"))()
    const value=await fn(...args)
    result=[()=>compact(value),()=>value.join(", "),()=>String(value),()=>value.join(" and "),
     ()=>String(value.length),()=>typeof value,()=>compact(value[0])][j-3]()
   }
   assert.equal(result,edge[1],edge[0])
  }
  const inputs=[[2,3,4],[-5,2,1],[{volume:8},{volume:0}],[-2,3,-4],[5,3,4,1],
   [[4,7],[6]],[9,12,12,8,2],[50,[1,1]],{active:true,stats:{score:7}},[12,-4,1]]
  for(const {chapter:j,edge,model:{tasks:[t]}} of projects("fp")){
   const value=new Function(t.answer+"\nreturn solve")()(inputs[j])
   const text=j===2?String(value.volume):j===8?inputs[j].stats.score+" and "+value.stats.score:compact(value)
   assert.equal(text,edge[1],edge[0])
  }
  for(const {chapter:j,edge,model:{tasks:[t]}} of projects("regex")){
   const regex=new RegExp(t.answer)
   const word={2:"QR/007",4:"-0.50F",7:"[ERR] X_9",8:"Q:08 ok"}[j]
   if(!word){
    assert.deepEqual(edge.slice(1,4).filter(text=>regex.test(text)),[edge[1]],edge[0])
   }else{
    const groups=regex.exec(word).slice(1)
    const text=j===8?String(groups.length):j===7?groups.join(" and "):groups[j===2?1:0]
    assert.equal(text,edge[1],edge[0])
   }
  }
 })
 test("Trace revised displays, request sequences, dock positions and test coverage",async()=>{
  const checks=[]
  for(const {c,r,item} of all){
   const t=item.model.tasks[0],s=t.spec
   if(!s.interfaceRevision)continue
   const [prompt,correct]=item.edge,f=s.studioFrame
   let answer
   if(s.page){
    assert.ok(s.page.ignoreKey)
    answer=s.page.expected[s.page.typed?2:1]
   }else if(f?.show){
    const evaluate=expr=>new Function("n","start","limit","return "+expr)
    let n=3
    for(let click=0;click<2;click++){
     if(!evaluate(f.blocked)(n,3,8))n=evaluate(f.move)(n,3,8)
    }
    answer=String(evaluate(f.show)(n,3,8))
   }else if(c.id==="studio12"){
    answer=String(Number(s.models.at(-1)[0][5].toFixed(4)))
   }else if(c.id==="back"){
    const requests=s.webTest.inputs[0]
    const handler=new Function(t.answer+"\nreturn handle")()
    const store={}
    if(prompt.startsWith("After accepting"))handler(requests[0],{setHeader(){},end(){}},store)
    const req=requests[r.j%2?2:1]
    assert.ok(prompt.includes(JSON.stringify(req)))
    handler(req,{end(){},setHeader(k,v){if(k==="X-Result")answer=v}},store)
   }else if(c.id==="qa"){
    const result=await m.exports.checkWeb(t.answer.split("\n").reverse().join("\n"),s.webTest)
    assert.equal(result.error,"")
    continue
   }else continue
   assert.equal(answer,correct,prompt)
   checks.push(r.key)
  }
  assert.equal(checks.length,56)
 })
 test("Revised services and tests require the new behavior, including the error middleware",async()=>{
  let count=0
  for(const {c,r,item,original} of all){
   const t=item.model.tasks[0],w=t.spec.webTest
   if(!t.spec.interfaceRevision||!["back","express","qa","jslibs"].includes(w?.kind))continue
   const run=code=>m.exports.checkWeb(code,w,undefined,{_:require("lodash")})
   const solved=await run(t.answer)
   assert.equal(solved.error,"",r.key+" "+solved.error)
   for(const code of [original.answer,interfaceMiss(c.id,r.j,t.answer)]){
    const failed=await run(code)
    assert.match(failed.error,/^(Input |A faulty version still passes)/,r.key+" "+failed.error)
   }
   if(w.kind==="express"&&r.j===6){
    const create=new Function(t.answer+"\nreturn create")()
    const cases=[0,1].map(party=>({method:"POST",path:"/preview",body:{party}}))
    assert.deepEqual(await m.exports.runRouter(create,cases),[[422,{error:"zero"}],[200,{ok:true}]])
   }
   count++
  }
  assert.equal(count,35)
 })
 test("Each web revision rejects the previous solution and a specific valid but wrong program",async()=>{
  const errors=[]
  for(const {c,r,item,original} of all){
   const t=item.model.tasks[0],w=t.spec.webTest
   if(!w?.revision)continue
   // The browser also type-checks these, here execute the emitted JS.
   const run=async code=>w.kind==="ts"?
    m.exports.checkWeb(require("esbuild").transformSync(code,{loader:"ts"}).code,{...w,kind:"js"}):
    m.exports.checkWeb(code,w)
   const ok=await run(t.answer)
   if(ok.error)errors.push([c.id,r.j,"solution",ok.error])
   for(const code of [original.answer,revisionMiss(c.id,r.j,t.answer)]){
    const result=await run(code)
    if(!/^(Input |Run |Check both calls)/.test(result.error))errors.push([c.id,r.j,"negative",result.error])
   }
  }
  assert.deepEqual(errors,[])
 })
 test("Every prediction offers a safe retry, saves once and separates assisted correction from credit",()=>{
  for(const {item} of all){
   const [,right,a,b,why]=item.edge
   for(const [first,second] of [[right],[a,right],[b,right],[a,b],[b]]){
    const v={relay:{}},history=[]
    let calls=0
    const choose=predictionAttempt({...item,finish(answer){
     calls++
     history.push({...finishRelay(v,item,answer,10)})
     return history
    }})
    assert.equal(choose(),undefined,"cannot reveal before a guess")
    assert.equal(calls,0)
    let state=choose(first)
    const saved=JSON.stringify(v)
    if(first!==right){
     assert.equal(state.stage,"retry")
     assert.ok(state.hint&&state.hint!==why,item.courseId+" "+item.p)
     const key=String(right).trim().toLowerCase()
     const hint=state.hint.toLowerCase()
     assert.ok(key.length>=3?!hint.includes(key):!hint.split(/\W+/).includes(key),item.key)
     assert.equal(choose(first),undefined)
     state=choose(second)
     if(second===b){
      assert.equal(state.stage,"review")
      assert.equal(choose(right),undefined)
      state=choose()
     }
    }
    assert.equal(state.stage,"done")
    assert.equal(state.corrected,second===right)
    assert.equal(!!history[0].corrected,second===right)
    assert.equal(v.relay[item.key].predicted,first===right)
    assert.equal(choose(right),undefined)
    assert.equal(choose(),undefined)
    assert.equal(calls,1)
    assert.equal(JSON.stringify(v),saved)
   }
  }
 })
 test("Rounds exclude unfinished chapters, mix old and recent work and rotate through all ten",()=>{
  for(const c of library){
   const v=restoreVoyage(),rs=projects(c)
   assert.equal(rs.length,10)
   assert.equal(relayButton(c,v),"")
   assert.deepEqual(relayRound(c,v),[])
   for(const [i,r] of rs.entries()){
    v.wins[r.key]=true
    const round=relayRound(c,v)
    assert.equal(round.length,Math.min(i+1,3))
    assert.equal(new Set(round).size,round.length)
    assert.ok(round.every(row=>v.wins[row.key]))
   }
   assert.equal(relayPool(c,v).length,10)
   assert.deepEqual(relayRound(c,v).map(r=>r.j),[0,9,5])
   for(let i=0;i<4;i++)for(const r of relayRound(c,v)){
    const item=relayItem(c,r)
    finishRelay(v,item,item.edge[1],i+1)
   }
   assert.match(relayButton(c,v),/10 \/ 10/)
  }
 })
 test("A missed prediction returns after other chapters, without displacing the two oldest",()=>{
  const c=library[0],v=restoreVoyage(),rs=projects(c)
  for(const [i,r] of rs.entries()){
   v.wins[r.key]=true
   const item=relayItem(c,r)
   finishRelay(v,item,item.edge[i===5||i===9?2:1],i+1)
  }
  assert.deepEqual(relayRound(c,v).map(r=>r.j),[0,5,1])
 })
 test("Help and debugging are distinct. Interrupted rounds leave records, scores and scheduled reviews alone",()=>{
  const v=restoreVoyage(),c=library[0],r=projects(c)[0],item=relayItem(c,r)
  v.wins[r.key]=true
  v.learning[r.key+"::0"]={first:false,credit:5,due:500,level:2}
  v.drafts[r.key+"_s0"]="original"
  v.notes.active26=7
  const before=JSON.stringify(v)
  relayEvent(item.relay,"error")
  relayEvent(item.relay,"pass")
  assert.equal(JSON.stringify(v),before)
  assert.deepEqual(finishRelay(v,item,item.edge[1],1),{at:1,helped:false,errors:1,predicted:true})
  assert.match(relayButton(c,v),/1 \/ 1/)
  for(const event of ["hint","solution"]){
   const retry=relayItem(c,r)
   relayEvent(retry.relay,event)
   assert.equal(finishRelay(v,retry,item.edge[1],2).helped,true)
   assert.match(relayButton(c,v),/0 \/ 1/)
  }
  assert.equal(finishRelay(v,relayItem(c,r),item.edge[2],3).predicted,false)
  const progress={idx:0,done:[],language:"Python",drafts:{},voyage:v}
  const restored=readProgress(Buffer.from(JSON.stringify({format:"ByteQuest-1",progress})),21).voyage
  assert.deepEqual(restored.relay,v.relay)
  assert.equal(JSON.stringify({...v,relay:{}}),before)
  assert.deepEqual(restoreVoyage({relay:{bad:{at:2,helped:1},constructor:v.relay[r.key],other:{...v.relay[r.key],errors:-1}}}).relay,{})
 })
}
