const {test}=require("node:test")
const assert=require("node:assert/strict")
const {features,scan,load}=require("./sequence-audit.cjs")
const api=load()
const helpers={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './workshop-coach';export * from './first-steps'",resolveDir:__dirname},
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
 for(const [n,src] of [[2,'const zone="Forest";console.log ( zone )'],[4,"Number ( price )"],[7,"if ( 5 <= score ) {} else {}"],[8,'bag.push( "gem" ); console.log( bag.length )']]){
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
