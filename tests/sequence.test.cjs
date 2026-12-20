// Exercise the same pre-question guide as study26, including refreshed pages.
const {test}=require("node:test")
const assert=require("node:assert/strict")
const {buildSync}=require("esbuild")
const m={exports:{}}
new Function("module","exports","require",buildSync({
 stdin:{contents:"export * from './src/curriculum/catalogue';export * from './teaching';export * from './basics-recall'",resolveDir:process.cwd()},
 platform:"node",bundle:true,write:false
}).outputFiles[0].text)(m,m.exports,require)
const {library,plan,prepareGuide,recallExamples}=m.exports
const course=id=>library.find(c=>c.id===id)
const typed=t=>t.file==="Prediction.txt"
const text=guide=>[guide.idea,guide.sample,guide.trace,...(guide.changes||[]).flat()].join("\n")
const label=(c,r)=>c.id+" lesson "+(r.p+1)
function earlier(c,r){
 if(r.kind==="Existing"){
  const l=c.base.lessons[r.old]
  return [{sample:l.example,idea:l.why,trace:l.because}]
 }
 const model=plan(c.ci,r.p)
 return model.tasks.flatMap((t,i)=>t===r.foundation?.recall?[]:[prepareGuide(c,r,model,i)]).filter(Boolean)
}

test("All predictions and choices have instruction, a sample and a trace before the first attempt",()=>{
 let predictions=0,choices=0,lessons=0,operations=0
 const paths=new Set()
 for(const c of library)for(const r of c.lessons.slice(0,c.mainCount)){
  lessons++
  if(r.kind==="Existing"){
   const l=c.base.lessons[r.old]
   assert.ok(l.example&&l.why&&l.read&&l.options?.length,label(c,r))
   continue
  }
  const model=plan(c.ci,r.p)
  for(const [i,t] of model.tasks.entries()){
   if(!typed(t)&&!t.choices)continue
   const guide=prepareGuide(c,r,model,i),where=label(c,r)
   for(const key of ["idea","sample","trace"])assert.ok(guide?.[key]?.trim(),where+" missing "+key)
   if(t.choices){choices++;continue}
   paths.add(c.id)
   predictions++
   if(t.reportOperation){
    if(t.exampleInput!==undefined){
     assert.ok(t.exampleInput<3,where+" demonstrates a held-out input")
     assert.notEqual(t.exampleInput,t.predictionInput,where+" demonstrates the question input")
     const fn=t.source.match(/def solve\(x\):[\s\S]+?(?=\nresult = solve\(x\))/)
     assert.ok(fn&&guide.sample.includes(fn[0]),where+" demonstrates another function")
     assert.ok(guide.trace.includes("solve returns"),where)
    }
    operations++
    assert.ok(guide.trace.includes(t.reportOperation),where+" "+t.reportOperation)
   }
   // Do not make the learner click through an identical guide twice.
   if(t.guide&&model.tasks[i+1]?.guide===t.guide)
    assert.equal(prepareGuide(c,r,model,i+1),guide,where+" repeated guide")
  }
 }
 assert.equal(paths.size,110)
 assert.ok(predictions>=7412&&choices>=1675&&operations>=1683)
 console.log({lessons,predictions,choices,operations})
})

test("Every mixed review draws on the completed chapter or an earlier lesson",()=>{
 let code=0,questions=0
 for(const c of library)for(const r of c.lessons.slice(0,100)){
  const t=r.foundation?.recall
  if(!t)continue
  const model=plan(c.ci,r.p),where=label(c,r),end=r.p-6
  assert.equal(model.tasks[0],t,where)
  assert.equal(end%10,0,where)
  const g=prepareGuide(c,r,model,0)
  if(typed(t)){
   questions++
   assert.ok(t.prerequisiteLessons?.length,where)
   for(const n of t.prerequisiteLessons){
    assert.ok(Number.isInteger(n)&&n>=1&&n<=end,where+" references "+n)
    assert.ok(earlier(c,c.lessons[n-1]).length,where)
   }
   assert.doesNotMatch(g.idea,/use the previous chapter to reason|use an earlier skill on a new example/i,where)
   assert.ok(t.evaluate(t.answer).ok&&!t.evaluate("wrong answer").ok,where)
  }else{
   code++
   assert.equal(t.priorChapter,end/10,where)
   const samples=c.lessons.slice(end-10,end).flatMap(row=>earlier(c,row))
    .flatMap(x=>[x.sample,...(x.changes||[]).map(v=>v[1])])
   assert.ok(samples.includes(g.sample),where+" no earlier worked example")
  }
 }
 assert.equal(questions,540)
 assert.equal(code,442)
})

