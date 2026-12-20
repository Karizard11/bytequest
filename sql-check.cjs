// Run the bundled SQL worker against the lesson plans and real offline SQLite.
const assert=require("node:assert/strict")
const esbuild=require("esbuild")
const initSqlJs=require("sql.js/dist/sql-wasm-inline.js")
const bundle=source=>esbuild.buildSync({
  stdin:{contents:source,resolveDir:process.cwd()},platform:"node",format:"cjs",bundle:true,write:false,
}).outputFiles[0].text
const m={exports:{}}
new Function("module","exports","require",bundle(
 "export {relayItem} from './project-relay';export * from './src/curriculum/catalogue';export {projectChecks} from './project-checks';export * from './sql-grid';"
))(m,m.exports,require)
const {library,plan,projectChecks,sqlSeed,sqlResult}=m.exports
const worker={}
let last,count=0
new Function("self","initSqlJs","postMessage",bundle("import './sqlworker'"))(worker,initSqlJs,res=>last=res)
async function run({l,spec,answer},code=answer){
  last=undefined
  await worker.onmessage({data:{code,spec,reference:spec===l.practice?l.trial:l.answer,requires:spec===l.test?l.requires:null}})
  assert.ok(last)
  count++
  return last
}
const c=library[8]
const task=n=>plan(8,n-1).tasks.at(-1)
async function main(){
  const sql=await initSqlJs()
  const db=new sql.Database()
  db.exec(sqlSeed({workshop:true}))
  const units=require("./review25/tracks.json")[8].units
  let predictions=0,anchors=0,blank=0,changes=0
  const answers=new Set()
  for(const r of c.lessons.slice(0,c.mainCount)){
    const q=plan(8,r.p),n=r.p+1
    if(q.anchorIndex!=null){
      const l=c.base.lessons[q.anchorIndex]
      for(const [spec,answer] of [[l.practice,l.trial],[l.test,l.answer]]){
        const res=await run({l,spec,answer})
        assert.equal(res.error,"",n+" "+res.error)
      }
      anchors++
      continue
    }
    if(r.foundation){
      const t=task(n)
      assert.ok(t.answer?.trim(),"Missing solution for "+n)
      assert.equal(t.guide.title,r.title)
      assert.equal(t.topic,r.skill.goal)
      assert.deepEqual(r.skill.refs.map(x=>x.p+1),r.foundation.requires)
      assert.ok(r.foundation.requires.every(x=>x>0&&x<n))
      assert.equal(units[r.j].rows[r.k][2],t.topic)
      if(r.info)assert.deepEqual(r.info,[t.guide.sample,t.guide.trace])
      if(!t.start)blank++
      if(r.k===9)assert.equal(t.start,"")
      answers.add(t.answer)
      if(t.start)assert.ok((await run(t,t.start)).error,"Broken starter passed "+n)
      if(r.foundation.prediction){
        predictions++
        const p=q.tasks.at(-2)
        if(r.foundation.recall)assert.equal(q.tasks[0].file,"Prediction.txt")
        assert.equal(p.choices.length,3)
        assert.equal(new Set(p.choices).size,3)
        const [result]=db.exec(r.foundation.prediction.sql)
        assert.deepEqual(p.tables[p.answer],result,"Prediction "+n)
        for(const k of p.choices.filter(k=>k!==p.answer))assert.ok(p.feedback[k])
      }
    }
    for(const t of q.tasks.filter(t=>t.l?.lang==="SQL")){
      const res=await run(t)
      assert.equal(res.error,"",n+" "+res.error)
      if(!r.foundation)continue
      assert.equal(res.output.split("✓").length-1,3)
      if(t.spec.change){
        changes++
        const rolled=t.spec.change.end==="ROLLBACK"
        assert.equal(JSON.stringify(res.grid)===JSON.stringify(res.before),rolled)
        if(t.spec.change.end)assert.notDeepEqual(res.pending,res.before)
      }else assert.ok(res.plan?.values.length,"Query plan "+n)
    }
  }
  db.close()
  assert.deepEqual([anchors,predictions,blank,changes],[30,20,53,9])
  for(let i=0;i<5;i++){
    const [t]=projectChecks(c,i)
    assert.equal(t.start,"")
    answers.add(t.answer)
    const res=await run(t)
    assert.equal(res.error,"",t.title+" "+res.error)
    assert.ok((await run(t,"SELECT 1;")).error)
  }
  assert.equal(answers.size,75)
  // These plausible errors must fail even when the exercise starts empty.
  const misconceptions=[
    [9,"SELECT id FROM pilots WHERE xp>=10 OR xp<=30;"],
    [29,"DELETE FROM shifts WHERE pilot_id IS NOT NULL;"],
    [36,"SELECT p.id, COUNT(f.id) AS trips FROM pilots p LEFT JOIN flights f ON p.id=f.pilot_id WHERE f.zone='Sea' GROUP BY p.id ORDER BY p.id;"],
    [45,"SELECT id, CASE WHEN xp>=20 THEN 'Crew' WHEN xp>=40 THEN 'Lead' ELSE 'New' END AS band FROM pilots ORDER BY id;"],
    [67,"SELECT pilot_id FROM flights UNION ALL SELECT pilot_id FROM shifts WHERE pilot_id IS NOT NULL ORDER BY pilot_id;"],
    [78,"SELECT s.id,p.name FROM shifts s JOIN pilots p ON s.id=p.id ORDER BY s.id;"],
    [89,"SELECT SUBSTR(starts,1,10) AS day,COUNT(*) AS vacant FROM shifts WHERE pilot_id IS NULL GROUP BY day ORDER BY day;"]
  ]
  for(const [n,code] of misconceptions){
    const res=await run(task(n),code)
    assert.ok(res.diff?.missing || res.diff?.extra,"Expected a row difference in "+n)
  }
  const good=async(n,code)=>assert.equal((await run(task(n),code)).error,"",code)
  await good(4,"select f.zone, f.hours from flights f order by id desc")
  await good(55,"SELECT id FROM pilots WHERE instr(callsign,'_')>0 ORDER BY id")
  await good(76,"SELECT id FROM pilots EXCEPT SELECT pilot_id FROM shifts ORDER BY id")
  await good(38,"-- Test the edit\nBEGIN TRANSACTION; UPDATE pilots SET xp=10+xp WHERE id=1; ROLLBACK;")
  const dup=await run(task(66),"SELECT pilot_id FROM flights UNION SELECT pilot_id FROM shifts WHERE pilot_id IS NOT NULL ORDER BY pilot_id;")
  assert.deepEqual(dup.diff.missing.values,[[1],[1],[1],[2]])
  assert.equal(dup.diff.extra.size,0)
  const typed=await run(task(57),task(57).start)
  assert.deepEqual(typed.diff.extra.values,[[5,"0"]])
  assert.deepEqual(typed.diff.missing.values,[[5,0]])
  const order=await run(task(14),"SELECT id,xp FROM pilots ORDER BY xp DESC,id DESC LIMIT 3")
  assert.equal(order.diff.order,1)
  const changed=await run(task(56),task(56).start)
  assert.equal(changed.set,"Changed records")
  assert.equal(changed.inputs.length,4)
  assert.match((await run(task(4),"PRAGMA query_only=OFF; DELETE FROM flights;")).error,/settings/)
  assert.deepEqual(changed.diff.missing.values,[[2,"Kai"]])
  const fixed=await run(task(4),"SELECT zone,hours FROM flights WHERE id<=4;")
  assert.equal(fixed.set,"Expanded roster")
  assert.ok(fixed.diff.missing.size>0)
  const noEdit=await run(task(38),"BEGIN; UPDATE pilots SET xp=xp; ROLLBACK;")
  assert.ok(noEdit.wrongPending)
  assert.deepEqual(noEdit.before,noEdit.grid)
  const missingEnd=await run(task(39),"BEGIN; UPDATE flights SET hours=hours+1 WHERE id=2;")
  assert.match(missingEnd.error,/COMMIT/)
  const constraint=await run(task(28),"INSERT INTO flights VALUES(90,800,'Sea',5);")
  assert.match(constraint.error,/foreign key/i)
  assert.match((await run(task(6),"DELETE FROM flights;")).error,/read/i)
  assert.match((await run(task(6),"SELECT nope FROM flights;")).error,/no such column/)
  const unsafe=await run(task(4),"SELECT '<b>X</b>' AS '<img>',1;")
  assert.doesNotMatch(sqlResult(unsafe),/<img>|<b>X/)
  const {coreMiss}=require("./relay-core-errors.cjs")
  let relays=0
  for(const course of library.filter(c=>["sql","db","studio6"].includes(c.id))){
    for(const r of course.lessons.slice(0,course.mainCount)){
      if(r.foundation?.mode!=="Mini-project")continue
      const original=plan(course.ci,r.p).tasks[0]
      const t=m.exports.relayItem(course,r).model.tasks[0]
      const result=await run(t)
      assert.equal(result.error,"",r.key+" "+result.error)
      for(const code of [original.answer,coreMiss(course.id,r.j,t.answer)]){
        assert.ok((await run(t,code)).error,r.key+" accepted "+code)
      }
      relays++
    }
  }
  assert.equal(relays,30)
  const preview=(n,code)=>run({...task(n),spec:{...task(n).spec,preview:true}},code)
  let practiced=0
  for(const r of c.lessons.slice(0,c.mainCount)){
    const t=plan(c.ci,r.p).tasks?.at(-1)
    if(t?.l?.lang!=="SQL"||!["query","change"].includes(t.spec.mode))continue
    const result=await preview(r.p+1,t.answer)
    assert.ok(!result.error && result.grid && !result.goal && !result.output,r.title+" "+result.error)
    practiced++
  }
  assert.equal(practiced,82)
  const totals=task(46).sqlExperiment.code
  assert.deepEqual((await preview(46,totals)).grid.values,[["Ice",7]])
  assert.equal((await preview(46,totals.replace("> 4","> 2"))).grid.size,2)
  const example=task(98).sqlExperiment.code
  const plans=await preview(98,example)
  assert.equal(plans.error,"")
  assert.match(JSON.stringify(plans.originalPlan),/SCAN flights/)
  assert.match(JSON.stringify(plans.plan),/SEARCH flights USING INDEX by_zone/)
  assert.match(sqlResult(plans),/Before the new index/)
  assert.match(JSON.stringify((await preview(98,example.replace("flights(zone)","flights(hours)"))).plan),/SCAN flights/)
  assert.match(JSON.stringify((await preview(98,example.split("\n")[1])).plan),/SCAN flights/)
  assert.match(JSON.stringify((await preview(98,"EXPLAIN QUERY PLAN SELECT xp FROM pilots WHERE id=2")).grid),/SEARCH pilots/)
  assert.ok((await run(task(98),example)).error)
  assert.ok((await preview(98,"DELETE FROM pilots")).error)
  assert.ok((await preview(98,"CREATE INDEX ix ON pilots(name); DELETE FROM pilots")).error)
  assert.ok((await preview(98,"CREATE INDEX ix ON pilots(name);")).error)
  assert.equal((await preview(18,"UPDATE pilots SET xp=50 WHERE id=1;")).grid.values[0][3],50)
  assert.equal((await preview(18,"UPDATE pilots SET xp=20 WHERE id=2;")).grid.values[0][3],40)
  console.log(practiced+" practice labs passed, including resets, CTEs and index comparisons")
  const design=library.find(x=>x.id==="db")
  for(const l of design.base.lessons.filter(l=>l.test.mode==="schema")){
    const res=await run({l,spec:l.test,answer:l.answer})
    assert.equal(res.error,"",l.title+" "+res.error)
  }
  console.log(count+" SQL worker submissions, "+predictions+" live predictions, "+changes+" data changes, 30 revised relay projects and 5 final projects passed")
}
main().catch(error=>{console.error(error);process.exitCode=1})
