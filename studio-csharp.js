import {reportProgram} from "./report-fields"
import {decisionError} from "./scenario-runner"
// Interpreter for the printed C# expressions used by the three Studio tracks.
// Parse only the small teaching grammar. No source is evaluated as JavaScript.
const priority={"??":1,"||":2,"&&":3,"==":4,"!=":4,"<":5,">":5,"<=":5,">=":5,"+":6,"-":6,"*":7,"/":7,"%":7}
const comparison=(a,b)=>a===b?0:a<b?-1:1
function operation(op,x,y){
 switch(op){
 case "==":return x===y
 case "!=":return x!==y
 case ">":return x>y
 case ">=":return x>=y
 case "<":return x<y
 case "<=":return x<=y
 case "+":return x+y
 case "-":return x-y
 case "*":return x*y
 case "/":if(!y)throw Error("Cannot divide by zero.");return Math.trunc(x/y)
 case "%":if(!y)throw Error("Cannot divide by zero.");return x%y
 }
 throw Error("Unsupported operator "+op)
}
function member(value,name,args){
 if(value==null)throw Error("Check for a missing value before reading "+name+".")
 if(!args){
  if(["Length","Count"].includes(name)&&(Array.isArray(value)||typeof value==="string"))return value.length
  if(Object.hasOwn(value,name)&&/^[A-Z]/.test(name))return value[name]
 }else{
  const [fn,other,third]=args
  if(value==="@json"&&name==="Deserialize")return JSON.parse(fn)
  if(value==="@json"&&name==="Serialize")return JSON.stringify(fn)
  if(value==="@date"&&name==="Parse"){
   const [Year,Month,Day]=fn.split("-").map(Number)
   return {Year,Month,Day,DayNumber:Math.floor(Date.UTC(Year,Month-1,Day)/86400000)+719162}
  }
  if(value==="@string"&&name==="IsNullOrWhiteSpace")return !fn?.trim()
  if(value==="@string"&&name==="Join")return other.join(fn)
  if(value==="@math"&&["Min","Max","Abs","Clamp"].includes(name))
   return name==="Clamp"?Math.min(third,Math.max(other,fn)):Math[name.toLowerCase()](...args)
  if(value==="@http"&&["Ok","BadRequest","NotFound","Conflict","NoContent"].includes(name))
   return {StatusCode:{Ok:200,BadRequest:400,NotFound:404,Conflict:409,NoContent:204}[name],Value:fn}
  if(typeof value==="string"){
   if(name==="Trim")return value.trim()
   if(name==="ToUpperInvariant")return value.toUpperCase()
   if(name==="StartsWith")return value.startsWith(fn)
   if(name==="Contains")return value.includes(fn)
  }
  if(Array.isArray(value)){
   switch(name){
   case "Count":return fn?value.filter(fn).length:value.length
   case "Any":return fn?value.some(fn):value.length>0
   case "All":return value.every(fn)
   case "Where":return value.filter(fn)
   case "Select":return value.map(fn)
   case "Sum":return (fn?value.map(fn):value).reduce((a,b)=>a+b,0)
   case "Min":case "Max":if(!value.length)throw Error("No elements to aggregate.");return Math[name.toLowerCase()](...(fn?value.map(fn):value))
   case "First":case "Last":{
    const rows=fn?value.filter(fn):value
    if(!rows.length)throw Error("No matching row.")
    return name==="First"?rows[0]:rows.at(-1)
   }
   case "Distinct":return [...new Set(value)]
   case "ToArray":case "ToList":return [...value]
   case "Take":return value.slice(0,Math.max(0,fn))
   case "Skip":return value.slice(Math.max(0,fn))
   case "Contains":return value.includes(fn)
   case "OrderBy":case "OrderByDescending":return [...value].sort((a,b)=>comparison(fn(a),fn(b))*(name==="OrderBy"?1:-1))
   case "GroupBy":{
    const groups=new Map()
    for(const row of value){
     const key=fn(row)
     if(!groups.has(key))groups.set(key,Object.assign([],{Key:key}))
     groups.get(key).push(row)
    }
    return [...groups.values()]
   }
   case "Join":return value.flatMap(left=>fn.filter(right=>other(left)===third(right)).map(right=>args[3](left,right)))
   }
  }
 }
 throw Error("Check "+name+". Use the methods shown in this chapter.")
}
function parse(text){
 const tokens=(text.match(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|\w+|=>|\?\?|\?\.|!=|==|<=|>=|&&|\|\||\S/g)||[]).filter(t=>!t.startsWith("//")&&!t.startsWith("/*"))
 let i=0
 const peek=(n=0)=>tokens[i+n],take=()=>tokens[i++]
 function eat(t){if(peek()===t){i++;return true}return false}
 function need(t){if(!eat(t))throw Error("Expected "+t+" before "+(peek()??"the end")+".")}
 function atom(){
  let get
  if(eat("(")){
   get=expression()
   need(")")
  }else if(eat("!")){const e=atom();return env=>!e(env)}
  else if(eat("-")){const e=atom();return env=>-e(env)}
  else{
   const word=take()
   if(!word)throw Error("Complete the expression.")
   if(word[0]==='"'||/^(?:\d+|null|true|false)$/.test(word)){
    const constant=JSON.parse(word)
    get=()=>constant
   }else get=env=>{
    if(!Object.hasOwn(env,word))throw Error("Unknown name "+word+". Check the supplied declarations.")
    return env[word]
   }
  }
  for(;;){
   const prev=get
   if(eat("!"))continue
   if(eat("[")){const idx=expression();need("]");get=env=>{
    const v=prev(env),k=idx(env)
    if(!Number.isInteger(k)||k<0||k>=v.length)throw Error("Index outside the collection.")
    return v[k]
   };continue}
   const optional=eat("?.")
   if(!optional&&!eat("."))break
   const name=take()
   if(name==="Deserialize"){need("<");need("Trip");need(">")}
   let args=null
   if(eat("(")){
    args=[]
    if(!eat(")")){
     do{
      if(peek(1)==="=>"){
       const variable=take();need("=>");const f=expression()
       args.push(env=>row=>f({...env,[variable]:row}))
      }else if(peek()==="("&&peek(2)===","&&peek(4)===")"&&peek(5)==="=>"){
       take();const left=take();need(",");const right=take();need(")");need("=>");const f=expression()
       args.push(env=>(a,b)=>f({...env,[left]:a,[right]:b}))
      }else args.push(expression())
     }while(eat(","))
     need(")")
    }
   }
   get=env=>{
    const v=prev(env)
    if(optional&&v==null)return null
    return member(v,name,args?.map(f=>f(env)))
   }
  }
  return get
 }
 function expression(min=0){
  let get=atom()
  while(Object.hasOwn(priority,peek())&&priority[peek()]>=min){
   const op=take(),left=get,right=expression(priority[op]+1)
   get=env=>{
    const v=left(env)
    if(op==="??")return v??right(env)
    if(op==="&&")return v&&right(env)
    if(op==="||")return v||right(env)
    return operation(op,v,right(env))
   }
  }
  if(!min&&eat("?")){
   const check=get,yes=expression();need(":");const no=expression()
   get=env=>check(env)?yes(env):no(env)
  }
  return get
 }
 const statements=[]
 while(peek()){
  if(eat("var")){
   const name=take();need("=");const f=expression()
   statements.push((env,lines)=>{if(Object.hasOwn(env,name))throw Error("Duplicate variable "+name);env[name]=f(env)})
  }else{
   need("Console");need(".");need("WriteLine");need("(");const f=expression();need(")")
   statements.push((env,lines)=>{
    const v=f(env)
    if(v!=null&&!["string","number","boolean"].includes(typeof v))throw Error("Print a scalar or use string.Join.")
    lines.push(v===true?"True":v===false?"False":String(v??""))
   })
  }
  need(";")
 }
 return statements
}
export function runDotnet(code,fixture){
 const env={Math:"@math",JsonSerializer:"@json",string:"@string",DateOnly:"@date",TypedResults:"@http",...fixture}
 const lines=[]
 for(const statement of parse(code))statement(env,lines)
 return lines.join("\n")
}
export function checkDotnet(code,spec){
 let output=""
 try{
  code=reportProgram(code,"C#",spec.reportFields,expr=>"Console.WriteLine("+expr+");")
  for(const [i,[setup,expected,fixture]] of spec.replay.entries()){
   const actual=runDotnet(code,fixture)
   if(!i)output=actual
   if(!spec.practice&&actual!==expected&&spec.reportFields){
    const got=actual.split("\n"),want=expected.split("\n")
    const index=want.findIndex((value,i)=>value!==got[i])
    const issue=index<0?"Remove the extra output.":spec.reportFields[index]+" should be "+want[index]+". Received "+(got[index]??"no value")+"."
    return {output:actual,error:"Input "+(i+1)+" · "+issue+"\n"+setup}
   }
   if(!spec.practice&&actual!==expected&&spec.decision)return {output:actual,error:"Input "+(i+1)+" · "+decisionError(spec.decision,expected,actual)+"\n"+setup}
   if(!spec.practice&&actual!==expected)return {output:actual,error:"Input "+(i+1)+" · "+setup+"\nExpected\n"+expected+"\nReceived\n"+actual}
  }
  return {output,error:""}
 }catch(e){return {output,error:e.message}}
}
