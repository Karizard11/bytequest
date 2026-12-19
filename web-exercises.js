// Executed only inside the offline sandbox worker. Reload both the
// reference and the submission for each independent scenario.
const AsyncFunction=(async()=>{}).constructor
const stable=x=>Array.isArray(x)?x.map(stable):x&&typeof x==="object"?Object.fromEntries(Object.keys(x).sort().map(key=>[key,stable(x[key])])):x
const stringify=x=>JSON.stringify(stable(x))??"no value"
const clone=x=>JSON.parse(JSON.stringify(x))
function evaluate(code,env,name){
 return new Function(...Object.keys(env),'"use strict";\n'+code+'\n;return '+name)(...Object.values(env))
}
async function callHandler(fn,requests){
 const store={},results=[]
 for(const req of requests){
  let ended=false,body
  const headers={}
  const res={statusCode:200,setHeader(name,v){headers[name.toLowerCase()]=String(v)},end(v){
    if(ended)throw Error("The same request ended twice.")
    ended=true;body=clone(v)
  }}
  await fn(clone(req),res,store)
  if(!ended)throw Error("End each response with res.end(value).")
  results.push({status:res.statusCode,headers,body})
 }
 return results
}
function tests(code,task){
 const output=[]
 const execute=fn=>{
  const assertions=[]
  function check(input,expected){
   if(assertions.length>=50)throw Error("Keep the suite under 50 examples.")
   const actual=fn(clone(input))
   assertions.push({input,expected,actual,ok:stringify(actual)===stringify(expected)})
  }
  new Function("check",'"use strict";\n'+code)(check)
  return assertions
 }
 const reference=execute(evaluate(task.good,{},"subject"))
 const wrong=reference.find(t=>!t.ok)
 if(!reference.length)throw Error("Add calls to check(input, expected).")
 if(wrong)throw Error("The working version returns "+stringify(wrong.actual)+" for "+stringify(wrong.input)+". Check your expectation.")
 output.push("✓ Working version accepted all "+reference.length+" cases")
 const missed=[]
 for(const [label,source] of task.bugs){
  const trial=execute(evaluate(source,{},"subject"))
  if(stringify(trial.map(t=>[t.input,t.expected]))!==stringify(reference.map(t=>[t.input,t.expected])))throw Error("Use the same tests on every version.")
  const caught=trial.find(t=>!t.ok)
  if(!caught)missed.push(label)
  output.push((caught?"✓ Caught":"× Missed")+" · "+label+(caught?" with "+stringify(caught.input):""))
 }
 return {output:output.join("\n"),error:missed.length?"A faulty version still passes. Target "+missed[0]+".":""}
}
export async function checkWeb(code,task,nodeLab,tools){
 const output=[]
 try{
  if(task.bugs)return tests(code,task)
  const {kind,inputs}=task
  if(kind==="ts"){
   if(/\bany\b|@ts-(ignore|nocheck|expect-error)/.test(code.replace(/(["']).*?\1/g,"")))throw Error("Keep strict types. Remove any and diagnostic overrides.")
   code=self.compileLesson(code+"\nconst verifySignature: (x: "+task.type+")=>unknown = solve;")
  }
  for(const [i,input] of inputs.entries()){
   const run=async source=>{
    const env=kind==="node"?nodeLab(input):kind==="jslibs"?tools:{}
    if(kind==="back")return callHandler(evaluate(source,env,"handle"),input)
    const x=clone(input)
    const fn=await new AsyncFunction(...Object.keys(env),'"use strict";\n'+source+'\n;return solve;')(...Object.values(env))
    const result=await fn(x)
    if(stringify(x)!==stringify(input))throw Error("The input changed. Work on a copy instead.")
    if(task.files)return {result,log:env.require("fs").readFileSync("audit.txt")}
    return result
   }
   const actual=stringify(await run(code))
   if(!task.practice){
    const expected=stringify(await run(task.reference))
    if(actual!==expected)throw Error("Input "+(i+1)+" · "+stringify(input).slice(0,200)+"\nExpected "+expected.slice(0,380)+"\nReceived "+actual.slice(0,380))
   }
   output.push((task.practice?"Preview":"✓ Test "+(i+1))+" · "+actual.slice(0,500))
  }
  return {output:output.join("\n"),error:""}
 }catch(e){return {output:output.join("\n"),error:String(e.message||e).slice(0,1050)}}
}
