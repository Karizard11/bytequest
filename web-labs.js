import {panel,jsonTask} from "./lab-controls"
function address(h){
 const cache=new Map()
 panel(h,[["url","Address","https://bay.test/trips?page=2#top"],["age","Elapsed seconds",5]],({url,age},action)=>{
  if(action==="reset")cache.clear()
  let u
  try{u=new URL(url)}catch{return "Include a scheme and a host."}
  if(!/^https?:$/.test(u.protocol))return "Use HTTP or HTTPS."
  const known=["bay.test","api.bay.test","dock.test"].indexOf(u.hostname)
  const hit=cache.has(u.hostname)&&age>=0&&age<60
  if(action==="visit"&&known>=0)cache.set(u.hostname,true)
  return ["Scheme   "+u.protocol.slice(0,-1),"Host   "+u.hostname,"Port   "+(u.port||(u.protocol==="https:"?443:80)),
   "Request target   "+u.pathname+u.search,"Fragment   "+u.hash,"DNS · simulated, lifetime 60 seconds",
   known<0?"Unknown host. Try dock.test or bay.test.":(hit?"Browser cache":"Browser → resolver")+" → 192.0.2."+(8+known)].join("\n")
 },{visit:"Visit offline",reset:"Clear cache"})
}
function network(h){
 panel(h,[["delay","One way in milliseconds",15],["size","Bytes to send",1000],["rate","Bytes per millisecond",50],["chunk","Bytes per packet",400]],({delay,size,rate,chunk})=>{
  if(![delay,size,rate,chunk].every(Number.isSafeInteger)||Math.min(rate,chunk)<1||Math.min(delay,size)<0)return "Use whole numbers and positive rates and packet sizes."
  return "Client → server → client\nTravel   "+delay*2+" ms\nTransfer   "+size/rate+" ms\nPackets   "+Math.ceil(size/chunk)+"\nTotal without processing   "+(delay*2+size/rate)+" ms"
 })
}
export function response(method,path,type,body){
 if(!["/trips","/trips/7","/boats","/timetable"].includes(path))return "404 · Unknown path"
 const allowed=["/boats","/timetable"].includes(path)?["GET"]:path==="/trips"?["GET","POST"]:["GET","PUT","PATCH","DELETE"]
 if(!allowed.includes(method))return "405 · Allow "+allowed.join(", ")
 if(method==="GET")return "200 · Read "+path
 if(method==="DELETE")return "204 · No content"
 if(type!=="application/json")return "415 · Check Content-Type"
 let value
 try{value=JSON.parse(body)}catch{return "400 · Cannot read JSON"}
 if(!Number.isInteger(value?.seats)||value.seats<1)return "422 · Need positive whole seats"
 return method==="POST"?"201 · New trip":"200 · Updated"
}
function requests(h,r){
 panel(h,[["method","Method",r.model.tasks[0].l?["POST"]:["GET","POST","PATCH","PUT","DELETE"]],["path","Path",["/trips","/boats","/trips/7","/timetable","/unknown"]],["type","Content-Type",["application/json","text/plain"]],...(r.model.tasks[0].l?[]:[["body","JSON body",'{"seats":1}']])],({method,path,type,body,answer})=>{
  if(r.model.tasks[0].l)body=answer
  return "Offline request\n"+method+" "+path+"\nContent-Type: "+type+"\n"+(["GET","DELETE"].includes(method)?"":body+"\n")+"← "+response(method,path,type,body)
 })
}
function session(h){
 panel(h,[["kind","Mechanism",["Session cookie","Signed JWT"]],["stored","Active session record",true],["verified","Signature and issuer accepted",true],["aud","Audience",["ferry","map"]],["time","Minute now",4]],({kind,stored,verified,aud,time})=>{
  if(kind==="Session cookie")return "Set-Cookie: visit=demo → Cookie: visit=demo\nLookup → "+(stored?"200 · Jo":"401 · Missing session")
  return "Header · payload · signature\nClaims   Jo / "+aud+" / expires 10\nSimulated verification → "+(!verified?"Unverified":aud!=="ferry"?"Wrong recipient":time>=10?"Expired":time>=0?"Accepted":"Check the clock")
 })
}
function tls(h){
 panel(h,[["host","Certificate covers",["bay.test","dock.test"]],["day","Day now",4],["trust","Trusted chain",true]],({host,day,trust})=>
  "Connecting to bay.test\n"+(host!=="bay.test"?"Stop · wrong name":!(day>=2&&day<=6)?"Stop · valid only on days 2–6":!trust?"Stop · untrusted chain":"Identity checks passed → protected channel\nBusiness reputation remains unknown."))
}
function cache(h){
 panel(h,[["origin","Page",["https://bay.test","https://map.test"]],["allow","Allowed reader",["https://bay.test","https://map.test"]],["age","Age in seconds",80],["match","Version unchanged",true]],({origin,allow,age,match})=>
  "GET https://api.test/trips\n"+(age<60?"Fresh copy · max-age=60":match?"304 · reuse after check":"200 · replace old copy")+"\n"+(origin===allow?"Page may read":"Browser blocks reading"))
}
const broken=["POST /timetable","POST /trips","Access-Control-Allow-Origin: https://map.test","Authorization: Bearer old",'GET /trips\nIf-None-Match: "t0"']
export function inspect(i,src){
 const [first,second="",...rest]=src.trim().split(/\r?\n/)
 if(rest.length)return "Remove unexpected lines."
 const [method,path,extra]=first.trim().split(/\s+/)
 const header=(i===1||i===4?second:first).match(/^([\w-]+):\s*(.+)$/)
 const has=(name,value)=>header?.[1].toLowerCase()===name&&header[2].trim()===value
 const target=i===0?"/timetable":"/trips"
 if([0,1,4].includes(i)&&(extra||path!==target))return "Check the request line for "+target+"."
 if([2,3].includes(i)&&second)return "Use only one header."
 if(i===0)return method==="GET"&&!second?"":"405 · Allow GET. Use just the request line."
 if(i===1)return method!=="POST"?"Use the creation method.":has("content-type","application/json")?"":"415 · Body is ready. Check the media type."
 if(i===2)return has("access-control-allow-origin","https://bay.test")?"":"200 · Browser blocked the page. Check the exact origin."
 if(i===3)return has("authorization","Bearer fresh")?"":"401 · Check the renewed credential."
 return method==="GET"&&has("if-none-match",'"t1"')?"":"Check the saved version and GET method."
}
function inspector(h,r){
 const i=Math.floor(r.k/2),fix=r.k%2
 panel(h,fix?[]:[["trial","Try a repair",broken[i]]],({answer,trial})=>{
  const request=fix?answer:trial
  return "Original\n"+broken[i]+"\n"+inspect(i,broken[i])+"\n\nYour change\n"+(request||"Enter a repair")+"\n"+(request?(inspect(i,request)||["200 · timetable","201 · booking","200 · page can read","200 · signed in","200 · new version t2"][i]):"")
 })
}
export function webCheck(p,answer){
 if(p===35||p===36)return jsonTask(answer)
 if(p>=71&&p%2)return {lang:"HTTP",check:text=>inspect(Math.floor((p-70)/2),text)}
}
export const webTools={address,network,requests,payload:requests,session,tls,cache,inspector}
