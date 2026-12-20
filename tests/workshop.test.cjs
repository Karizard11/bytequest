const {test}=require("node:test")
const assert=require("node:assert/strict")
const esbuild=require("esbuild")
const fs=require("node:fs")
const bundle=contents=>esbuild.buildSync({stdin:{contents,resolveDir:process.cwd()},platform:"node",format:"cjs",bundle:true,write:false}).outputFiles[0].text
const mod={exports:{}}
new Function("module","exports","require",bundle("export * from './src/curriculum/catalogue';export * from './project-checks';export * from './project-briefs';export * from './workshop-common';export * from './edge-cases'"))(mod,mod.exports,require)
const {library,plan,projectChecks,projectFor,exerciseIds,cases,projectSpec}=mod.exports
function exercises(c){
 const labs=[]
 for(const r of c.lessons.slice(0,100)){
  const model=plan(c.ci,r.p)
  const t=model.tasks?.at(-1)
  if(t?.spec?.workshopId)labs.push({...t,p:r.p,prediction:model.tasks.length>1&&model.tasks.at(-2).lab?model.tasks.at(-2).answer:null})
 }
 for(let n=0;n<5;n++){
  const checks=projectChecks(c,n),t=checks.at(-1)
  if(t.spec?.workshopId)labs.push({...t,p:100+n,index:checks.length-1,brief:projectFor(c).title})
 }
 return labs
}
const courses=exerciseIds.map(id=>library.find(c=>c.id===id))
const earlier=courses.flatMap(c=>c.lessons.slice(0,100).flatMap(r=>{
 const prior=r.foundation?.recall
 if(!prior?.priorChapter)return []
 const model=plan(c.ci,r.p),current=model.tasks.at(-1)
 const previous=c.lessons.slice(10*(r.j-1),10*r.j).map(row=>row.foundation?.task).filter(t=>t?.spec?.workshopId)
 return [{id:c.id,ci:c.ci,p:r.p,chapter:r.j,prior,model,previous,current}]
}))
if(process.argv.includes("--mixed")){
 process.stdout.write(JSON.stringify(earlier.map(({ci,id,p,prior,model,current,previous})=>({
  ci,id,p,l:prior.l,spec:prior.spec,caption:prior.caption,answer:prior.answer,start:previous[0].answer,
  topic:prior.topic,current:{topic:current.topic,start:current.start,answer:current.answer},
  steps:model.tasks.slice(1,-1).map(t=>t.answer)
 }))))
}else if(process.argv.includes("--cases")){
 const list=courses.flatMap(c=>exercises(c).map(t=>({id:c.id,ci:c.ci,p:t.p,answer:t.answer,start:t.start,sample:t.guide.sample,l:t.l,spec:t.spec,prediction:t.prediction,
  input:t.prediction&&t.spec.replay?plan(c.ci,t.p).tasks.at(-2).source.slice(0,-1-t.guide.sample.length):undefined,index:t.index,brief:t.brief})))
 process.stdout.write(JSON.stringify(list))
}else{
 test("145 previous-chapter coding steps mix a fresh combination into lesson seven",()=>{
  assert.equal(earlier.length,145)
  assert.equal(new Set(earlier.map(row=>row.id)).size,17)
  for(const {id,p,chapter,prior,model,current,previous} of earlier){
   const label=id+" "+p
   assert.equal(p%10,6,label)
   assert.equal(model.revision,"mixed1")
   assert.equal(prior.start,"",label)
   assert.equal(prior.priorChapter,chapter,label)
   assert.equal(model.tasks[0],prior,label)
   assert.equal(model.tasks.length,current.spec.webTest&&["ts","node","jslibs"].includes(id)?2:3,label)
   assert.notEqual(prior.answer,prior.guide.sample,label)
   assert.ok(!previous.some(t=>t.answer===prior.answer),label)
   assert.ok(prior.topic&&prior.why&&prior.hint&&!prior.topic.includes("undefined"),label)
   assert.ok(current.start&&current.start!==current.answer,label)
  }
 })
 function worker(contents,...args){
  const self={}
  let reply
  new Function("require","self","postMessage",...args.map(a=>a[0]),bundle(contents))(require,self,r=>reply=r,...args.map(a=>a[1]))
  return async(t,code,spec=t.spec)=>{
   reply=null
   await self.onmessage({data:{lang:t.l.lang,code,spec,reference:t.answer}})
   assert.ok(reply,t.caption)
   return reply
  }
 }
 const sandbox=worker("import './sandbox';")
 const system=worker("import './language-worker';")
 const sql=worker("import './sqlworker';",["initSqlJs",require("sql.js/dist/sql-wasm-inline.js")])
 const ts=require("typescript")
 const compiler={baseLibrary:["es5","es2015.symbol","es2015.iterable","es2015.core","es2015.collection"].map(s=>fs.readFileSync("node_modules/typescript/lib/lib."+s+".d.ts","utf8")).join("\n")}
 new Function("self","ts",bundle("import './tscheck'"))(compiler,ts)
 const typed=worker("self.compileLesson=compile;import './sandbox';",["compile",compiler.compileLesson])
 test("All 60 database predictions match actual SQLite rows or the named failed constraint",async()=>{
  const SQL=await require("sql.js/dist/sql-wasm-inline.js")()
  const c=courses.find(c=>c.id==="db")
  const rows=exercises(c).filter(t=>t.prediction)
  assert.equal(rows.length,60)
  for(const row of rows){
   const f=plan(c.ci,row.p).tasks.at(-2)
   const db=new SQL.Database()
   try{
    db.run("PRAGMA foreign_keys=ON; CREATE TABLE bases(id INTEGER PRIMARY KEY); INSERT INTO bases VALUES (1),(2),(3);")
    if(f.source.startsWith("An existing tags row")){
     db.run("CREATE TABLE tags(id INTEGER PRIMARY KEY); INSERT INTO tags VALUES(7);")
     db.run(f.source.split("\n").slice(1,-1).join("\n"))
     assert.equal(String(db.exec("SELECT level FROM tags WHERE id=7")[0].values[0][0]),f.answer)
    }else{
     const script=f.source.split("\n").slice(1,-1).join("\n")
     if(["UNIQUE","FOREIGN KEY"].includes(f.answer)){
      assert.throws(()=>db.exec(script),new RegExp(f.answer+" constraint failed"),script)
     }else assert.equal(String(db.exec(script).at(-1).values[0][0]),f.answer,script)
    }
    assert.ok(!f.evaluate("reject").ok)
   }finally{db.close()}
  }
 })
 test("QA forecasts trace the working program on one case and on pairs",()=>{
  const c=courses.find(c=>c.id==="qa")
  const rows=exercises(c).filter(t=>t.prediction)
  assert.equal(rows.length,60)
  for(const row of rows){
   const f=plan(c.ci,row.p).tasks.at(-2)
   const subject=new Function(row.spec.webTest.good+";return subject")()
   const inputs=f.source.split("\n")
   const expected=inputs.length===2?subject(JSON.parse(inputs[1].slice("Expected output for ".length,-"? Use JSON notation.".length))):
    inputs.slice(-3,-1).map(s=>subject(JSON.parse(s)))
   assert.equal(JSON.stringify(expected),f.answer)
   assert.ok(!f.evaluate("null").ok)
  }
 })
 test("Page prediction text follows the actual state before and after reset",()=>{
  for(const c of courses.filter(c=>["react","front"].includes(c.id))){
   const traces=exercises(c).filter(t=>t.prediction)
   // React lesson 19 asks about stable keys instead of tracing output.
   assert.equal(traces.length,c.id==="react"?59:60)
   assert.equal(exercises(c).filter(t=>t.spec.pageTrace).length,60)
   for(const t of traces){
    const {expected,reset}=t.spec.pageTrace.page
    assert.equal(t.prediction,reset?expected.at(-1)+"\n"+expected[0]:expected.at(-1))
    const f=plan(c.ci,t.p).tasks.at(-2)
    assert.ok(f.source.includes(t.guide.sample))
    if(reset)assert.ok(!f.evaluate(expected.at(-1)).ok)
   }
  }
 })
 test("A migration must preserve existing records and constrain later updates",async()=>{
  const task=exercises(courses.find(c=>c.id==="db")).find(t=>t.p===39)
  const deleted=await sql(task,"DELETE FROM bookings;\n"+task.answer)
  assert.match(deleted.error,/Preserve both/)
  const loose=await sql(task,task.answer.replace("CHECK (confirmed IN (0,1))",""))
  assert.match(loose.error,/Reject confirmed/)
 })
 test("A passing QA example must expose each requested fault",async()=>{
  const task=exercises(courses.find(c=>c.id==="qa")).find(t=>t.p===9)
  const single=await sandbox(task,task.answer.split("\n")[0])
  assert.match(single.error,/faulty version/)
  const wrong=await sandbox(task,"check(50, 12345);")
  assert.match(wrong.error,/working version/)
 })
 for(const c of courses)test(c.id+" · forecast, debugging and independent projects",async()=>{
  const rows=exercises(c)
  assert.equal(rows.length,c.id==="cs"?57:c.id==="js"?53:c.id==="rust"?71:75)
  assert.equal(c.lessons.filter(r=>r.foundation?.mode==="Mini-project").length,10)
  for(const r of c.lessons.slice(100,c.mainCount)){
   for(const t of plan(c.ci,r.p).tasks){
    if(t.choices)assert.equal(new Set(t.choices).size,3,c.id+r.p)
    if(t.lab){
     assert.ok(t.evaluate(t.answer).ok)
     assert.ok(!t.evaluate("").ok)
    }
   }
  }
  for(const t of rows){
   const place=c.id+" "+t.p
   assert.notEqual(t.start,t.answer,place)
   if(t.p>=100||t.p%10===9)assert.equal(t.start,"",place)
   if(t.prediction){
    const f=plan(c.ci,t.p).tasks.at(-2)
    assert.ok(f.evaluate(f.answer).ok&&!f.evaluate("").ok,place)
   }
   if(t.l.view||["php","ruby"].includes(c.id))continue
   const run=c.id==="db"?sql:["go","rust","lua"].includes(c.id)?system:c.id==="ts"?typed:sandbox
   const spec=t.p<100&&t.p%10===9?projectSpec(t.spec,cases[c.id][Math.floor(t.p/10)]):t.spec
   const answer=await run(t,t.answer,spec)
   assert.ok(!answer.error,place+" "+answer.error+"\n"+t.answer)
   const start=await run(t,t.start,spec)
   assert.ok(start.error,place+" starter passed\n"+t.start)
   if(t.spec.replay&&t.prediction){
    const q=plan(c.ci,t.p).tasks.at(-2)
    const fixture=q.source.slice(0,-1-t.guide.sample.length)
    const check=await run(t,t.guide.sample,{replay:[[fixture,t.prediction]]})
    assert.ok(!check.error,place+" "+check.error)
   }
  }
 })
}
