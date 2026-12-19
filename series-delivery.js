import {lab} from "./series-lab"
import {fixture} from "./ops-course"
import {flow,show,read,say,gate,pack,take,publish,cache,result,back,monitor} from "./ops-pipelines"

const rev=show("revision","REV"),region=show("runner","REGION"),build=pack()
const test=gate("unit","TEST"),lint=gate("lint","LINT")
const stage=publish("stage","staging"),smoke=gate("probe","SMOKE","pass","stage")
const prod=publish("ship","production"),probe=gate("probe","SMOKE","pass","ship")
const chapters=[
 ["This simulator has no external events. Model a push by requiring EVENT to equal push before a job can identify the revision.",
 [gate("trigger","EVENT","push"),show("revision","REV","trigger"),read("checkout","source","revision"),say("done","Queued","checkout")],
 "Which EVENT unlocks revision?","push","tag","review"],
 ["A runner starts with fresh files. Print REGION to locate it and cache dependencies using the lock file as the key.",
 [region,cache("prepare","runner"),show("revision","REV","prepare"),read("inspect","lock","revision")],
 "The cache contains yesterday’s lock. What happens with a changed lock?","A miss","A hit","A deployment"],
 ["Fetch the source matching this revision. A log can identify an input but only an upload passes the resulting file to another runner.",
 [rev,read("checkout","source","revision"),pack("build","checkout"),take("review","build")],
 "Where does a later job read a downloaded file?","artifact","source","deps"],
 ["A failing test must block packaging. An always job can report the failure without relabelling a failed build.",
 [test,lint,pack("build","unit,lint"),result("report","unit,lint")],
 "Tests pass and lint fails. Which job runs after both checks?","report","build","Neither job"],
 ["Use a pinned dependency and identify the source revision in logs. The review job must inspect the exact bytes from the build.",
 [read("pin","lock"),show("revision","REV","pin"),pack("build","revision"),take("inspect","build")],
 "Which job must be a direct need of inspect?","build","pin","revision"],
 ["A release needs approval and the original upload. A new build after approval could change the bytes being shipped.",
 [build,take("inspect","build"),gate("approval","APPROVED","yes","inspect"),publish("ship","production","build,approval")],
 "Approval is denied. Which version stays live?","The previous release","The new build","No release"],
 ["Test evidence should survive failed checks. RESULT reflects direct dependencies. Include logs that distinguish a failure from a skipped job.",
 [gate("current","TEST"),gate("compat","LEGACY","pass"),result("evidence","current,compat"),say("notify","Investigate","current,compat","failure")],
 "Both tests pass. What is the failure-only alert status?","skipped","passed","failed"],
 ["Promote one artifact from staging after a successful probe. Shipping requires both the tested file and the probe result.",
 [build,stage,smoke,publish("ship","production","build,probe")],
 "Staging succeeds and the probe fails. What is the status of ship?","skipped","failed","passed"],
 ["A production smoke test runs after the switch. Recover only when the probe fails. An unconditional recovery would undo successful releases.",
 [build,prod,probe,back("probe")],
 "What value of when belongs on recovery?","failure","always","success"],
 ["Canary traffic exposes a small share before promotion. Allow at most two errors, then ship the exact same downloaded file.",
 [build,publish("pilot","canary","build",10),monitor(2),publish("ship","production","build,watch")],
 "With two errors, how does the watch job finish?","passed","skipped","failed"]
]
export function deliverySeries(c,j,k){
 const [idea,chain,...edge]=chapters[j]
 const fixtures=[0,1,2].map(i=>fixture("pipeline",j,i))
 fixtures.forEach((f,i)=>f.env.EVENT=["push","review","tag"][i])
 const length=[1,2,2,3,1,3,2,3,3,4,4][k]
 const jobs=chain.slice(0,length),last=jobs.at(-1).name
 const extra=[null,null,result("audit",last),null,show("audit","REV",last),say("note","Ready",last),read("pinfile","lock",last),result("summary",last),show("site","REGION",last),null,result("receipt",last)][k]
 if(extra)jobs.push(extra)
 const [,goal,answer]=flow("",...jobs)
 const start=k>=8?"":flow("",...jobs.slice(0,-1),say(last,"pending"))[2]
 const {program:example,forecast}=rehearsal(j,k%9)
 const trace=forecast[2]
 return lab(c,j,k,{lang:"Workflow YAML",ext:"yaml",idea,sample:example,trace,answer,start,title:jobs.map(a=>a.name).join(" → "),
  goal:idea+" Use the offline workflow dialect. Create only these jobs. Declare each direct dependency.\n"+goal,
  spec:{ops:{mode:"pipeline",answer,fixtures,blind:k>=9}},forecast,edge})
}

// Each prediction uses a small runnable variant of the chapter workflow.
// The test suite replays every variant in the real delivery engine.
export function rehearsal(j,k){
 const i=k%3,phase=Math.floor(k/3),f=fixture("pipeline",j,i)
 f.env.EVENT=["push","review","tag"][i]
 let jobs,target,key="status",want,reason
 const {env:e,files}=f
 function follow(ok,from){
  target=phase===0?from:"after"
  want=!phase?(ok?"passed":"failed"):ok===(phase===1)?"passed":"skipped"
  reason=!phase?"A successful test returns zero.":phase===1?"The dependent job needs a successful check.":"This recovery job runs only when its dependency fails."
  if(phase)jobs.push(say("after","Next",from,phase===1?"success":"failure"))
 }
 if([0,3,6].includes(j)){
  const [variable,match]=[["EVENT","push"],["TEST","pass"],["LEGACY","pass"]][[0,3,6].indexOf(j)]
  jobs=[gate("verify",variable,match)]
  follow(e[variable]===match,"verify")
 }else if(j===1){
  jobs=[region,cache("prepare","runner")]
  target="prepare"
  if(!phase){
   key="cache";want=f.cached===files.lock?"hit":"miss"
   reason="Compare the cache key with the current lock, including line endings."
  }else{
   jobs.push(phase===1?read("after","lock","prepare"):show("after","REV","prepare"))
   target="after";key="output";want=phase===1?files.lock.trim():e.REV
   reason="Each job starts with fresh files and the same revision."
  }
 }else if(j===2||j===4){
  jobs=[j===2?rev:read("pin","lock"),build,take("inspect","build")]
  target=phase===0?jobs[0].name:"inspect"
  key="output"
  want=phase===0?(j===2?e.REV:files.lock.trim()):(files.source+files.lock).trim()
  if(phase===2){
   jobs.push(show("report","RESULT","inspect"))
   target="report";want="passed"
  }
  reason="Read the named job’s log. Uploads concatenate source then lock. RESULT reports the direct dependency."
 }else if(j===5||j===7||j===8){
  const approval=j===5,live=j===8
  jobs=approval?[build,gate("approval","APPROVED","yes","build")]:[build,live?prod:stage,live?probe:smoke]
  follow(approval?e.APPROVED==="yes":e.SMOKE==="pass",approval?"approval":"probe")
 }else{
  jobs=[build,publish("pilot","canary","build",10),monitor(2)]
  follow(Number(e.ERRORS)<=2,"watch")
 }
 const program=flow("",...jobs)[2]
 const question="Inputs "+JSON.stringify(f)+"\n"+program+"\nPredict the "+key+" of "+target+"."+(key==="status"?" Use passed, failed or skipped.":key==="cache"?" Use hit or miss.":" Preserve line breaks.")
 return {f,program,target,key,forecast:[question,want,reason]}
}
