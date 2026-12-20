import {panel} from "./lab-controls"
import {executeLesson} from "./runner"
import {safeLookup} from "./security"

function validation(h,r){
 const writing=r.k===9
 panel(h,writing?[]:[["data","Test booking",'{"port":"Bay","seats":2}']],({data,answer})=>{
  let b
  try{b=JSON.parse(writing?answer:data)}catch{return "Enter valid JSON."}
  if(!["Bay","Reef"].includes(b?.port))return "Unknown or missing port."
  if(!Number.isInteger(b.seats))return "Seats must be a whole number."
  if(b.seats<1||b.seats>6)return "Count outside 1–6."
  return Object.keys(b).length===2?"Server · valid booking":"Unexpected fields."
 })
}
function binding(h,r){
 let job
 const slot=document.createElement("div")
 panel(h,[["name","Crew name · Jo, O'Neil or Bo","O'Neil"]],({name,answer},action)=>{
  job?.cancel()
  const src=r.k===9?answer:"SELECT id FROM crew WHERE name = ?"
  if(!safeLookup(src))return "Type the fixed lookup in your answer before running it."
  if(action==="query"){
   const task=job=executeLesson(slot,{lang:"SQL"},src,{boundCrew:name})
   task.result.then(data=>{
    if(!data.canceled&&job===task)h.querySelector("output").textContent=data.error||data.output
   })
   return "Checking the local SQLite table…"
  }
  return src+"\nSeparate value   "+name
 },{query:"Run bound lookup"})
 return ()=>job?.cancel()
}
function safeText(h){
 const frame=document.createElement("iframe")
 frame.sandbox="";frame.title="Fixed markup and plain text comparison"
 frame.style.cssText="width:100%;height:110px;background:white"
 frame.srcdoc="<b>Welcome</b><hr><p>&lt;b&gt;Welcome&lt;/b&gt;</p>"
 h.append(frame)
 panel(h,[["comment","Type a plain message below the fixed markup comparison","<b>Welcome</b>"]],({comment})=>"Literal output\n"+comment)
}
function secrets(h){
 panel(h,[["kind","Fictional setting",["API key","Public title","Password verifier"]],["place","Destination",["Browser bundle","Protected server","Shared example"]],["history","Private key previously committed",false]],({kind,place,history})=>{
  const msg=kind==="Public title"?"Public setting":place!=="Protected server"?"Stop · private data would be shared":kind==="API key"?"Use managed secret storage":"Use a maintained password library"
  return msg+(history?"\nRotate the exposed key and follow the incident process.":"")
 })
}
function permission(h){
 panel(h,[["user","Requester",["Jo","Bo","Guest"]],["role","Role",["Rider","Dispatcher"]],["action","Operation",["Read","Cancel","Refund"]],["csrf","Change token verified",true]],({user,role,action,csrf})=>{
  if(user==="Guest")return "Sign in first."
  if(action!=="Read"&&!csrf)return "Blocked · missing change verification."
  const pass=role==="Dispatcher"?action==="Read":user==="Jo"&&action!=="Refund"
  return "Order 1042 · owner Jo\nDispatchers can read only. Riders can read or cancel their own orders.\n"+(pass?"Allowed":"Denied")
 })
}
function release(h){
 panel(h,[["version","Installed major version",2],["role","Report role",["admin","read"]],["log","Log field",["email","count"]],["tests","Tests and recovery plan checked",false]],({version,role,log,tests})=>
  [!(Number.isInteger(version)&&version>=3)&&"Review advisory · versions below 3 affected",role!=="read"&&"Reduce access",log!=="count"&&"Remove personal data",!tests&&"Check tests and recovery"].filter(Boolean).join("\n")||"All four practice checks passed.")
}
export const safetyTools={validation,binding,safeText,secrets,permission,release}
