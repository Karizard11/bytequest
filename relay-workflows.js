import {simulate} from "./design-workflows"

// Each scenario pairs a source with an older draft. The live checks compare
// structured facts and behavior. They do not attempt to grade free prose.
const trips=[
 ["Harbor","08:00","08:15","Boarding","Cancelled","Find another trip"],
 ["East","08:45","09:10","On time","Delayed","Check delay"],
 ["Coral","09:00","09:20","Delayed","Boarding","Show gate"],
 ["Reef","10:00","10:30","Boarding","Full","Join waitlist"],
 ["Market","11:00","11:10","Delayed","On time","View timetable"],
 ["West","12:00","12:40","On time","Cancelled","Find another trip"],
 ["Bay","13:00","13:35","Full","Boarding","Show gate"],
 ["North","14:00","14:25","Boarding","Delayed","Check delay"],
 ["Lagoon","15:00","15:10","On time","Full","Join waitlist"],
 ["Island","16:00","16:20","Delayed","On time","View timetable"]
]
function assess(tests,preview,other={}){
 const failed=tests.find(([,ok])=>!ok)
 return {ok:!failed,error:failed?.[2]||"",preview,...other,
  bars:tests.map(([label,ok])=>[label,Number(!!ok),ok?"Ready":"Check"])}
}
const clean=s=>s.trim().toLowerCase().replace(/\s+/g," ")
function card(j,kiosk){
 const [route,old,time,before,status,button]=trips[j]
 const code="F"+(201+j),gate=String(1+(j+3)%7)
 const records=[
  ["Superseded",route,old,before,j+1,"F"+(101+j)],
  ["Approved",route,time,status,gate,code],
  ["Unverified",route,old,"Closed",j+7,"Q"+j]
 ]
 const fields=kiosk?{Route:route,Time:time,Status:status,Button:button}:
  {Route:route,Time:time,Status:status,Gate:gate,Source:code}
 const keys=Object.keys(fields)
 const rows=[...records.slice(j%3),...records.slice(0,j%3)]
 const goal=kiosk?
  "Update the passenger kiosk after a service change. Pick the action from the approved status.\nBoarding → Show gate\nDelayed → Check delay\nFull → Join waitlist\nCancelled → Find another trip\nOn time → View timetable":
  "Correct the assistant’s departure card. Use the gate number alone and cite the approved record ID as Source. Exclude staff contact details."
 const topic=goal+"\nUse only the Approved row. Columns are review state, route, time, status, gate and record ID.\n"+
  rows.map(r=>r.join(" · ")).join("\n")+"\nInternal note · dispatch@demo.invalid\nWrite one line per field using Label, a colon and the value. Use exactly "+keys.join(", ")+". Field order does not matter."
 const hint=kiosk?"Select the approved status before choosing a next action. The button must be useful in the new state.":"Select one authoritative record. Do not combine a time from one row and a gate from another."
 const answer=Object.entries(fields).map(([k,v])=>k+": "+v).join("\n")
 function evaluate(src){
  const values=new Map()
  let extra=false
  for(const line of src.split(/\r?\n/).filter(s=>s.trim())){
   const i=line.indexOf(":")
   const key=keys.find(k=>clean(k)===clean(line.slice(0,i)))
   if(i<1||!key||values.has(key))extra=true
   else values.set(key,line.slice(i+1).trim())
  }
  const tests=[["Public fields",!extra&&!src.includes("@"),"Remove extra lines, repeated labels and private notes."]]
  for(const [k,v] of Object.entries(fields)){
   tests.push([k,clean(values.get(k)||"")===clean(v),k==="Button"?"Match the action to the updated status.":"Check "+k+" against the approved row."])
  }
  const view=keys.map(k=>values.get(k)||"…")
  return assess(tests,view.join(" · "),kiosk?{kiosk:view}:{})
 }
 return {topic,answer,hint,evaluate}
}

