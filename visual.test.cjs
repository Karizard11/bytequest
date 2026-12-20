const test=require("node:test"),assert=require("node:assert/strict")
const m={exports:{}}
new Function("module","exports","require",require("esbuild").buildSync({
 stdin:{contents:"export * from './visual-courses';export * from './paths26'",resolveDir:process.cwd()},
 bundle:true,platform:"node",write:false
}).outputFiles[0].text)(m,m.exports,require)
const {machine,visualCourses,catalogue,plan,resumeAt,earned}=m.exports
const task=p=>plan(110,p).tasks[0]
for(const c of visualCourses)test(c.name+" teaches before testing and checks submissions",()=>{
 assert.equal(catalogue[c.ci],c)
 assert.equal(c.mainCount,{cs0:80,discrete:60,webnet:80,security:60,localdev:50,os:40,langbuild:40}[c.id])
 const state={marks:{}},save={wins:{},notes:{}}
 const titles=new Set(),prompts=new Set(),hints=new Set()
 for(const r of c.lessons){
  const t=plan(c.ci,r.p).tasks[0]
  assert.equal(resumeAt(state,save,c),r.p)
  assert.equal(earned(state,save,c),r.p)
  assert.ok(t.guide.sample.length>32&&t.guide.idea&&t.why&&t.topic!==t.guide.sample,r.title)
  assert.ok(!titles.has(r.title)&&!prompts.has(t.topic),r.title)
  assert.ok(t.hint.length>=28&&!hints.has(t.hint)&&t.hint!==t.why,r.title)
  hints.add(t.hint)
  titles.add(r.title);prompts.add(t.topic)
  assert.equal(t.evaluate(t.answer).ok,true,r.title)
  for(const bad of ["  ","???",t.l?"HALT":t.answer+"!"])assert.equal(t.evaluate(bad).ok,false,r.title)
  save.wins[r.key]=true
 }
 assert.equal(earned(state,save,c),c.mainCount)
})
test("machine wraps bytes, isolates RAM, traces branches and bounds execution",()=>{
 const ram=[1,255,8,3]
 const src="LOAD 0\nADD 1\nJZ 4\nSET 5\nSUB 0\nSTORE 2\nHALT"
 const m=machine(src,ram)
 assert.deepEqual(m.steps.map(s=>s.at),[0,1,2,4,5,6])
 assert.deepEqual(m.ram,[1,255,255,3])
 assert.deepEqual(ram,[1,255,8,3])
 assert.deepEqual(machine(src,ram,2).steps,m.steps.slice(0,2))
 assert.equal(machine("SET 1\nJZ 3\nSET 7\nHALT",ram).value,7)
 assert.equal(machine("JMP 0",ram).steps.length,64)
 for(const bad of ["JMP 0","SET 256","STORE 4","ADD 4","SET 3","SUB -1","SET", "HALT\nBAD", "HALT\n".repeat(9)])
  assert.ok(machine(bad,ram).error,bad)
})
test("machine challenges accept different programs and catch constant and partial solutions",()=>{
 for(const [p,good,bad] of [
  [49,"load 2\nadd 0\nhalt","SET 85\nHALT"],
  [69,"SET 0\nSUB 1\nADD 0\nHALT","LOAD 1\nSUB 0\nHALT"],
  [77,"SET 0\nADD 3\nHALT","SET 255\nHALT"],
  [78,"LOAD 1\nSTORE 3\nSET 5\nHALT","LOAD 1\nSTORE 3\nSTORE 0\nHALT"],
  [79,"LOAD 1\nJZ 3\nJMP 4\nLOAD 2\nSTORE 3\nHALT","LOAD 2\nSTORE 3\nHALT"]
 ]){
  assert.equal(task(p).evaluate(good).ok,true,p)
  assert.equal(task(p).evaluate(bad).ok,false,p)
 }
 assert.equal(task(71).evaluate("b").ok,false)
 assert.equal(task(23).evaluate("−2").ok,true)
})

test("rules run on the full truth table, grade equivalent logic and reject malformed input",()=>{
 const evaluate=(p,s)=>plan(111,p).tasks[0].evaluate(s)
 for(const [p,source] of [[6,"not (not a or B)"],[7,"NOT A AND NOT B"],[8,"(NOT B) AND (NOT A)"],[9,"(a AND NOT b) OR (NOT a AND b)"]])
  assert.ok(evaluate(p,source).ok,source)
 for(const [p,source] of [[6,"A"],[7,"A XOR B"],[8,"NOT (A OR B)"],[9,"A XOR B"],[9,"A OR B"]])
  assert.ok(!evaluate(p,source).ok,source)
 for(const source of ["NOT (A OR B","A AND","A B","A&B","A OR B)","NOT ".repeat(100)+"A","A()"])
  assert.ok(!evaluate(7,source).ok,source)
})

test("sequence audit flags untaught operations in questions and submitted programs",()=>{
 const {scan}=require("./sequence-audit.cjs")
 for(const [id,lang,symbol] of [["cs0","Byte machine","LOAD"],["discrete","Logic","AND"]]){
  const c={id,ci:0,mainCount:1,visual:true,lessons:[{p:0}]}
  const audit=sample=>scan(c,{plan:()=>({tasks:[
   {guide:{sample},source:"Predict "+symbol},
   {guide:{sample},l:{lang},answer:symbol}
  ]})})
  assert.deepEqual(audit("No example").map(x=>x.kind),["question","code"])
  assert.deepEqual(audit("Try "+symbol),[])
 }
})
