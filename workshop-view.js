import {burst} from "./design-systems"
import {executeLesson} from "./runner"

const add=(parent,tag,value,cls="")=>{
 const el=document.createElement(tag)
 el.className=cls
 el.textContent=value
 parent.append(el)
 return el
}
export function hasInputs(t){
 return t.spec?.replay||t.spec?.webTest?.inputs
}
const format=input=>typeof input==="string"?input:JSON.stringify(input,null,2)
export function inputPanel(t,read,busy){
 const {webTest,replay,blind}=t.spec
 const samples=webTest?.inputs||replay.map(([code])=>code)
 const body=document.createElement("section")
 body.className="shellBox opsBox fieldLab inputLab"
 add(body,"b",t.l.lang+" · "+(replay?"Supplied declarations":"Offline test inputs"))
 add(body,"small",blind?"Try the first example here. Submission also checks new inputs.":"Try a draft without earning XP. Submit to check every input.")
 if(webTest?.kind==="capacity")capacityPanel(body,webTest.inputs[0])
 const bar=add(body,"div","","opsControls")
 const list=add(bar,"bq-picker","")
 list.setAttribute("aria-label","Practice input")
 samples.slice(0,blind?1:3).forEach((_,i)=>add(list,"option","Input "+(i+1)))
 if(list.isConnected)list.render()
 const run=add(bar,"button","Try draft","subtle")
 const demo=t.workedRun?add(bar,"button","Run worked example","subtle"):null
 const data=add(body,"pre","")
 const output=add(body,"div","","opsPractice")
 output.setAttribute("role","status")
 let current
 function cancel(){
  current?.cancel()
  current=null
  run.disabled=false
  if(demo)demo.disabled=false
 }
 function clear(){
  cancel()
  data.textContent=format(samples[list.selectedIndex])
  output.replaceChildren()
 }
 list.onchange=clear
 run.onclick=()=>preview(false)
 if(demo)demo.onclick=()=>preview(true)
 async function preview(worked){
  if(busy()||current)return
  const source=worked?t.guide.sample:read()
  if(!source.trim()){output.textContent="Write a draft before running it.";return}
  const i=list.selectedIndex
  const spec=replay?{readout:worked?undefined:t.spec.readout,fields:worked?undefined:t.spec.fields,dotnet:t.spec.dotnet,port:t.spec.port,owner:t.spec.owner,practice:true,replay:[replay[i]]}:{webTest:{...webTest,practice:true,inputs:[samples[i]]}}
  run.disabled=true
  if(demo)demo.disabled=true
  output.textContent=worked?"Running example…":"Running draft…"
  const job=current=executeLesson(document.createElement("div"),t.l,source,spec)
  const result=await job.result
  if(job!==current||result.canceled)return
  cancel()
  output.replaceChildren()
  add(output,"b",(worked?"Worked example":"Draft")+" · input "+(i+1))
  if(worked){
   add(output,"pre",source)
   add(output,"p","This run used the example. Your draft is unchanged. Try the same input on your draft and compare the two results.")
  }
  if(result.lifetime)ownershipPanel(output,result.lifetime)
  if(result.replay)replayPanel(output,result.replay,samples[i].moves)
  add(output,"pre",result.error||result.output||"No output",result.error?"opsWarn":"")
 }
 clear()
 return {box:body,cancel,clear}
}

function ownershipPanel(parent,history){
 const box=add(parent,"label","Inspect ownership after each operation","fieldStep")
 const slider=add(box,"input")
 slider.type="range"
 slider.min=0
 slider.max=history.length-1
 slider.value=slider.max
 slider.setAttribute("aria-label","Ownership step")
 const details=add(box,"pre")
 slider.oninput=()=>{
  const row=history[slider.value].split(" ")
  const entries=["a","b","c","observed","shared","held"].map((label,i)=>label+" → "+(i!==3&&row[i]==="0"?"empty":row[i]))
  details.textContent="Step "+slider.value+" of "+slider.max+"\n"+entries.join("\n")+"\nWeak reference · "+(row[6]==="1"?"expired":"live")
 }
 slider.oninput()
}

function capacityPanel(body,initial){
 const form=add(body,"details","")
 add(form,"summary","Explore a burst")
 add(form,"p","Move the controls to inspect the model. Your submission uses the original scenarios. The 95th percentile counts successful responses only.")
 const values={...initial}
 const knobs={}
 for(const [name,low,high] of [["requests",1,40],["workers",1,10],["queue",0,30],["hits",0,initial.requests],["ms",2,100]]){
  const label=add(form,"label","","opsControls")
  const text=add(label,"span",name)
  const slider=add(label,"input","")
  slider.type="range"
  slider.min=low
  slider.max=high
  slider.value=values[name]
  slider.oninput=()=>{values[name]=Number(slider.value);render()}
  knobs[name]={slider,text}
 }
 const summary=add(form,"pre","")
 summary.setAttribute("aria-live","polite")
 function render(){
  values.hits=Math.min(values.hits,values.requests)
  knobs.hits.slider.max=values.requests
  knobs.hits.slider.value=values.hits
  for(const [key,x] of Object.entries(knobs))x.text.textContent=key+" · "+values[key]
  const r=burst(values)
  summary.textContent="Successful p95 · "+r.p95+" ms\nRefused · "+r.errors+" / "+values.requests+" ("+Math.round(r.errors*100/values.requests)+"%)\nCost · "+r.cost+" credits\nCompletion times (ms)\n"+r.times.join("  ")
 }
 render()
}
function replayPanel(parent,frames,moves){
 const label=add(parent,"label","Replay your moves ","opsControls")
 const slide=add(label,"input","")
 slide.type="range"
 slide.min=0
 slide.max=frames.length-1
 slide.value=0
 const board=add(parent,"pre","")
 board.setAttribute("aria-live","polite")
 slide.oninput=()=>{
  const i=Number(slide.value),s=frames[i]
  board.textContent=(i?"Move "+i+(moves[i-1]>0?" right":" left"):"Start")+"\n"+
   Array.from({length:7},(_,n)=>s.pos===n?"[◆]":" "+n+" ").join("")+"\n"+
   Object.keys(s).map(key=>key+" "+s[key]).join(" · ").slice(0,300)
 }
 slide.oninput()
}
