const {test}=require("node:test")
const assert=require("node:assert/strict")
const {buildSync}=require("esbuild")
const mod={exports:{}}
const parts=["src/curriculum/catalogue","edge-cases","project-checks","port-runner","port-owners","port-maven","port-junit","workshop-batch","voyage"]
const contents=parts.map(f=>"export * from './"+f+"'").join(";")
new Function("module","exports","require",buildSync({stdin:{contents,resolveDir:require("node:path").join(__dirname,"..")},
 bundle:true,write:false,platform:"node"}).outputFiles[0].text)(mod,mod.exports,require)
const {library,plan,cases,projectChecks,checkPort,readPort,checkOwners,checkPom,checkJUnit,workshopFiles,kitFiles,tours}=mod.exports
function run(t,code){
 const s=t.spec
 if(s.owner)return checkOwners(code,s)
 if(s.junit)return checkJUnit(code,s.junit)
 if(s.pom)return checkPom(code,s.pom)
 return checkPort(code,s)
}
for(const c of library.slice(85,100))test(c.name+" · project, forecast, starter and download contracts",()=>{
 const kit=tours[c.ci-55]
 const files=kitFiles(c.ci-55,kit.script)
 assert.ok(files["check.py"]&&files["Reference/"+kit.file])
 for(let p=0;p<105;p++){
  const entries=p<100?plan(c.ci,p).tasks:projectChecks(c,p-100)
  const t=entries.at(-1),s=t.spec
  const label=c.id+" position "+p
  if(p<100&&[4,5,8,9].includes(p%10))assert.equal(t.start,"",label)
  if(p<100&&p>=10&&p%10===6){
   assert.equal(entries.length,3,label)
   assert.match(entries[0].caption,/Recall/)
   assert.equal(entries[0].evaluate(entries[0].answer).ok,true)
  }
  if(s.phpProject){
   assert.ok(s.replay.length>=3&&workshopFiles(t)["verify.php"])
   continue // All PHP submissions run through the standalone game's WASM engine.
  }
  assert.equal(run(t,t.answer).error,undefined,label)
  if(t.start)assert.ok(run(t,t.start).error,label+" starter")
  assert.ok(run(t,"// empty program").error,label+" comment only")
  if(p%10===9||p>=100){
   assert.equal(t.start,"")
   if(s.replay)assert.ok(s.replay.length>=3&&s.blind,label)
   const out=p<100?workshopFiles(t):t.files(t.answer)
   assert.ok(out["check.py"]&&out["Run tests.txt"],label)
  }
  if(s.port?.prediction){
   const r=s.port.prediction
   const input=s.replay.find(([setup])=>setup===r.setup)
   assert.equal(readPort(r.code,s.port.lang,input[2]),entries.at(-2).answer,label)
  }
 }
})
test("Reservation assertions reject false exceptions and accept valid boundary checks",()=>{
 const t=plan(88,49).tasks.at(-1)
 const throws=n=>"@Test void bad"+n+"(){ assertThrows(IllegalArgumentException.class, () -> Gate.reserve("+n+")); }"
 const valid="@Test void min(){assertEquals(7,Gate.reserve(1));}\n@Test void max(){assertEquals(0,Gate.reserve(8));}"
 assert.equal(run(t,t.answer+"\n"+valid).error,undefined)
 assert.ok(run(t,t.answer+"\n"+throws(1)).error)
 assert.ok(run(t,t.answer+"\n"+throws(8)).error)
 assert.equal(plan(88,41).tasks[0].answer,"7")
 assert.equal(plan(88,46).tasks.at(-2).answer,"0")
 assert.equal(plan(88,47).tasks[0].answer,"IllegalArgumentException")
 assert.equal(plan(88,56).tasks[0].answer,"pass")
 assert.equal(cases.studio34[4][1],"3")
})
test("A constant cannot stand in for a database query even on a fixed seed",()=>{
 const t=plan(85,0).tasks.at(-1)
 assert.match(run(t,"Console.WriteLine(1);").error,/observation/)
 assert.equal(run(t,"Console.WriteLine(db.Trips.Count() + 0);").error,undefined)
})
test("C++ ownership history, invalid borrow and alternative swap spelling",()=>{
 const t=plan(90,39).tasks.at(-1)
 assert.match(run(t,"observed = read(*b);").error,/empty owner/)
 const out=run(t,t.answer.replace("a.swap(b)","std::swap(a, b)"))
 assert.equal(out.error,undefined)
 assert.equal(out.lifetime.length,5)
})
test("Maven compares structure and scope, and rejects invalid nesting",()=>{
 const t=plan(87,49).tasks.at(-1)
 assert.ok(run(t,t.answer.replace(">test<",">runtime<")).error)
 assert.ok(run(t,t.answer.replace("</dependency>","")).error)
 assert.equal(run(t,t.answer.replaceAll("><","> \n <")).error,undefined)
})
test("JUnit accepts renamed methods and refuses suites with missing boundaries",()=>{
 const t=plan(88,39).tasks.at(-1)
 assert.equal(run(t,t.answer.replace("fitsAt8","acceptFull")).error,undefined)
 assert.ok(run(t,t.answer.replace(/^@Test[^}]+}/,"")).error)
 assert.ok(run(t,t.answer.replace("assertEquals(1","assertEquals(0")).error)
})
