import {localdev} from "./localdev"
import {localCheck} from "./dev-labs"
import {operating} from "./os-course"
import {osCheck} from "./os-labs"
import {language} from "./langbuild"
import {languageCheck} from "./interpreter"
import {security,securityCheck} from "./security"
import {webnet} from "./webnet"
import {webCheck} from "./web-labs"
import {maths,logicChallenge} from "./discrete"
import {computing} from "./cs0"

export function machine(code,initial,limit=64){
 const ram=initial.slice(),steps=[]
 const lines=code.trim().toUpperCase().split(/\r?\n/).map(line=>line.trim()).filter(Boolean)
 let pc=0,value=0
 const done=(error="",halted=false)=>({pc,value,ram,steps,error,halted})
 if(!lines.length||lines.length>8)return done("Use one to eight instructions.")
 for(const [i,line] of lines.entries()){
  if(!/^(?:(?:LOAD|STORE|ADD|SUB|SET|JMP|JZ)\s+\d{1,3}|HALT)$/.test(line))
   return done("Syntax error on line "+(i+1)+". Check the instruction and number.")
 }
 while(steps.length<Math.min(64,limit)){
  if(!lines[pc])return done("No instruction at position "+pc+". Check jumps and finish with HALT.")
  const line=lines[pc], [op,arg]=line.split(/\s+/),n=Number(arg),at=pc
  if(["LOAD","STORE","ADD","SUB"].includes(op)&&n>=4)return done("Runtime error. RAM has cells 0 through 3.")
  if(op==="SET"&&n>255)return done("SET accepts one byte, from 0 through 255.")
  pc++
  if(op==="LOAD")value=ram[n]
  if(op==="STORE")ram[n]=value
  if(op==="ADD")value=(value+ram[n])%256
  if(op==="SUB")value=(value-ram[n]+256)%256
  if(op==="SET")value=n
  if(op==="JMP"||op==="JZ"&&value===0)pc=n
  steps.push({at,line,value,ram:ram.slice()})
  if(op==="HALT")return done("",true)
 }
 return done(steps.length===64?"Stopped at 64 steps. Check for a jump that repeats forever.":"")
}
export const fixtures=[[65,0,20,255],[66,12,3,9],[67,255,201,7],[70,0,0,9],[68,17,0,41],[69,0,255,1]]
const programs={
 49:(m,[a,,b])=>m.value===(a+b)%256,
 69:(m,[a,b])=>m.value===(a-b+256)%256,
 77:(m,x)=>m.value===x[3],
 78:(m,x)=>m.ram[3]===x[1],
 79:(m,x)=>m.ram[3]===(x[1]||x[2])
}
function checkProgram(p,code){
 for(const x of fixtures){
  const m=machine(code,x)
  if(m.error)return m.error
  if(p>=78&&x.slice(0,3).some((v,i)=>m.ram[i]!==v))return "Keep the letter, red and green bytes unchanged."
  if(!programs[p](m,x))return "Trace RAM ["+x.join(", ")+"]. "+(p>=78?"Blue ended at "+m.ram[3]:"The register ended at "+m.value)+". Check the address and operation."
 }
 return ""
}

export function visualCourse(ci,id,name,desc,project,chapters,codeCheck){
 const c={ci,id,name,desc,project,icon:"circuit-board",color:"#6ee7d3",visual:true,first:{title:chapters[0][0]},mainCount:chapters.length*10,coreCount:chapters.length*10}
 for(const key of ["units","lessons"])Object.defineProperty(c,key,{enumerable:true,configurable:true,get(){
  Object.defineProperty(c,"units",{enumerable:true,value:[]})
  Object.defineProperty(c,"lessons",{enumerable:true,value:[]})
  populate()
  return c[key]
 }})
 return c
 function populate(){
 for(const [j,[title,tool,summary,data]] of chapters.entries()){
  c.units.push({title,tool,summary})
  const lines=data.trim().split("\n")
  if(lines.length!==10)throw Error(title+" needs ten steps")
  for(const [k,line] of lines.entries()){
   const [title,sample,goal,raw,why,hint]=line.split("|")
   const p=c.lessons.length,key="visual_"+id+"_"+p,answer=raw.replaceAll("~","\n")
   const code=codeCheck(p,answer)
   const guide={title,idea:summary,sample,trace:sample}
   const evaluate=value=>{
    const text=value.trim()
    if(!text)return {ok:false,error:"Make a prediction or enter a program first."}
    if(code){
     const error=code.check(text)
     return {ok:!error,error}
    }
    const clean=text.replace(/−/g,"-").replace(/\s+/g," ")
    const exact=id==="cs0"&&[51,52,59,71].includes(p)||id==="localdev"&&[5,7,9,13,16,20,27,48].includes(p)||id==="langbuild"&&[2,4,8,9,25].includes(p)||id==="security"&&p===22
    const decimal=id==="cs0"&&p===26&&/^(?:0)?\.750*$/.test(clean)
    const ok=decimal||(exact?clean===answer:clean.toLowerCase()===answer.toLowerCase())
    return {ok,error:ok?"":"Try again. "+hint}
   }
   const task={hint,caption:title,topic:goal,answer,start:"",guide,why,evaluate,
    ...(code?{l:{lang:code.lang},spec:{visual:true}}:{lab:true,source:goal})}
   const model={mode:code?"Program":"Explore",lead:sample,example:sample,meaning:summary,tasks:[task]}
   c.lessons.push({key,title,p,j,k,kind:model.mode,group:c.units[j].title,skill:{goal},model})
  }
 }
 }
}
export const visualCourses=[
 visualCourse(110,"cs0","How Computers Work","No experience needed. Explore bits, colour, memory and programs in a tiny computer.","Decode a harbour signal",computing,p=>programs[p]&&{lang:"Byte machine",check:code=>checkProgram(p,code)}),
 visualCourse(111,"discrete","Logic & Math for Programmers","After your first Python or JavaScript conditions. Explore decisions, patterns, routes and recursion.","Trace a recursive sum",maths,logicChallenge),
 visualCourse(112,"webnet","How the Internet & Web Work","After basic HTML and programming. Follow a request from the browser to a ferry service.","Repair five network requests",webnet,webCheck),
 visualCourse(113,"security","Secure Coding Basics","After HTML, SQL and introductory programming. Protect bookings and review a release using fictional data.","Review a release",security,securityCheck),
 visualCourse(114,"localdev","From Browser to Local Projects","Practise paths, packages, debugging and pull requests without changing your computer.","Review a change",localdev,localCheck),
 visualCourse(115,"os","Operating Systems & Concurrency","After loops and functions. Run threads in different orders and protect shared data.","Repair a lost update",operating,osCheck),
 visualCourse(116,"langbuild","How Programming Languages Work","After functions and data structures. Explore the stages of a small interpreter and write programs for it.","Build a fare rule",language,languageCheck)
]
