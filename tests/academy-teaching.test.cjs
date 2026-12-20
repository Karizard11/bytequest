const {test}=require("node:test")
const assert=require("node:assert/strict")
const {library,plan,prepareGuide}=require("../sequence-audit.cjs").load()
const m={exports:{}}
new Function("module","exports",require("esbuild").buildSync({
 stdin:{contents:"export * from './field-runtime';export * from './decision-lessons'",resolveDir:require("node:path").join(__dirname,"..")},
 format:"cjs",bundle:true,write:false
}).outputFiles[0].text)(m,m.exports)
const {fieldRun,decisions}=m.exports
const ids="ds algo regex fp data science ml solar pi arduino stm32 i2c rs485 modbus netplus devops containers iac sre front react db back qa oop objpy objjava objjs objcs objcpp three blender".split(" ")
const paths=ids.map(id=>library.find(c=>c.id===id))
const lessons=paths.flatMap(c=>c.lessons.slice(0,c.mainCount).filter(r=>r.foundation).map(r=>{
 const model=plan(c.ci,r.p)
 return {c,r,t:model.tasks.at(-1),g:prepareGuide(c,r,model,0),label:c.id+" "+(r.p+1)}
}))
const cards=lessons.filter(({g})=>g.warmup)
if(process.argv.includes("--cards")){
 process.stdout.write(JSON.stringify(cards.map(({c,r})=>[c.ci,r.p])))
 return
}
test("Each path introduces a worked check with two different answers and an explanation",()=>{
 assert.equal(lessons.length,2356)
 assert.equal(cards.length,113)
 assert.equal(new Set(cards.map(({c})=>c.id)).size,32)
 for(const {g,label} of cards){
  const {rule,question,options,right,why}=g.warmup
  assert.ok(rule&&question&&why&&options.includes(right),label)
  assert.equal(options.length,2,label)
  assert.equal(new Set(options).size,2,label)
 }
 for(const {t,label} of lessons){
  assert.ok(t.nextStep&&t.guide.coach&&t.hint&&t.why,label)
  assert.doesNotMatch(t.why,/\bundefined\b|\[object Object\]/,label)
 }
})
test("Prediction and design feedback stay attached to the right problem",()=>{
 const seen=new Set()
 for(const c of paths)for(const r of c.lessons.slice(100,c.mainCount)){
  if(r.reviewIndex==null)continue
  const {tasks,focus}=plan(c.ci,r.p)
  if(!Object.hasOwn(decisions,focus))continue
  assert.deepEqual(tasks.slice(0,2).map(t=>t.why),decisions[focus],focus)
  assert.notEqual(tasks[0].why,tasks[1].why,focus)
  seen.add(focus)
 }
 assert.equal(seen.size,51)
})
test("Named functions, example calls and report keys agree throughout each chapter",()=>{
 const entries=new Map()
 let tasks=0,reports=0,js=0
 for(const {c,r,t,label} of lessons){
  const lab=t.spec.fieldLab
  if(!lab?.entry)continue
  tasks++
  const chapter=c.id+"/"+r.j
  if(!entries.has(chapter)){
   entries.set(chapter,lab.entry)
   const answers=c.lessons.filter(row=>row.j===r.j).map(row=>row.foundation?.task.answer)
   assert.ok(!answers.includes(t.guide.sample),label+" example duplicates a graded solution")
   assert.ok(t.guide.trace&&t.guide.sample!==undefined,label)
  }
  assert.equal(lab.entry,entries.get(chapter),label)
  assert.ok(t.workedRun&&t.answer.includes(lab.entry+"(x)")&&t.guide.sample.includes(lab.entry+"(x)"),label)
  const keys=lab.reportKeys
  if(!keys)continue
  reports++
  assert.equal(new Set(keys).size,keys.length,label)
  assert.equal(lab.resultLabels.length,keys.length,label)
  for(const key of keys)assert.ok(key&&lab.instructions.includes('"'+key+'"')&&t.answer.includes('"'+key+'":'),label)
  if(lab.kind!=="fp")continue
  js++
  const original=t.answer.replace(lab.entry,"original")
  const attempt=body=>fieldRun(original+"\nfunction "+lab.entry+"(x){const obj=original(x);"+body+"}",lab)
  assert.equal(attempt("return Object.fromEntries(Object.entries(obj).reverse())").error,"",label)
  assert.match(attempt("delete obj."+keys[0]+";return obj").error,/keys/,label)
  assert.match(attempt("obj."+keys[0]+"='wrong result';return obj").error,/calculation/,label)
  assert.match(fieldRun(t.answer.replace(lab.entry,"anotherName"),lab).error,/Define/,label)
 }
 assert.equal(tasks,750)
 assert.equal(entries.size,110)
 assert.equal(reports,310)
 assert.equal(js,30)
})
