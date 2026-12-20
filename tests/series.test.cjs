const {test}=require("node:test")
const assert=require("node:assert/strict")
const {buildSync}=require("esbuild")
const bundle=contents=>buildSync({stdin:{contents,resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text
const m={exports:{}}
new Function("module","exports","require",bundle("export * from './studio-router';export * from './series-sql';export * from './ops-engine';export * from './series-delivery';export * from './src/curriculum/catalogue';export * from './project-briefs';export * from './project-checks';export * from './edge-cases';export * from './series-course';export * from './field-course'"))(m,m.exports,require)
const {library,plan,projectFor,projectChecks,cases,seriesIds,fieldFiles}=m.exports
const records=[]
for(const c of library.filter(c=>seriesIds.includes(c.id))){
 const common={ci:c.ci,id:c.id,brief:projectFor(c).title}
 for(const r of c.lessons.slice(0,100)){
  const tasks=plan(c.ci,r.p).tasks
  records.push({...common,p:r.p,task:tasks.at(-1),steps:tasks.slice(0,-1)})
 }
 for(let n=0;n<5;n++){
  const checks=projectChecks(c,n)
  records.push({...common,p:n+100,task:checks.at(-1),steps:[],index:checks.length-1})
 }
}
if(process.argv.includes("--cases")){
 process.stdout.write(JSON.stringify(records.map(({task,steps,...row})=>({...row,l:task.l,answer:task.answer,start:task.start,scaffold:task.scaffold,reproduce:task.reproduce,spec:task.spec,lab:task.lab,steps:steps.map(t=>({answer:t.answer,choice:t.choices?.indexOf(t.answer)}))}))))
}else{
 test("All 90 Express forecasts agree with their executed request logs",async()=>{
  let count=0
  for(const {task,steps} of records.filter(t=>t.id==="studio24"&&t.steps.length)){
   const {source,requests,field}=task.spec.routeTrace
   const create=new Function(source+"\nreturn create")()
   const [status,data]=(await m.exports.runRouter(create,requests)).at(-1)
   assert.equal(String(field?data[field]:status),steps.at(-1).answer,source)
   count++
  }
  assert.equal(count,90)
 })
 test("All 90 workflow predictions match the delivery engine",()=>{
  const {rehearsal,simulate}=m.exports
  const prompts=new Set()
  for(let j=0;j<10;j++)for(let k=0;k<9;k++){
   const {f,program,target,key,forecast}=rehearsal(j,k)
   const actual=simulate("pipeline",program,f).state.jobs[target][key]
   assert.equal(actual,forecast[1],forecast[0])
   prompts.add(forecast[0])
  }
  assert.equal(prompts.size,90)
 })
 test("All 90 ledger forecasts match SQLite",async()=>{
  const SQL=await require("sql.js/dist/sql-wasm-inline.js")()
  const prompts=new Set()
  for(let j=0;j<10;j++)for(let k=0;k<9;k++){
   const {script,want}=m.exports.sqlPreview(j,k)
   const db=new SQL.Database()
   try{
    if(want==="reject")assert.throws(()=>db.exec(script),/constraint failed/i)
    else assert.equal(db.exec(script).at(-1).values[0][0],want,script)
    prompts.add(script)
   }finally{db.close()}
  }
  assert.equal(prompts.size,90)
 })
 for(const id of seriesIds)test(id+" · distinct exercises, forecasts and chapter contracts",()=>{
  const items=records.filter(r=>r.id===id)
  const c=library[items[0].ci]
  assert.equal(items.length,105)
  assert.equal(cases[id].length,10)
  if(c.kit)assert.ok(library.some(parent=>parent.id===c.parentPath),id+" parent")
  const keys=new Set(),signatures=new Set(),forecasts=new Set()
  for(const {p,task:t,steps} of items){
   const label=id+" "+p
   assert.ok(t.answer.trim()&&t.answer!==t.start,label)
   if(p>=100||p%10===9)assert.equal(t.start,"",label)
   if(p<100){
    const r=c.lessons[p]
    assert.equal(r.foundation.mode==="Mini-project",p%10===9,label)
    assert.ok(!keys.has(r.key),label)
    keys.add(r.key)
    if(c.kit)assert.ok(!/^r\d+_/.test(r.key),label)
    const signature=JSON.stringify([...steps,t].map(x=>[x.source||x.prompt||x.topic,x.answer,x.start]))
    assert.ok(!signatures.has(signature),label+" duplicate")
    signatures.add(signature)
   }
   for(const f of steps){
    if(f.choices)assert.equal(new Set(f.choices).size,3,label)
    else{
     assert.ok(!forecasts.has(f.source),label+" duplicate forecast")
     forecasts.add(f.source)
     assert.ok(f.evaluate(f.answer).ok&&!f.evaluate("").ok&&!f.evaluate("wrong output").ok,label)
    }
   }
   if(t.lab){
    assert.ok(t.evaluate(t.answer).ok&&!t.evaluate(t.start).ok,label)
   }else{
    assert.ok(t.spec&&t.l.lang,label)
    const lab=t.spec.fieldLab
    if(lab){
     assert.equal(lab.expected.length,3,label)
     assert.equal(lab.cases.length,3,label)
     assert.equal(lab.blind,p>=100||p%10===9,label)
     assert.deepEqual(JSON.parse(fieldFiles(lab)["Scenarios.json"]),lab.cases)
    }
   }
  }
 })
}

if(!process.argv.includes("--cases")){
 test("All 50 series mix nine prior chapters with current work. All 320 partial examples remain optional",()=>{
  let scaffolds=0,debug=0
  for(const id of seriesIds){
   const c=library.find(c=>c.id===id)
   const rows=c.lessons.slice(0,100)
   assert.equal(rows.filter(r=>r.foundation.recall).length,9,id)
   for(const r of rows){
    const model=plan(c.ci,r.p),t=model.tasks.at(-1)
    if(r.j&&r.k===6){
     const f=model.tasks[0]
     assert.equal(f,r.foundation.recall)
     assert.equal(model.revision,"mixed1")
     assert.equal(f.caption,"Recall · "+c.units[r.j-1].title)
     assert.notEqual(f,t)
     assert.ok(f.source&&f.why&&f.hint)
     if(t.spec.dotnet){
      const past=rows[r.p-7].foundation.task
      assert.ok(f.source.includes(past.spec.replay.at(-1)[0]))
      assert.equal(f.answer,past.spec.replay.at(-1)[1].split("\n")[0])
     }
    }
    if(t.scaffold){
     assert.ok([4,5,8].includes(r.k))
     assert.equal(t.start,"")
     assert.notEqual(t.scaffold,t.answer)
     scaffolds++
    }
    if(t.reproduce){
     assert.ok(t.start&&t.start!==t.answer)
     assert.equal(model.mode,"Debug")
     debug++
    }
   }
  }
  assert.equal(scaffolds,320)
  assert.equal(debug,680)
 })
 test("All 110 paths revisit earlier work before the current task",()=>{
  let code=0,typed=0
  for(const c of library){
   const seen=new Set()
   const begin=c.id==="js"?6:c.id==="cs"?4:1
   for(let j=begin;j<10;j++){
    const p=j*10+6,prior=c.lessons[p].foundation.recall
    const model=plan(c.ci,p)
    assert.equal(model.revision,"mixed1",c.id+" "+p)
    assert.ok(prior&&prior===model.tasks[0]&&model.tasks.length>1)
    assert.notEqual(model.tasks.at(-1),prior)
    assert.equal(prior.start,"")
    if(prior.priorChapter){
     code++
     assert.equal(prior.priorChapter,j)
     assert.ok(prior.application&&prior.topic&&prior.hint)
    }else{
     typed++
     assert.equal(prior.file,"Prediction.txt")
     assert.ok(!seen.has(prior.source),c.id+" "+p)
     seen.add(prior.source)
    }
   }
  }
  assert.equal(code,442)
  assert.equal(typed,540)
 })
 test("Typed prediction feedback and hints keep the explanation for after submission",()=>{
  let checked=0,paths=0
  for(const c of library){
   const before=checked
   for(const r of c.lessons.slice(0,c.mainCount)){
    if(r.kind==="Existing")continue
    for(const t of plan(c.ci,r.p).tasks){
     if(t.file!=="Prediction.txt")continue
     const label=c.id+" · "+r.p
     assert.ok(t.evaluate(t.answer).ok,label)
     for(const input of ["","wrong output"]){
      const result=t.evaluate(input)
      assert.ok(!result.ok&&result.error,label)
      if(t.answer.length>=3){
       assert.ok(!result.error.includes(t.answer),label+" failure reveals "+t.answer)
       assert.ok(!t.hint.includes(t.answer),label+" hint reveals "+t.answer)
      }
     }
     checked++
    }
   }
   if(checked>before)paths++
  }
  assert.ok(checked>=7412)
  assert.equal(paths,110)
  const storage=plan(library.find(c=>c.id==="studio27").ci,26).tasks[0]
  assert.equal(storage.answer,"07")
  assert.ok(!storage.evaluate("7").ok)
 })
}
