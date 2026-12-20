const {test}=require("node:test")
const assert=require("node:assert/strict")
const {buildSync}=require("esbuild")
const mod={exports:{}}
const result=buildSync({stdin:{resolveDir:process.cwd(),contents:"export * from './src/curriculum/catalogue';export * from './project-checks';export * from './ops-engine'"},platform:"browser",format:"cjs",write:false,bundle:true})
new Function("module","exports",result.outputFiles[0].text)(mod,mod.exports)
const {library,plan,projectChecks,checkOps,simulate}=mod.exports
const task=(ci,p)=>plan(ci,p-1).tasks.at(-1)
function outcome(ci,p,i=0,src){
  const t=task(ci,p),{mode,fixtures}=t.spec.ops
  return simulate(mode,src||t.answer,fixtures[i]).state
}
for(const ci of [51,52,53,54]){
  const c=library[ci]
  test(c.id+" · all 104 examples, solutions, starters and five independent submissions",()=>{
    const tasks=Array.from({length:104},(_,j)=>task(ci,j+1))
    assert.equal(c.lessons.filter(r=>r.foundation?.mode==="Mini-project").length,10)
    for(let i=0;i<5;i++)tasks.push(...projectChecks(c,i))
    assert.equal(tasks.length,109)
    assert.equal(new Set(tasks.map(t=>t.answer)).size,109)
    const errors=[]
    for(const [idx,t] of tasks.entries()){
      const {ops}=t.spec
      assert.equal(new Set(ops.fixtures.map(f=>JSON.stringify(f))).size,3)
      const fail=reason=>errors.push([idx+1,t.caption,reason])
      const r=checkOps(t.answer,ops)
      if(r.error||r.runs.length!==3)fail(r.error)
      if(!checkOps(t.start||"# empty",ops).error)fail("starter passes")
      if(t.guide){
        if(t.guide.sample===t.answer)fail("example gives solution")
        try{simulate(ops.mode,t.guide.sample,{...ops.fixtures[0],numeric:false})}
        catch(e){fail("example · "+e.message)}
      }
    }
    assert.deepEqual(errors,[])
  })
}
test("Dependencies, cache misses and recovery govern actual outcomes",()=>{
  assert.equal(outcome(51,30,1).jobs.build.status,"skipped")
  assert.equal(outcome(51,30,2).jobs.build.status,"skipped")
  assert.equal(outcome(51,50).jobs.prepare.cache,"hit")
  assert.equal(outcome(51,50,1).jobs.prepare.dependencies,"pin-2\n")
  assert.equal(outcome(51,100).releases.production,"Bay\npin-1\n")
  assert.equal(outcome(51,100,1).jobs.recover.status,"passed")
  assert.equal(outcome(51,100,1).releases.production,"old-1")
  assert.equal(outcome(51,100,2).jobs.pilot.status,"skipped")
  assert.throws(()=>outcome(51,1,0,"jobs: {a: {needs: b, run: ls}, b: {needs: a, run: ls}}"),/cycle/)
  assert.throws(()=>outcome(51,1,0,"jobs: {a: {run: ls, run: ls}}"),/unique/)
  assert.throws(()=>outcome(51,1,0,"jobs: {a: {run: unsupported}}"),/Unsupported/)
  assert.equal(checkOps('jobs:\n  identify:\n    run: echo $REV',task(51,1).spec.ops).error,"")
})
test("Layer reuse, late dependencies, traffic and a blocked update",()=>{
  assert.ok(outcome(52,26).hits>outcome(52,25).hits)
  assert.equal(outcome(52,30).running,true)
  assert.equal(outcome(52,42,1).services.api.ready,false)
  assert.equal(outcome(52,50,1).services.api.ready,true)
  assert.equal(outcome(52,50,1).services.db.afterReplacement,"Hill")
  assert.equal(outcome(52,63).endpoints,0)
  assert.equal(outcome(52,64).endpoints,3)
  assert.equal(outcome(52,100,1).live,"web:1")
  assert.equal(outcome(52,100,1).serving,6)
  assert.equal(outcome(52,100).live,"web:2")
})
test("Plans resolve declared edges, spot drift, preserve protected storage and reject stale control",()=>{
  assert.deepEqual(outcome(53,31).drift,["web","queue"])
  assert.equal(outcome(53,50).changes[0],"create net")
  assert.equal(outcome(53,60).desired.live_web.depends,"live_net")
  assert.ok(outcome(53,64).blocked.includes("stale revision"))
  assert.ok(outcome(53,75,2).blocked.includes("protected db"))
  assert.ok(outcome(53,88).blocked.length===0)
  assert.throws(()=>outcome(53,50,0,'resource "worker" "a" { size = 1 depends = "a" }'),/cycle/)
  const t=task(53,100),f=t.spec.ops.fixtures[0]
  const a=outcome(53,100)
  assert.ok(simulate("infrastructure",t.answer,{...f,live:a.desired,saved:a.desired}).state.changes.every(x=>x.startsWith("keep")))
})
test("Historical queries, arithmetic, alert windows, capacity and recovery use fixture values",()=>{
  assert.deepEqual(outcome(54,10).results,[10,8,2,80])
  assert.deepEqual(outcome(54,7,1).results,[60])
  assert.match(checkOps("requests | max",task(54,23).spec.ops).error,/Scenario 2/)
  assert.match(checkOps("requests | where service = api | count",task(54,11).spec.ops).error,/Scenario 2/)
  assert.equal(outcome(54,50).results.at(-1).remaining,-2)
  assert.equal(outcome(54,60).results.at(-1).first,5)
  assert.equal(outcome(54,70).results.at(-1).spare,-5)
  const incident=task(54,100)
  const wrong=incident.answer.replace("release=rollback","release=scale")
  assert.ok(checkOps(wrong,incident.spec.ops).error)
  assert.equal(checkOps(incident.answer.replace("load=scale network=reroute","network=reroute load=scale"),incident.spec.ops).error,"")
  assert.equal(outcome(54,100).results.at(-1),"closed · Kai · rehearse")
  assert.throws(()=>outcome(54,100,0,"lead Jo\nmitigate auto\nverify\nclose fix"),/two good/)
  assert.match(checkOps("answer 80 80 80",task(54,7).spec.ops).error,/Scenario 2/)
})
