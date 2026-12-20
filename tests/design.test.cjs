const {test}=require("node:test")
const assert=require("node:assert/strict")
const esbuild=require("esbuild")
const bundle=contents=>esbuild.buildSync({stdin:{contents,resolveDir:process.cwd()},platform:"node",format:"cjs",bundle:true,write:false}).outputFiles[0].text
const mod={exports:{}}
new Function("module","exports","require",bundle("export * from './src/curriculum/catalogue';export * from './project-checks';export * from './project-briefs';export * from './design-course';export * from './design-systems';export * from './edge-cases'"))(mod,mod.exports,require)
const {library,plan,projectChecks,projectFor,designIds,burst,cases}=mod.exports
const records=[]
for(const c of library.filter(c=>designIds.includes(c.id))){
 const common={id:c.id,ci:c.ci,brief:projectFor(c).title}
 for(const r of c.lessons.slice(0,100)){
  if(!r.foundation)continue
  const tasks=plan(c.ci,r.p).tasks
  const prior=tasks.find(t=>t.priorChapter)
  records.push({...common,p:r.p,task:tasks.at(-1),steps:tasks.slice(prior?1:0,-1),prior})
 }
 for(let n=0;n<5;n++){
  const checks=projectChecks(c,n)
  records.push({...common,p:n+100,task:checks.at(-1),steps:[],index:checks.length-1})
 }
}
const mixed=records.filter(item=>item.prior)
if(process.argv.includes("--mixed")){
 process.stdout.write(JSON.stringify(mixed.map(({id,ci,p,task,prior,steps})=>{
  const previous=records.find(row=>row.id===id&&row.p===p-10).task
  return {id,ci,p,answer:prior.answer,l:prior.l,spec:prior.spec,caption:prior.caption,topic:prior.topic,start:previous.answer,
   current:{topic:task.topic,answer:task.answer,start:task.start},
   steps:steps.map(t=>t.choices?{choice:t.choices.indexOf(t.answer)}:t.answer)}
 })))
}else if(process.argv.includes("--cases")){
 process.stdout.write(JSON.stringify(records.map(({task,steps,...row})=>({...row,l:task.l,sample:task.workedRun?task.guide.sample:undefined,answer:task.answer,start:task.start,spec:task.spec,lab:task.lab,steps:steps.map(t=>({answer:t.answer,choice:t.choices?.indexOf(t.answer)}))}))))
}else{
 const worker={}
 let reply
 new Function("self","Sk","postMessage","require",bundle("import './sandbox'"))(worker,require("skulpt"),r=>reply=r,require)
 async function run(t,code){
  reply=null
  await worker.onmessage({data:{lang:t.l.lang,poly:t.l.poly,code,spec:t.spec}})
  return reply
 }
 test("Warm cache, no traffic, overload and nearest rank",()=>{
  assert.deepEqual(burst({requests:9,hits:1,workers:2,queue:4,ms:10}),{misses:8,accepted:6,errors:2,p95:30,cost:14,times:[1,10,10,20,20,30,30]})
  assert.equal(burst({requests:0,hits:0,workers:1,queue:1,ms:10}).p95,0)
  assert.equal(burst({requests:20,hits:19,workers:1,queue:1,ms:10}).p95,1)
 })
 test("Objects must protect their field and previews must leave both instances unchanged",async()=>{
  for(const id of ["objjava","objcs","objcpp"]){
   const {task:t}=records.find(r=>r.id===id&&r.p===39)
   const expose=t.answer.replace("private","public")
   assert.match((await run(t,expose)).error,/private/)
   const preview=t.answer.replace(/preview\(int n\) \{/,m=>m+"\n    "+(id==="objcpp"?"this->":"this.")+"credit = 0;")
   assert.ok((await run(t,preview)).error,id)
  }
 })
 test("A preview runs a full level and locates the first broken move",async()=>{
  const {task:t}=records.find(r=>r.id==="game"&&r.p===9)
  const result=await run(t,t.answer.replace("!s.collected","true"))
  assert.match(result.error,/move .*points/)
  assert.equal(result.replay.length,t.spec.webTest.inputs[0].moves.length+1)
 })
 test("A handoff must respond to the revised brief",()=>{
  for(const id of ["workai","vibeai","promptai","skillai"]){
   const items=records.filter(r=>r.id===id)
   for(let j=0;j<10;j++){
    const t=items[j*10+9].task
    const bad={workai:s=>s+" Dana",vibeai:s=>s.replace(/Button: .*/,"Button: Go"),promptai:s=>s.replace("supplied","unverified"),skillai:s=>s.replace("Exclude booking","Include booking")}[id]
    assert.ok(!t.evaluate(bad(t.answer)).ok,id+j)
    const a=items[j*10+2].task
    assert.ok(!a.evaluate(a.answer.replace("missing unknown","missing guess")).ok,id+j)
    assert.ok(!a.evaluate(a.answer.replace("keep ","keep internal ")).ok,id+j)
   }
  }
 })
 test("162 mixed design exercises reject last chapter’s single solution",async()=>{
  assert.equal(mixed.length,162)
  for(const {id,p,prior:t,ci} of mixed){
   const label=id+" "+p
   assert.equal(plan(ci,p).tasks[0],t)
   assert.equal(t.priorChapter,Math.floor(p/10))
   assert.equal(p%10,6)
   assert.equal(t.start,"",label)
   assert.ok(t.topic&&!t.topic.includes("undefined")&&t.hint&&t.why,label)
   assert.ok(!records.some(r=>r.id===id&&r.task.answer===t.answer),label)
   if(library[ci].ai){
    const solve=new Function(t.answer+";return "+t.spec.webTest.entry)()
    const inputs=t.spec.webTest.inputs
    assert.equal(inputs.length,12)
    assert.deepEqual(inputs.map(solve),inputs.map((_,i)=>i<2),label)
   }
   if(t.l.model)continue
   const wrong=records.find(row=>row.id===id&&row.p===p-10).task.answer
   const result=await run(t,t.answer)
   assert.ok(!result.error,label+" "+result.error)
   assert.ok((await run(t,wrong)).error,label)
  }
 })
 for(const id of designIds)test(id+" · exercises, counterexamples and capstones",async()=>{
  const items=records.filter(row=>row.id===id)
  const c=library[items[0].ci]
  assert.equal(items.length,c.ai?105:75)
  assert.equal(cases[id].length,10)
  for(const {task:t,p,steps} of items){
   const label=id+" "+p
   assert.equal(t.spec.workshopId,id,label)
   assert.notEqual(t.start,t.answer,label)
   if(p>=100||p%10===9)assert.equal(t.start,"",label)
   for(const f of steps){
    if(f.choices)assert.equal(new Set(f.choices).size,3,label)
    else assert.ok(f.evaluate(f.answer).ok&&!f.evaluate("").ok,label)
   }
   if(t.lab){
    assert.ok(t.evaluate(t.answer).ok,label)
    assert.ok(!t.evaluate(t.start).ok,label+" starter passed")
    continue
   }
   if(t.l.model)continue
   const result=await run(t,t.answer)
   assert.ok(result&&!result.error,label+" "+result?.error+"\n"+t.answer)
   const initial=await run(t,t.start)
   assert.ok(initial.error,label+" starter passed\n"+t.start)
   if(t.spec.webTest?.kind==="change"&&p<100){
    const w=t.spec.webTest
    if(p%10===9){
     const edge=cases[id][Math.floor(p/10)]
     const input=w.inputs.find(x=>edge[0].includes(JSON.stringify(x)))
     assert.equal(JSON.stringify(new Function("x",t.answer+";return "+w.entry+"(x)")(input)),edge[1],label)
    }else{
     const change=steps.find(s=>s.choices)
     if(change){
      const entry=w.inputs.find(x=>change.prompt.includes(JSON.stringify(x)))
      assert.equal(JSON.stringify(new Function("x",t.answer+";return "+w.entry+"(x)")(entry)),change.answer,label)
     }
     const f=steps.find(s=>s.lab)
     const call=f.source.match(/What does \w+\((.*)\) return\?/)
     assert.ok(call,label+" missing prediction input")
     const row=JSON.parse(call[1])
     assert.ok(w.inputs.some(x=>JSON.stringify(x)===JSON.stringify(row)),label+" unknown prediction input")
     assert.equal(JSON.stringify(new Function("x",t.guide.sample+";return "+w.entry+"(x)")(row)),f.answer,label)
    }
   }
  }
 })
}
