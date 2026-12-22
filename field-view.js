import {pythonLiteral} from "./python-values"
import {executeLesson} from "./runner"

function add(host,tag,text="",className=""){
 const child=document.createElement(tag)
 child.className=className
 child.textContent=text
 host.append(child)
 return child
}
function frames(host,rows,board){
 const label=add(host,"label","","fieldStep")
 const caption=add(label,"b")
 const slider=add(label,"input")
 slider.type="range"
 slider.min=1
 slider.max=rows.length
 slider.value=1
 slider.disabled=rows.length===1
 slider.setAttribute("aria-label",board?"Board tick":"Trace step")
 const pane=add(host,"div")
 function show(){
  const i=slider.valueAsNumber,row=rows[i-1]
  pane.replaceChildren()
  caption.textContent=(board?"Tick ":"Step ")+i+" / "+rows.length+" · "+(board?row.ms+" ms":row[0])
  if(board){
   add(pane,"small","Button "+row.button+" · raw "+row.raw)
   if(row.led!=null)add(pane,"b",row.led?"● LED on":"○ LED off",row.led?"fieldOn":"")
   if(row.ODR)add(pane,"code","ODR "+row.ODR)
   if(row.pwm!=null){
    const max=host.dataset.kind==="pi"?1:255
    const meter=add(pane,"meter")
    meter.max=max
    meter.value=row.pwm
    meter.setAttribute("aria-label","PWM duty")
    add(pane,"span","PWM "+row.pwm+" / "+max)
   }
   if(row.serial.length)add(pane,"pre","Serial → "+row.serial.join(" · "))
  }else{
   add(pane,"pre",Object.entries(row[1]).map(([k,v])=>k+" = "+v).join("\n"))
  }
 }
 slider.oninput=show
 show()
}
function render(host,res,lab){
 const {kind}=lab
 const v=res.view
 host.dataset.kind=kind
 if(v===undefined||v===null)return
 if(kind==="figure"&&v.events?.[0]?.[0]==="png"){
  const img=add(host,"img")
  img.src="data:image/png;base64,"+v.events[0][1]
  img.alt="Your Matplotlib chart"
  img.style.maxWidth="100%"
  return
 }
 if(kind==="regex"){
  for(const [i,s] of v.strings.entries()){
   const match=v.matches[i],line=add(host,"div","","fieldMatch")
   if(!match){add(line,"code",s||'""');add(line,"small","No match");continue}
   const [at,full,...groups]=match
   const text=add(line,"code",s.slice(0,at))
   add(text,"mark",full||"∅")
   text.append(s.slice(at+full.length))
   add(line,"small","Index "+at+(groups.length?" · Groups "+JSON.stringify(groups):""))
  }
  return
 }
 if(["arduino","stm32","pi"].includes(kind))return frames(host,kind==="pi"?v.events:v,true)
 const value=kind==="fp"?v:v.value
 if(v.cost){
  add(host,"small",v.cost+" Python line steps · variables before each line · first 45 snapshots")
  if(v.events.length)frames(host,v.events,false)
 }else if(kind!=="fp"&&v.events?.length){
  const list=add(host,"ol","","opsEvents")
  for(const event of v.events){
   const row=add(list,"li")
   for(const token of event)add(row,"code",String(token),"fieldToken")
  }
 }
 add(host,"pre",kind==="portfolio"||kind==="script"?"Result → "+pythonLiteral(value):"Return → "+JSON.stringify(value))
 if(lab.reportKeys&&lab.resultLabels&&value&&typeof value==="object"&&!Array.isArray(value)){
  const list=add(host,"dl","","fieldResults")
  lab.reportKeys.forEach((key,i)=>{
   add(list,"dt",key+" · "+lab.resultLabels[i])
   add(list,"dd",Object.hasOwn(value,key)?JSON.stringify(value[key]):"Missing key")
  })
 }
 const data=lab.reportKeys?lab.reportKeys.map(key=>value?.[key]):value
 if(lab.chart&&lab.labels.length>1&&Array.isArray(data)){
  for(const [i,series] of data.entries()){
   if(!Array.isArray(series)||!series.length||!series.every(Number.isFinite))continue
   add(host,"b",lab.labels[i]||"Series "+(i+1))
   chartValues(host,series)
  }
 }else if(Array.isArray(value)&&value.length>1&&value.every(Number.isFinite)){
  if(lab.chart)add(host,"b",lab.labels[0])
  chartValues(host,value)
 }
}
function chartValues(host,value){
  const scale=Math.max(...value.slice(0,32).map(Math.abs))||1
  add(host,"small","Index and value · centre line is zero · scale ±"+Number(scale.toPrecision(5))+(value.length>32?" · first 32 entries":""))
  const chart=add(host,"div","","fieldChart")
  for(const [i,n] of value.slice(0,32).entries()){
   const line=add(chart,"div")
   add(line,"span",i+" · "+Number(n.toPrecision(5)))
   const track=add(line,"div")
   const bar=add(track,"i","",n<0?"negative":"")
   bar.style.width=50*Math.abs(n)/scale+"%"
  }
}
export function fieldResult(host,res,lab){
 host.replaceChildren()
 if(res.view==null)return
 const box=add(host,"section","","shellBox opsBox fieldLab")
 add(box,"b",res.error?"Inspect the failed run":"First run")
 render(box,res,lab)
}
export function fieldPanel(t,source,busy){
 const lab=t.spec.fieldLab,box=document.createElement("section")
 box.className="shellBox opsBox fieldLab"
 add(box,"b",lab.kind.toUpperCase()+" · Offline lab")
 const count=lab.cases.length
 add(box,"small",lab.kind==="portfolio"?
  (lab.blind?"Try the first input here. Submission checks all "+count+" scenarios.":"Practise on any input without earning XP. Submit to check all "+count+"."):
  lab.blind?"Try the first input here. Submission also checks two more inputs.":"Practise on any input without earning XP. Submit to check all three.")
 if(lab.support){
  const helpers=add(box,"details")
  add(helpers,"summary","Supplied Python helpers")
  add(helpers,"pre",lab.support)
 }
 const controls=add(box,"div","","opsControls")
 const menu=add(controls,"bq-picker")
 menu.setAttribute("aria-label","Practice input")
 lab.cases.slice(0,lab.blind?1:count).forEach((_,i)=>add(menu,"option","Input "+(i+1)))
 if(menu.isConnected)menu.render()
 const run=add(controls,"button","Try draft","subtle")
 const example=t.workedRun?add(controls,"button","Run worked example","subtle"):null
 const input=add(box,"pre")
 const board=["arduino","pi","stm32"].includes(lab.kind)
 let custom,button,raw
 if(board){
  custom=add(box,"details")
  add(custom,"summary","Experiment with the switch and sensor")
  const toggle=add(custom,"label"," Press button on tick 2 ")
  button=add(toggle,"input")
  button.type="checkbox"
  const pot=add(custom,"label","Sensor on tick 2 ")
  raw=add(pot,"input")
  raw.type="range"
  raw.min=0
  raw.max=1023
  add(custom,"small","Practice runs use your changes. Submitting checks the original inputs.")
  button.onchange=raw.oninput=update
 }
 const results=add(box,"div","","opsPractice")
 results.setAttribute("role","status")
 let job,timer
 function cancel(){clearTimeout(timer);job?.cancel();job=null;run.disabled=false;if(example)example.disabled=false}
 function scenario(){
  const x=lab.cases[menu.selectedIndex]
  if(!board)return x
  const rows=x.map(row=>row.slice())
  rows[1][1]=Number(button.checked)
  rows[1][2]=raw.valueAsNumber
  rows[2][3]=rows[1][1]
  return rows
 }
 function clear(){
  if(board){
   const row=lab.cases[menu.selectedIndex][1]
   button.checked=Boolean(row[1])
   raw.value=row[2]
  }
  update()
 }
 function update(){
  cancel()
  results.replaceChildren()
  const x=scenario()
  if(lab.kind==="portfolio"){
   const i=menu.selectedIndex
   input.textContent=lab.calls[i]+"\nExpected → "+pythonLiteral(lab.expected[i])
   return
  }
  input.textContent=lab.kind==="script"?"x = "+pythonLiteral(x):typeof x==="string"?x:JSON.stringify(x)
 }
 menu.onchange=clear
 run.onclick=()=>preview(false)
 if(example)example.onclick=()=>preview(true)
 async function preview(worked){
  clearTimeout(timer)
  if(job||busy())return
  const code=worked?t.guide.sample:source()
  if(!code.trim()){results.textContent="Write a draft in the editor first.";return}
  results.textContent="Running…"
  run.disabled=true
  if(example)example.disabled=true
  const current=job=executeLesson(document.createElement("div"),t.l,code,{fieldLab:{...lab,practice:true,cases:[scenario()]}})
  const result=await current.result
  if(current!==job||result.canceled)return
  cancel()
  results.replaceChildren()
  add(results,"b",(worked?"Worked example":"Draft")+" · input "+(menu.selectedIndex+1))
  if(worked){
   add(results,"pre",code)
   add(results,"p","This run used the teaching example. Your draft is unchanged. Compare the result with the requirement before trying your code.")
  }
  if(result.error)add(results,"p",result.error.replace(/^Run 1 · /,""),"opsWarn")
  render(results,result,worked?{...lab,reportKeys:null}:lab)
 }
 clear()
 function changed(){
  if(lab.kind!=="regex")return
  clearTimeout(timer)
  cancel()
  timer=setTimeout(()=>{if(box.isConnected)run.click()},350)
 }
 return {box,cancel,clear,changed}
}
