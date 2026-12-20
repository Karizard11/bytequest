const {test}=require("node:test")
const assert=require("node:assert/strict")
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './teaching';export * from './port-runner';export * from './studio-csharp';export * from './report-fields';export * from './field-course';export * from './workshop-batch';export * from './web-exercises'",resolveDir:require("node:path").join(__dirname,"..")},
 platform:"node",bundle:true,write:false
}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,prepareGuide,checkPort,checkDotnet,reportProgram,printLine,fieldFiles,workshopFiles,checkWeb}=m.exports
const studios=library.filter(c=>c.kit&&c.id!=="studio1")
function* exercises(){
 for(const c of studios)for(const r of c.lessons.slice(0,100)){
  const model=plan(c.ci,r.p)
  yield {c,r,model,t:model.tasks.at(-1),label:c.id+" "+(r.p+1)}
 }
}
test("Every Studio path after Debugging starts with a worked warm-up and teaches before asking",()=>{
 const cards=new Set()
 let lessons=0
 for(const {c,r,model,t,label} of exercises()){
  lessons++
  const g=prepareGuide(c,r,model,0)
  if(!r.p){
   const {rule,question,options,right,why}=g.warmup
   assert.ok(rule&&question&&why&&options.includes(right),label)
   assert.equal(new Set(options).size,2,label)
   cards.add(question)
  }
  assert.ok(r.skill.goal.length<=200&&t.nextStep&&t.guide.coach,label)
  if(["studio22","studio34"].includes(c.id)&&r.k!==9){
   const f=model.tasks.at(-2)
   const implementation=f.source.split(c.id==="studio22"?"\n\n":"\nWith a fresh fixture")[0]
   assert.ok(implementation&&t.guide.sample.includes(implementation),label)
  }
 }
 assert.equal(cards.size,44)
 assert.equal(lessons,4400)
})
test("Named native results can move. Missing, repeated, renamed and incorrect values fail",()=>{
 let count=0
 for(const {t,label} of exercises()){
  const {spec,answer}=t,fields=spec.reportFields
  if(!fields)continue
  count++
  const lang=t.l.lang,lines=answer.split("\n")
  const run=code=>(spec.port?checkPort:checkDotnet)(code,spec)
  assert.equal(lines.length,fields.length,label)
  assert.equal(new Set(fields).size,fields.length,label)
  assert.ok(!run(answer).error,label)
  assert.ok(!run([...lines].reverse().join("\n")).error,label)
  const legacy=reportProgram(answer,lang,fields,expr=>printLine(lang,expr))
  assert.ok(!run(legacy).error,label)
  assert.ok(run(lines.slice(1).join("\n")).error.includes(fields[0]),label)
  assert.ok(run(answer+"\n"+lines[0]).error.includes(fields[0]),label)
  assert.ok(run(answer.replace(fields[0],"reportOther")).error,label)
  assert.ok(run(answer.replace(/( := | = ).+/,(_,op)=>op+"987654"+(lines[0].endsWith(";")?";":""))).error,label)
  const files=workshopFiles(t,answer)
  const checker=files["Program.cs"]||files["check.py"]
  for(const key of fields)assert.ok(checker.includes(key),label+" "+key)
 }
 assert.equal(count,840)
})
test("Python chapter functions and report keys agree with every scenario and download",()=>{
 let count=0,reports=0
 const names=new Set()
 for(const {t,label} of exercises()){
  const lab=t.spec.fieldLab
  if(!lab?.entry||lab.entry==="solve")continue
  count++
  names.add(lab.entry)
  assert.ok(t.answer.startsWith("def "+lab.entry+"(x):")&&t.topic.includes(lab.entry+"(x)"),label)
  assert.equal(lab.answer,t.answer)
  const files=fieldFiles(lab)
  assert.ok(files["test_solution.py"].includes("entry = "+JSON.stringify(lab.entry)),label)
  assert.equal(files["Expected.json"],JSON.stringify(lab.expected,null,2),label)
  if(!lab.reportKeys)continue
  reports++
  for(const row of lab.expected)assert.deepEqual(Object.keys(row),lab.reportKeys,label)
  for(const key of lab.reportKeys)assert.ok(t.topic.includes('"'+key+'"')&&t.answer.includes('"'+key+'":'),label)
 }
 assert.equal(count,1100)
 assert.equal(names.size,110)
 assert.equal(reports,660)
})
test("Concurrent jobs use named results and reject missing data or mutated inputs",async()=>{
 let count=0
 for(const {c,t,label} of exercises()){
  if(c.id!=="studio14")continue
  const run=code=>checkWeb(code,t.spec.webTest)
  assert.ok(!(await run(t.answer)).error,label)
  assert.ok((await run("async function solve(schedule){return {}}")).error,label)
  assert.ok((await run(t.answer.replace("return {\n    ","schedule.jobs.pop()\n  return {\n    "))).error,label)
  count++
 }
 assert.equal(count,100)
})
