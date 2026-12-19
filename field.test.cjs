const {test}=require("node:test")
const assert=require("node:assert/strict")
const {buildSync}=require("esbuild")
const mod={exports:{}}
const code=buildSync({stdin:{resolveDir:process.cwd(),contents:"export * from './paths26';export * from './project-briefs';export * from './project-checks';export * from './field-runtime';export * from './field-course'"},format:"cjs",write:false,bundle:true}).outputFiles[0].text
new Function("module","exports",code)(mod,mod.exports)
const {library,plan,projectFor,fieldRun,projectChecks,fieldFiles}=mod.exports
const ids="pi arduino stm32 i2c rs485 modbus netplus data science ml solar ds algo fp regex".split(" ")
const courses=ids.map(id=>library.find(c=>c.id===id))
function tasks(c){
 const rows=c.lessons.slice(0,100).filter(r=>r.kind!=="Existing")
 const checks=rows.map(r=>({...plan(c.ci,r.p).tasks.at(-1),p:r.p,led:r.foundation.forecast?.answer}))
 for(let i=0;i<5;i++)checks.push({...projectChecks(c,i).at(-1),p:100+i})
 return checks
}
if(process.argv.includes("--cases")){
 const cases=courses.flatMap(c=>tasks(c).map(({p,spec,l,answer,start,guide,led})=>({id:c.id+p,ci:c.ci,brief:p===100?projectFor(c).title:undefined,p,led,spec,l,answer,start,sample:guide.sample})))
 process.stdout.write(JSON.stringify(cases))
}else{
 for(const c of courses)test(c.id+" · runnable practice, ten projects and five additional capstone checks",()=>{
  const group=tasks(c)
  assert.equal(group.length,c.id==="modbus"?55:75)
  assert.equal(c.lessons.filter(r=>r.foundation?.mode==="Mini-project").length,10)
  for(let j=0;j<10;j++){
   const chapter=group.filter(t=>Math.floor(t.p/10)===j)
   assert.equal(new Set(chapter.map(t=>t.answer)).size,chapter.length)
   assert.equal(chapter.at(-1).start,"")
   assert.notDeepEqual(chapter.at(-1).spec.fieldLab.cases[2],chapter[0].spec.fieldLab.cases[2])
   assert.ok(chapter.at(-1).spec.fieldLab.blind)
  }
  for(const t of group){
   const lab=t.spec.fieldLab
   assert.equal(lab.kind,c.id)
   assert.equal(lab.answer,t.answer)
   assert.equal(new Set(lab.cases.map(v=>JSON.stringify(v))).size,3)
   assert.ok(lab.instructions.length>35&&t.guide.idea.length>25)
   assert.notEqual(t.start,t.answer)
   if(t.p>=100){
    assert.equal(t.start,"")
    assert.deepEqual(t.files(),fieldFiles(lab))
   }
   if(!t.l.science){
    assert.equal(fieldRun(t.answer,lab).error,"",t.answer)
    assert.ok(fieldRun(t.start,lab).error,t.caption)
    assert.ok(fieldRun(c.id==="regex"?"^.*$":c.id==="fp"?"function solve(x){return 1}":"int z = 0;",lab).error)
   }
  }
  for(const r of c.lessons.slice(100,c.mainCount)){
   const [t]=plan(c.ci,r.p).tasks
   if(t.file!=="Prediction.txt")continue
   assert.ok(t.evaluate(t.answer).ok)
   assert.ok(!t.evaluate("").ok)
  }
 })
 test("Known device values, grouping, immutability and variable input",()=>{
  const board={kind:"stm32",practice:true,cases:[[[0,1,128,0]]]}
  const result=fieldRun("HAL_GPIO_WritePin(GPIOA, GPIO_PIN_5, 1); report(HAL_ADC_GetValue(&hadc1));",board)
  assert.equal(result.view[0].ODR,"10100100")
  assert.deepEqual(result.view[0].serial,[128])
  assert.ok(fieldRun("digitalWrite(2, HIGH);",{...board,kind:"arduino"}).error)
  const fp={kind:"fp",cases:[[1,3]],answer:"function solve(x){return x}"}
  assert.ok(fieldRun("function solve(x){return x.reverse()}",fp).error)
  assert.ok(fieldRun("let n=0;function solve(x){return ++n}",fp).error.includes("Identical"))
  const regex={kind:"regex",cases:[["AB12","ab","12"]],answer:"([A-Z]+)([0-9]+)"}
  assert.ok(fieldRun("[A-Z]+[0-9]+",regex).error.includes("groups"))
  assert.ok(fieldRun("(",regex).error)
 })
}
