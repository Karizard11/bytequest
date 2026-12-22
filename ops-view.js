import {executeLesson} from "./runner"
import {guides} from "./ops-course"

function el(parent,tag,text,cls){
  const x=document.createElement(tag)
  if(cls)x.className=cls
  x.textContent=text
  parent.append(x)
  return x
}
function details(parent,title,body){
  const d=el(parent,"details","")
  el(d,"summary",title)
  if(body)el(d,"pre",body)
  return d
}
function scenario(host,f){
  host.replaceChildren()
  if(f.requests){
    const table=el(el(host,"div","","opsRows"),"table","","opsTable")
    const tr=el(table,"tr","")
    for(const col of ["Time","Service","Status","ms"])el(tr,"th",col)
    for(const r of f.requests){
      const row=el(table,"tr","")
      for(const k of ["time","service","status","ms"])el(row,"td",String(r[k]),k==="status"&&r[k]!=="ok"?"opsWarn":"")
    }
    el(host,"small","Failures per window · "+f.windows.join(" · ")+"\nDemand "+f.demand+" / worker rate "+f.perWorker)
  }else if(f.live){
    for(const key of ["saved","live"]){
      const inventory=Object.entries(f[key]).map(([name,v])=>name+" · "+v.kind+" × "+v.size+(v.protect?" · protected":"")).join("\n")
      el(host,"small",key.toUpperCase()+"\n"+(inventory||"Empty workspace"))
    }
    el(host,"small","Inputs · "+Object.entries(f.variables).map(([k,v])=>k+" = "+v).join(" · "))
    if(f.owner)el(host,"small","Required lock · "+f.owner+" / revision "+f.revision)
  }else{
    for(const [k,v] of Object.entries(f)){
      const formatted=v&&typeof v==="object"&&!Array.isArray(v)?Object.entries(v).map(([a,b])=>a+" = "+JSON.stringify(b)).join(" · "):JSON.stringify(v)
      el(host,"small",k+" · "+formatted)
    }
  }
}
function outcome(parent,result){
  const events=el(parent,"ol","","opsEvents")
  for(const line of result.events)el(events,"li",line,/\b(failed|blocked|skipped|paused)\b/.test(line)?"opsWarn":"")
  details(parent,"Inspect final state",JSON.stringify(result.state,null,2))
}
export function operationsResult(host,res){
  if(!res.runs?.length)return
  const box=el(host,"section","","shellBox opsBox")
  el(box,"b","Submission results")
  res.runs.forEach((run,i)=>{
    const d=details(box,"Scenario "+(i+1)+" · "+run.events.length+" observations")
    d.open=res.error?res.error.startsWith("Scenario "+(i+1)+" ·"):i===0
    outcome(d,run)
  })
}
export function operationsPanel(t,source,busy){
  const {ops}=t.spec,box=document.createElement("section")
  box.className="shellBox opsBox"
  el(box,"b","Offline simulation · "+t.l.lang)
  el(box,"small",ops.blind?"Practise on the first scenario. Submission also checks two unseen scenarios. No external services are used.":"Practice on any scenario without earning XP. Submission checks all three from a clean start. No external services are used.")
  if(ops.predict){
    const questions={pipeline:"Which jobs will run and what will they print?",docker:"Which layers will be rebuilt? Will the service run?",compose:"Which services will be ready after startup?",cluster:"What receives traffic after this change?",infrastructure:"Which resources will change and which will stay?",reliability:"What should the query or action report?"}
    const label=el(box,"label",questions[ops.mode],"opsPrediction")
    const field=el(label,"input","")
    field.placeholder="Your prediction (optional)"
    field.maxLength=150
  }
  const help=details(box,"Lab guide")
  el(help,"p",guides[ops.mode])
  const bar=el(box,"div","","opsControls")
  const menu=el(bar,"bq-picker","")
  menu.setAttribute("aria-label","Practice scenario")
  ops.fixtures.slice(0,ops.blind?1:3).forEach((_,i)=>el(menu,"option","Scenario "+(i+1)))
  if(menu.isConnected)menu.render()
  const run=el(bar,"button","Try draft","subtle")
  const inputs=details(box,"Scenario inputs")
  inputs.open=ops.numeric||ops.mode==="infrastructure"||ops.mode==="reliability"
  const data=el(inputs,"div","","")
  const results=el(box,"div","","opsPractice")
  results.setAttribute("role","status")
  let job
  function cancel(){job?.cancel();job=null;run.disabled=false}
  function clear(){
    cancel()
    results.replaceChildren()
    scenario(data,ops.fixtures[menu.selectedIndex])
  }
  menu.onchange=clear
  run.onclick=async()=>{
    if(busy()||job)return
    const code=source()
    if(!code.trim()){results.textContent="Write your draft in the editor first.";return}
    run.disabled=true
    results.textContent="Simulating…"
    const current=job=executeLesson(document.createElement("div"),t.l,code,{ops:{mode:ops.mode,practice:true,fixtures:[ops.fixtures[menu.selectedIndex]]}})
    const res=await current.result
    if(job!==current||res.canceled)return
    cancel()
    results.replaceChildren()
    el(results,"b","Practice run · scenario "+(menu.selectedIndex+1))
    if(res.error)el(results,"p",res.error.replace(/^Scenario 1 · /,""),"opsWarn")
    const prediction=box.querySelector(".opsPrediction input")?.value
    if(prediction)el(results,"small","You predicted · "+prediction)
    if(res.runs?.[0])outcome(results,res.runs[0])
  }
  clear()
  return {box,clear,cancel}
}
