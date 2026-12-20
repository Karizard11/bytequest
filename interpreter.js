import {panel} from "./lab-controls"

export function tokenize(source){
 if(source.length>500)throw Error("Keep the program within 500 characters.")
 const tokens=[]
 for(const m of source.matchAll(/[a-zA-Z][a-zA-Z0-9]*|\d+|[^\s]/g)){
  if(!/^[a-zA-Z0-9+*()>=]/.test(m[0]))throw Error("Scanner · unknown character at position "+m.index)
  tokens.push(m[0])
  if(tokens.length>100)throw Error("Use at most 100 tokens.")
 }
 return tokens
}
export function parse(tokens){
 let i=0
 const take=()=>tokens[i++]
 const expect=s=>{if(take()!==s)throw Error("Parser · expected "+s+" at token "+i)}
 function name(){
  const s=take()
  if(!s||! /^[A-Za-z]/.test(s)||["fn","let","in","if","then","else"].includes(s))
   throw Error("Parser · expected a name at token "+i)
  return s
 }
 function atom(){
  const t=tokens[i]
  if(t==="("){take();const n=expr();expect(")");return n}
  if(!t)throw Error("Parser · expected another value.")
  if(/^\d/.test(t))return Number(take())
  const id=name()
  if(tokens[i]!=="(")return id
  take();const arg=expr();expect(")")
  return ["call",id,arg]
 }
 function binary(rank){
  const ops=[">","+","*"]
  if(rank===ops.length)return atom()
  let value=binary(rank+1)
  while(tokens[i]===ops[rank])value=[take(),value,binary(rank+1)]
  return value
 }
 function expr(){
  const kind=tokens[i]
  if(kind==="if"){
   take();const c=expr();expect("then");const yes=expr();expect("else")
   return ["if",c,yes,expr()]
  }
  if(kind==="let"||kind==="fn"){
   take();const id=name()
   let arg
   if(kind==="fn"){expect("(");arg=name();expect(")")}
   expect("=");const body=expr();expect("in")
   return arg?["fn",id,arg,body,expr()]:["let",id,body,expr()]
  }
  return binary(0)
 }
 const root=expr()
 if(i!==tokens.length)throw Error("Parser · unexpected token "+tokens[i]+".")
 return root
}
export const printTree=t=>Array.isArray(t)?"("+t.map(printTree).join(" ")+")":String(t)
export function evaluate(root,x){
 const steps=[]
 let fuel=500
 function read(t,env){
  if(--fuel<0)throw Error("Stopped after 500 evaluation steps.")
  const result=visit(t,env)
  if(!Number.isSafeInteger(result))throw Error("Use small whole numbers.")
  steps.push(printTree(t)+" → "+result)
  return result
 }
 function visit(t,env){
  if(typeof t==="number")return t
  if(typeof t==="string"){
   if(typeof env.get(t)!=="number")throw Error("Evaluation · missing value for "+t)
   return env.get(t)
  }
  const [op,a,b,c,d]=t
  if(op==="if")return read(read(a,env)?b:c,env)
  if(op==="let")return read(c,new Map(env).set(a,read(b,env)))
  if(op==="fn")return read(d,new Map(env).set(a,{param:b,body:c,env}))
  if(op==="call"){
   const f=env.get(a)
   if(typeof f!=="object")throw Error("Evaluation · unknown function "+a)
   return read(f.body,new Map(f.env).set(f.param,read(b,env)))
  }
  const left=read(a,env),right=read(b,env)
  return op==="+"?left+right:op==="*"?left*right:Number(left>right)
 }
 return {value:read(root,new Map([["x",x]])),steps}
}
const targets={26:x=>x*3,27:x=>4*x+2,28:x=>(x+2)**2,34:x=>x>4?10:1,38:x=>x+3,39:x=>x*(x>3?2:3)}
export function languageCheck(p){
 if(!targets[p])return
 return {lang:"Mini",check(text){
  try{
   const root=parse(tokenize(text))
   if(p===28&&(root[0]!=="let"||root[1]!=="n"||printTree(root[3])!=="(* n n)"))return "Bind n and multiply that name by itself."
   if(p===34&&root[0]!=="if")return "Use an if expression."
   if(p>=38&&(root[0]!=="fn"||printTree(root[4])!=="(call "+root[1]+" x)"))return "Define a function and call it with x."
   if(p===39&&root[3][0]!=="if")return "Use an if expression inside your function."
   for(const x of [1,3,4,5,0,7,12]){
    const {value}=evaluate(root,x)
    if(value!==targets[p](x))return "With x = "+x+" your result is "+value+". Trace that input."
   }
   return ""
  }catch(e){return e.message}
 }}
}
export function interpreter(h,r){
 const writing=r.model.tasks[0].l
 panel(h,[...(writing?[]:[["src","Tiny program",["12 + 3","2 + 3 * 4","let a = x + 1 in a * a","fn inc(a) = a + 1 in inc(x)"][r.j]]]),["x","Input x",3]],({src,x,answer})=>{
  const lines=[]
  try{
   const tokens=tokenize(writing?answer:src)
   lines.push("Tokens   "+tokens.join(" "))
   const tree=parse(tokens)
   lines.push("Tree   "+printTree(tree))
   const result=evaluate(tree,x)
   lines.push("Evaluation",...result.steps.slice(0,25),"Result   "+result.value)
  }catch(e){lines.push(e.message)}
  return lines.join("\n")
 })
}
