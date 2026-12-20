// Executed only inside the offline sandbox worker. Reload both the
// reference and the submission for each independent scenario.
import {runRouter} from "./studio-router"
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
// Longest common subsequence of nonempty lines. Report edit size for
// reflection, never as a gate on an alternative valid design.
function changeSize(a,b){
 const lines=s=>s.split("\n").map(x=>x.trim()).filter(Boolean)
 const left=lines(a),right=lines(b),dp=Array(right.length+1).fill(0)
 for(const line of left){
  let diagonal=0
  right.forEach((text,i)=>{
   const prior=dp[i+1]
   dp[i+1]=line===text?diagonal+1:Math.max(prior,dp[i])
   diagonal=prior
  })
 }
 return "Compared with the starting example · "+(left.length-dp.at(-1))+" lines removed, "+(right.length-dp.at(-1))+" added."
}
export async function checkWeb(code,task,nodeLab,tools){
 const output=[]
 let replay
 try{
  if(task.bugs)return tests(code,task)
  const {kind,inputs,entry="solve"}=task
  if(!/^[A-Za-z_]\w*$/.test(entry))throw Error("Invalid function name.")
  if(kind==="change"){
   output.push(changeSize(task.baseline,code))
   const clean=code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,"")
   if(!new RegExp("\\b"+task.fn+"\\s*\\(").test(clean))throw Error("Keep the separate "+task.fn+" policy and call it from "+entry+".")
  }
  if(kind==="ts"){
   if(/\bany\b|@ts-(ignore|nocheck|expect-error)/.test(code.replace(/(["']).*?\1/g,"")))throw Error("Keep strict types. Remove any and diagnostic overrides.")
   code=self.compileLesson(code+"\nconst verifySignature: (x: "+task.type+")=>unknown = "+entry+";")
  }
  for(const [i,input] of inputs.entries()){
   const run=async source=>{
    const env=kind==="node"?nodeLab(input):kind==="jslibs"?tools:{}
    if(kind==="express")return runRouter(evaluate(source,{},"create"),clone(input))
    if(kind==="back")return callHandler(evaluate(source,env,"handle"),input)
    const x=clone(input)
    const fn=await new AsyncFunction(...Object.keys(env),'"use strict";\n'+source+'\n;return typeof '+entry+'==="function" ? '+entry+' : null')(...Object.values(env))
    if(!fn)throw Error("Define "+entry+"(x). Check its spelling against the task.")
    if(kind==="game"){
     let state=x.state
     const frames=[state]
     for(const move of x.moves){
      const step={...state,move},before=stringify(step)
      const next=await fn(step)
      if(stringify(step)!==before)throw Error("Copy the player state before making changes.")
      if(!next||!Number.isInteger(next.pos))throw Error("Return a state object with an integer pos.")
      state=clone(next)
      frames.push(state)
     }
     return frames
    }
    const result=await fn(x)
    if(kind==="change"){
     const policy=evaluate(source,{},task.fn)
     if(typeof policy!=="function")throw Error("Define "+task.fn+" as a separate function.")
     const current=await policy(clone(input))
     if(task.compare){
      const proposed=await policy(clone({...input,...input.proposal}))
      if(stringify([current,proposed])!==stringify(result))throw Error("Check both calls to "+task.fn+". Return [current, proposed] in that order and apply the proposed fields last.")
     }else if(stringify(current)!==stringify(result))throw Error("Check the policy independently. "+task.fn+" and "+entry+" must produce the same result.")
    }
    if(stringify(x)!==stringify(input))throw Error("The input changed. Work on a copy instead.")
    if(task.files)return {result,log:env.require("fs").readFileSync("audit.txt")}
    return result
   }
   const value=await run(code)
   if(kind==="game"&&i===0)replay=value
   const actual=stringify(value)
   if(!task.practice){
    const target=await run(task.reference)
    if(kind==="game"){
     const step=target.findIndex((s,k)=>stringify(s)!==stringify(value[k]))
     if(step>=0){
      const field=Object.keys({...target[step],...value[step]}).find(key=>stringify(value[step][key])!==stringify(target[step][key]))
      throw Error("Run "+(i+1)+", move "+step+" ("+input.moves[step-1]+") · "+field+" should be "+stringify(target[step][field])+". Received "+stringify(value[step][field])+".")
     }
    }
    const expected=stringify(target)
    if(actual!==expected)throw Error("Input "+(i+1)+" · "+stringify(input).slice(0,200)+"\nExpected "+expected.slice(0,380)+"\nReceived "+actual.slice(0,380))
   }
   output.push((task.practice?"Preview":"✓ Test "+(i+1))+" · "+(kind==="game"?value.map(s=>s.pos).join(" → "):actual.slice(0,500)))
  }
  return {output:output.join("\n"),error:"",replay}
 }catch(e){return {output:output.join("\n"),replay,error:String(e.message||e).slice(0,1050)}}
}
