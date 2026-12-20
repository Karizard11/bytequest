import {panel} from "./lab-controls"

export function schedule(source,lock){
 let counter=0,owner=""
 const mem={A:null,B:null},log=[]
 for(const id of source.toUpperCase().replace(/\s/g,"").slice(0,12)){
  if(!["A","B"].includes(id))return {error:"Use only the thread letters A and B."}
  if(mem[id]==="done")log.push(id+" already finished")
  else if(lock&&owner&&owner!==id)log.push(id+" blocked by "+owner)
  else if(mem[id]===null){
   if(lock)owner=id
   mem[id]=counter
   log.push(id+" reads "+counter)
  }else{
   counter=mem[id]+1;owner="";mem[id]="done"
   log.push(id+" writes "+counter)
  }
 }
 return {counter,log,done:mem.A==="done"&&mem.B==="done"}
}
export function osCheck(p){
 if(![25,26,29].includes(p))return
 return {lang:"Schedule",check:s=>{
  const order=s.replace(/\s/g,"").toUpperCase()
  const result=schedule(order,p===29)
  if(result.error)return result.error
  if(!order.startsWith(p===29?"ABA":p===25?"B":"A")||order.length!==(p===29?5:4))return "Check the required opening turns and length."
  if(!result.done)return "One thread still has unfinished work."
  return result.counter===(p===26?1:2)?"":"Compare the two reads. Did they happen before the first write?"
 }}
}
function threads(h,r){
 const task=!!r.model.tasks[0].l
 panel(h,task?[]:[["order","Thread steps · start at zero","ABAB"],["lock","Lock both steps",r.k>=7]],({answer,order,lock})=>{
  const guarded=task?r.k===9:lock
  const m=schedule(task?answer:order,guarded)
  return m.error||["Lock   "+(guarded?"on":"off"),...m.log,"Counter   "+m.counter,m.done?"Both finished":"Waiting for more steps"].join("\n")
 })
}
function processes(h){
 let a=0,b=0,open=0
 panel(h,[],(_,action)=>{
  if(action==="a")a++
  if(action==="b")b++
  if(action==="open")open++
  if(action==="close"&&open)open--
  if(action==="reset")open=a=b=0
  return "PID 7 · counter "+a+"\nPID 9 · counter "+b+"\n\nPID 7 open files   "+open+"\nStandard streams   0 input · 1 output · 2 errors"+(open?"\nExtra descriptors   3 through "+(open+2):"")
 },{a:"Increment A",b:"Increment B",open:"Open file",close:"Close last",reset:"Reset"})
}
function memoryLab(h){
 let frames=["main"],refs=2,exists=true
 panel(h,[],(_,action)=>{
  if(action==="push"&&frames.length<8)frames.push("call "+frames.length)
  if(action==="pop"&&frames.length>1)frames.pop()
  if(action==="drop"&&refs)refs--
  if(action==="collect"&&!refs)exists=false
  if(action==="reset"){frames=["main"];refs=2;exists=true}
  return "Call stack · newest first\n"+[...frames].reverse().join("\n")+"\n\nSeparate heap box · "+refs+" live references\n"+(refs?"Reachable":exists?"Eligible for collection":"Collected")
 },{push:"Call",pop:"Return",drop:"Drop reference",collect:"Collect",reset:"Reset"})
}
function queues(h){
 panel(h,[["order","Lock order",["A map first, B log first","Both map first"]],["jobs","Independent jobs",7],["workers","Workers",3]],({order,jobs,workers})=>{
  if(![jobs,workers].every(n=>Number.isInteger(n)&&n>0&&n<=100))return "Use 1–100 workers and jobs."
  return (order.startsWith("A ")?"A holds map → waits for log\nB holds log → waits for map\nDeadlock":"A takes map → takes log → releases both\nB can now take map")+
  "\n\nSeparate pool experiment\nInitially waiting   "+Math.max(0,jobs-workers)+"\nEqual rounds   "+Math.ceil(jobs/workers)
 })
}
export const osTools={processes,memoryLab,threads,queues}
