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
 const bar=add(body,"div","","opsControls")
 const list=add(bar,"select","")
 list.setAttribute("aria-label","Practice input")
 samples.slice(0,blind?1:3).forEach((_,i)=>add(list,"option","Input "+(i+1)))
 const run=add(bar,"button","Try draft","subtle")
 const data=add(body,"pre","")
 const output=add(body,"div","","opsPractice")
 output.setAttribute("role","status")
 let current
 function cancel(){
  current?.cancel()
  current=null
  run.disabled=false
 }
 function clear(){
  cancel()
  data.textContent=format(samples[list.selectedIndex])
  output.replaceChildren()
 }
 list.onchange=clear
 run.onclick=async()=>{
  if(busy()||current)return
  const source=read()
  if(!source.trim()){output.textContent="Write a draft before running it.";return}
  const i=list.selectedIndex
  const spec=replay?{practice:true,replay:[replay[i]]}:{webTest:{...webTest,practice:true,inputs:[samples[i]]}}
  run.disabled=true
  output.textContent="Running draft…"
  const job=current=executeLesson(document.createElement("div"),t.l,source,spec)
  const result=await job.result
  if(job!==current||result.canceled)return
  cancel()
  output.replaceChildren()
  add(output,"b","Draft · input "+(i+1))
  add(output,"pre",result.error||result.output||"No output",result.error?"opsWarn":"")
 }
 clear()
 return {box:body,cancel,clear}
}
