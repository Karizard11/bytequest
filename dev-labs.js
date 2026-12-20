import {panel} from "./lab-controls"

const folders={"/":["work"],"/work":["bay"],"/work/bay":["src","package.json","README.md",".env",".gitignore"],"/work/bay/src":["main.py"]}
export function shellStep(cwd,line){
 const show=(msg,path=cwd)=>({cwd:path,msg})
 const cmd=line.trim().replace(/\s+/g," ")
 if(cmd==="pwd")return show(cwd)
 if(cmd==="ls"||cmd==="ls -a")return show(folders[cwd].filter(x=>cmd==="ls -a"||!x.startsWith(".")).join("  "))
 if(cmd.startsWith("cd ")){
  const dest=cmd.slice(3)
  const stack=dest.startsWith("/")?[]:cwd.split("/").filter(Boolean)
  for(const part of dest.split("/")){
   if(part==="..")stack.pop()
   else if(part&&part!=="."){
    stack.push(part)
    if(!folders["/"+stack.join("/")])return show("Folder not found.")
   }
  }
  const path="/"+stack.join("/")
  return show("Now in "+path,path)
 }
 return show("Supported commands   pwd, ls, ls -a, cd folder, cd ..")
}
export function localCheck(p,answer){
 if(p===19)return {lang:"JSON",check:text=>{
  try{
   const obj=JSON.parse(text)
   if(Object.keys(obj).length===1&&Object.keys(obj.scripts).length===1&&obj.scripts.verify==="node check.js")return ""
  }catch{}
  return "Check the nested scripts object, command and double quotes."
 }}
 if(p===39)return {lang:"Fare",check:text=>/^double\s*\(\s*fare\s*\)\s*\+\s*3$/.test(text)?"":"Use double on the changing fare, then add the new fee."}
 if([1,2,3,6,10,12,14,17,40,41,42,43,44].includes(p))return {lang:"Terminal",check:text=>text.replace(/[ \t]+/g," ")===answer?"":"Compare the command, options and file names with the example. Leave out the prompt."}
}
function paths(h){
 let cwd="/work/bay"
 panel(h,[["line","Practice terminal · try pwd, ls, ls -a or cd src","ls"]],({line},action)=>{
  if(action==="home")cwd="/work/bay"
  if(action!=="run")return "Working folder   "+cwd
  const next=shellStep(cwd,line)
  cwd=next.cwd
  return "$ "+line+"\n"+next.msg
 },{run:"Run locally in lab",home:"Reset folder"})
}
function packages(h){
 const installed=new Set()
 panel(h,[["env","Selected Python",["system",".venv"]],["match","Manifest and lockfile agree",true]],({env,match},action)=>{
  if(action==="install")installed.add(env)
  return "python → "+env+"\nimport buoy → "+(installed.has(env)?"Ready":"ModuleNotFoundError")+"\n\nSeparate npm project\nnpm ci → "+(match?"Ready for clean install":"Stop · resolve dependency mismatch")
 },{install:"Simulate installing buoy"})
}
function errors(h){
 panel(h,[["value","Seat count as JSON","\"4\""]],({value})=>{
  let n
  try{n=JSON.parse(value)}catch{return "Could not read JSON. Try 4 or a quoted digit."}
  const msg=typeof n!=="number"?"TypeError: expected a number":!Number.isInteger(n)||n<1?"ValueError: expected a positive integer":""
  return msg?"Simulated traceback\nFile app.py, line 3 in main\nFile trips.py, line 17 in parse\n"+msg:"Accepted   "+n
 })
}
function debuggerLab(h){
 let step=0
 panel(h,[["fare","Starting fare",4],["breakpoint","Pause before",["2","3"]]],({fare,breakpoint},action)=>{
  if(!Number.isSafeInteger(fare)||fare<0)return "Use a small whole fare."
  if(!action||action==="reset")step=0
  if(action==="into"||action==="over")step=step===0&&action==="over"?2:Math.min(step+1,3)
  if(action==="resume")step=step<2&&breakpoint==="2"?2:3
  return "1  total = double(fare)\n2  total = total + 1\n3  display(total)\n\n"+
   ["Paused before line 1","Inside double · return "+fare+" × 2","Paused before line 2","Paused before line 3"][step]+
   "\nWatch · fare "+fare+"   total "+(step<2?"unset":2*fare+(step===3?1:0))
 },{into:"Step into",over:"Step over",resume:"Continue",reset:"Reset"})
}
function reviewLab(h){
 const sequence=["Clone","Branch","Edit","Stage","Commit","Push","Open review","Revise","Stage","Commit","Push"]
 let n=0
 panel(h,[],(_,action)=>{
  if(action==="Reset")n=0
  else if(action&&n<sequence.length){
   if(sequence[n]!==action)return "Check the order. Try "+sequence[n]+" next."
   n++
  }
  return "Offline rehearsal · no repository changes\n"+sequence.slice(0,n).join(" → ")+"\nBranch   "+(n>1?"fix-fare":n?"main":"none")+"\nLocal changes committed   "+(n>=10?2:n>=5?1:0)+"\nReview   "+(n>=11?"Updated with feedback":n>=7?"Please add a test for zero fare":"Not yet open")+"\n"+(sequence[n]?"Next   "+sequence[n]:"Ready for another review")
 },Object.fromEntries([...sequence,"Reset"].map(s=>[s,s])))
}
export const devTools={paths,packages,errors,debuggerLab,reviewLab}
