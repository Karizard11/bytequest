const {test}=require("node:test")
const assert=require("node:assert/strict")
const {library,plan,prepareGuide}=require("../sequence-audit.cjs").load()
const ids="node ts jslibs cs cpp java rust go lua ruby php game arch solid patterns systems workai promptai vibeai engai trainai llmai ragai agentai skillai evalai".split(" ")
const lessons=ids.flatMap(id=>{
 const c=library.find(course=>course.id===id)
 return c.lessons.slice(0,100).filter(r=>r.foundation).map(r=>{
  const m=plan(c.ci,r.p)
  return {c,r,t:m.tasks.at(-1),g:prepareGuide(c,r,m,0),label:id+" "+(r.p+1)}
 })
})
const cards=lessons.filter(({g})=>g.warmup)
if(process.argv.includes("--cards")){
 process.stdout.write(JSON.stringify(cards.map(({c,r})=>[c.ci,r.p])))
 return
}
test("Each applied path starts with an unscored explanation and two different choices",()=>{
 assert.equal(cards.length,98)
 assert.equal(new Set(cards.map(({c})=>c.id)).size,26)
 for(const {g,label} of cards){
  const {question,rule,options,right,why}=g.warmup
  assert.ok(rule&&question&&why,label)
  assert.equal(options.length,2,label)
  assert.equal(new Set(options).size,2,label)
  assert.ok(options.includes(right),label)
 }
})
test("Named exercises agree on the function, inputs, output fields and draft instructions",()=>{
 let named=0,reviews=0,native=0,python=0,reports=0,runs=0
 assert.equal(lessons.length,2098)
 for(const {r,t,label} of lessons){
  assert.ok(t.nextStep&&r.foundation.guide.coach,label)
  assert.notEqual(t.hint,t.why,label)
  assert.doesNotMatch(t.why||"",/\[object Object\]/,label)
  const {fields,readout,fieldLab:lab,webTest:w}=t.spec
  if(t.workedRun){
   runs++
   assert.ok(t.guide.sample&&t.guide.trace,label)
  }
  if(w?.entry){
   named++
   for(const src of [t.answer,t.guide.sample,w.reference,t.start].filter(Boolean))
    assert.ok(src.includes("function "+w.entry+"("),label)
   assert.ok(t.topic.includes(w.entry),label)
  }
  const earlier=r.foundation.recall
  if(earlier?.spec?.webTest?.entry){
   reviews++
   assert.ok(earlier.guide.sample.includes(earlier.spec.webTest.entry),label)
  }
  if(fields){
   native++
   assert.equal(new Set(fields).size,fields.length,label)
   for(const key of fields)assert.ok(readout.includes(key)&&t.topic.includes(key)&&t.answer.includes(key),label)
   assert.ok(t.guide.changes.some(row=>row[0]==="Store results"),label)
  }
  if(lab?.entry&&lab.entry!=="solve"){
   python++
   assert.ok(t.answer.includes("def "+lab.entry+"(x)"),label)
   if(lab.reportKeys){
    reports++
    for(const value of lab.expected)assert.deepEqual(Object.keys(value),lab.reportKeys,label)
   }
  }
 }
 assert.deepEqual({named,reviews,native,python,reports,runs},{named:655,reviews:117,native:143,python:315,reports:180,runs:1193})
})

test("Assistant practice diagnoses private fields, absent data, duplicates and incorrect formats",()=>{
 let count=0
 for(const {t,label} of lessons){
  if(t.file!=="instructions.txt")continue
  const check=(draft,message)=>{
   const result=t.evaluate(draft)
   assert.equal(result.ok,false,label)
   assert.match(result.error,message,label)
   assert.ok(result.bars.some(([,score])=>!score),label)
  }
  assert.ok(t.evaluate(t.answer).ok,label)
  check(t.answer.replace("keep ","keep internal "),/internal/)
  check(t.answer.replace("missing unknown","missing guess"),/second record/)
  check(t.answer+"\nmissing unknown",/Two lines/)
  check(t.answer.replace(/format .+$/,"format table"),/json/)
  check(t.answer.replace(/format .+$/,""),/format line/)
  count++
 }
 assert.equal(count,200)
})