// Check language features against actual learner-facing instruction.
// A previous recall or a hidden solution cannot introduce a new operation.
test("Foundation review syntax is visible before the chapter boundary",()=>{
 const features={
  html:code=>[...code.matchAll(/<([a-z0-9]+)|\s([a-z-]+)(?:=|(?=>))/gi)].map(m=>m[1]?"<"+m[1]:m[2]),
  css:code=>[...code.matchAll(/\b([a-z-]+)\s*:|\[([a-z-]+)=|\d(rem|fr)\b/g)].map(m=>m[1]||m[2]||m[3]),
  sql:code=>code.match(/\b(?:AND|DISTINCT|SUM|COUNT|CASE|WHEN|LIKE|ORDER BY|DESC|LIMIT|IS NULL|MAX|MIN|SUBSTR|UPPER|AVG)\b/gi)||[],
  linux:code=>code.match(/\b(?:mkdir|basename|printf|set|cd|cat|echo|wc|grep|sort|uniq|cp|if|else|test)\b|-[a-z]+|\$[\d#?]|>>|\|\|/g)||[]
 }
 for(const [id,extract] of Object.entries(features)){
  const c=course(id)
  for(const [j,row] of recallExamples[id].entries()){
   const r=c.lessons[16+j*10],t=r.foundation.recall
   const prior=c.lessons.slice(0,(j+1)*10).flatMap(row=>earlier(c,row)).map(text).join("\n").toLowerCase()
   const code=row[0]
   assert.ok(t.source.includes(code))
   for(const feature of extract(code))
    assert.ok(prior.includes(feature.toLowerCase()),label(c,r)+" first use of "+feature)
  }
 }
})

test("Earlier lessons explain the operation in the reading step",()=>{
 for(const [id,n,pattern] of [
  ["py",82,/key=len/],["data",6,/max finds/],["algo",63,/zip pairs/],["ds",43,/sorted puts/],
  ["back",42,/slice counts/],["front",51,/startsWith checks/],["react",52,/join/],["fp",21,/some checks/]
 ]){
  const c=course(id),r=c.lessons[n-1]
  assert.match(c.base.lessons[r.old].read,pattern,label(c,r))
 }
})

test("Early traps stay explained or out of the question",()=>{
 assert.match(course("db").lessons[46].foundation.recall.answer,/ALTER TABLE bookings ADD COLUMN revision/)
 for(const [id,n,pattern] of [
  ["ts",6,/Math\.max keeps/],["ts",56,/distance from zero/],["ts",66,/Array\.isArray/],
  ["node",76,/filter keeps/],["db",1,/COUNT\(\*\) counts/],["cpp",127,/fallback/],
  ["studio2",1,/signed-in account/],["studio6",1,/COUNT\(\*\) counts/],["studio22",41,/write_text saves/],
  ["studio24",31,/Number\.isInteger checks/],["studio37",51,/subspan\(1\) skips/],
  ["studio42",11,/toIntOrNull/],["studio42",61,/map applies/],["studio44",11,/tryParse/]
 ]){
  const c=course(id),r=c.lessons[n-1],model=plan(c.ci,r.p),i=model.tasks.findIndex(typed)
  assert.ok(i>=0,label(c,r))
  assert.match(text(prepareGuide(c,r,model,i)),pattern,label(c,r))
 }
 for(const [id,n,pattern] of [
  ["linux",17,/mkdir|basename/],["sql",17,/count\(/i],["css",37,/flex:/],
  ["html",47,/<ul>/],["studio21",17,/newPlot/],["studio24",27,/\?\?/]
 ])assert.doesNotMatch(course(id).lessons[n-1].foundation.recall.source,pattern,id)
})

test("Portable examples supply a demonstration separate from the prediction input",()=>{
 for(let i=28;i<=45;i++){
  const c=course("studio"+i)
  for(const r of c.lessons.slice(0,100)){
   for(const t of plan(c.ci,r.p).tasks.filter(typed)){
    assert.ok(!t.source.includes(t.guide.sample),label(c,r)+" repeats the example")
   }
  }
 }
})