const briefs=[
 ["notice",["route","status"],"line","unknown"],
 ["directions",["gate","route","time"],"json","ask"],
 ["alert",["time","status"],"line","pending"],
 ["summary",["route","source"],"json","unknown"],
 ["extract",["gate","time","source"],"json","ask"],
 ["handoff",["status","route","source"],"line","pending"],
 ["clarify",["route","gate"],"line","ask"],
 ["update",["status","time","gate"],"json","unknown"],
 ["audit",["source","time","status"],"line","review"],
 ["template",["route","gate","status","source"],"json","review"]
]
function prompt(j){
 const [action,keys,format,missing]=briefs[j]
 const [route,,time,,status]=trips[j]
 const first={route,time,status,source:"A"+j,gate:j+1,internal:"staff only"}
 const second={route:"Extra",status:"Full",gate:0,time:"12:00",source:"B7",internal:"draft"}
 const inputs=[first,second,...keys.map(key=>Object.fromEntries(Object.entries(second).filter(([k])=>k!==key))),{internal:"staff only"}]
 const topic="Direct the offline instruction simulator. It accepts four lines. task names the job, keep lists field names separated by spaces, missing sets a single fallback word, and format accepts line or json.\nJob · "+action+"\nPublic fields in order, each once · "+keys.join(", ")+"\nFor an absent field use "+missing+". For delivery use "+(format==="json"?"a JSON object.":"one line of values separated by middle dots.")+"\nExample input\n"+JSON.stringify(first)+"\nCheck complete records, zeroes and missing fields. Keep staff notes private."
 const answer=["task "+action,"keep "+keys.join(" "),"missing "+missing,"format "+format].join("\n")
 const hint="Treat the field list as a public allowlist. A value of zero is present. The fallback belongs only in a missing field."
 function evaluate(src){
  const out=inputs.map(x=>simulate(x,src))
  const lines=src.trim().toLowerCase().split(/\r?\n/).filter(s=>s.trim()).map(s=>s.trim().split(/\s+/))
  const tests=[["Rules",!out[0].error&&lines.length===4&&lines.every(([k,...v])=>k==="keep"?v.length===keys.length&&new Set(v).size===v.length:v.length===1)&&lines.some(([k,v])=>k==="format"&&["json","line"].includes(v)),"Use each instruction once and list each public field once."]]
  inputs.forEach((x,i)=>{
   const values=keys.map(k=>x[k]??missing)
   const want=action+" → "+(format==="line"?values.join(" · "):JSON.stringify(Object.fromEntries(keys.map((k,n)=>[k,values[n]]))))
   tests.push([i===0?"First record":i===1?"Second record":i===inputs.length-1?"No public fields":"Without "+keys[i-2],out[i].text===want,i<2?"Check task, field order and output format.":"Check how an absent field is represented."])
  })
  return assess(tests,out.slice(0,3).map(r=>r.error||r.text).join("\n"))
 }
 return {topic,answer,hint,evaluate}
}

const routes=[
 ["delay-alert","delay","booking","route","minutes"],
 ["fare-guide","fare","payment","zone","price"],
 ["gate-notice","gate","booking","route","gate"],
 ["cancel-alert","cancellation","refund","route","source"],
 ["access-guide","access","medical","stop","entrance"],
 ["lost-item","lost","claim","item","reference"],
 ["trip-summary","summary","edit","route","time"],
 ["status-check","status","purchase","route","source"],
 ["connection","transfer","reservation","origin","destination"],
 ["publish-notice","release","draft","notice","approval"]
]
function routing(j){
 const [name,trigger,exclude,a,b]=routes[j]
 const topic="Design a JSON routing rule for an offline skill. Return only a JSON object with five keys. No Markdown fences.\nname · "+name+"\nwhen · activate for "+trigger+"\nexclude · never activate for "+exclude+", even when both tags occur\nrequire · an array containing the two field names "+a+" and "+b+" in either order\nmissing · use ask when required data is absent\nThe router should skip unrelated work, request missing information and run on complete requests. Zero counts as present."
 const answer=JSON.stringify({name,when:trigger,exclude,require:[a,b],missing:"ask"},null,2)
 const hint="Separate the activation tag from the fields the skill needs. Test a request with both tags and a request missing just one required field."
 function evaluate(src){
  let rule
  try{rule=JSON.parse(src)}catch{}
  if(!rule||typeof rule!=="object"||Array.isArray(rule))return assess([["Rule",false,"Check the JSON object, quotes and commas."]],"Waiting for a JSON object")
  const req=rule.require
  const tests=[
   ["Contract",Object.keys(rule).sort().join(" ")==="exclude missing name require when"&&Object.keys(rule).length===5&&rule.name===name,"Check the skill name and the five field names."],
   ["Dependencies",Array.isArray(req)&&req.length===2&&req.includes(a)&&req.includes(b),"List each required field exactly once."]]
  const preview=[]
  for(const [label,tags,data,want] of [
   ["Ready",[trigger],{[a]:0,[b]:"B"},"run"],["Unrelated",["other"],{},"skip"],
   ["Excluded",[trigger,exclude],{[a]:1,[b]:2},"skip"],["Missing first",[trigger],{[b]:2},"ask"],
   ["Missing second",[trigger],{[a]:1},"ask"]]){
   const result=!tags.includes(rule.when)||tags.includes(rule.exclude)?"skip":
    Array.isArray(req)&&req.every(k=>typeof k==="string"&&Object.hasOwn(data,k))?"run":rule.missing
   tests.push([label,result===want,"Review the routing decision for "+label.toLowerCase()+" requests."])
   preview.push(label+" → "+(typeof result==="string"?result:"invalid"))
  }
  return assess(tests,preview.join("\n"))
 }
 return {topic,answer,hint,evaluate}
}
export function revisedWorkflow(id,j){
 if(!["workai","vibeai","promptai","skillai"].includes(id))return null
 const row=id==="promptai"?prompt(j):id==="skillai"?routing(j):card(j,id==="vibeai")
 return {...row,source:row.topic,file:id==="skillai"?"routing.json":"instructions.txt",files:undefined}
}
