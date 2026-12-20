// A read-only expression lab. Tokens name values in the supplied native
// fixture. Only the arithmetic grammar is evaluated, never arbitrary JS.
import {reportProgram} from "./report-fields"
import {runDotnet} from "./studio-csharp"
const formats={
 "C++":["std::cout << (",") << std::endl;"],
 Java:["System.out.println(",");"],"C#":["Console.WriteLine(",");"],
 Go:["fmt.Println(",")"], Rust:['println!("{}", ',");"],
 Swift:["print(",")"], Kotlin:["println(",")"], Dart:["print(",");"]
}
export function printLine(lang,expression){
 const [start,end]=formats[lang]
 return start+expression+end
}
const tokens=s=>s.match(/"(?:[^"\\]|\\.)*"|[A-Za-z_]\w*|\d+|!=|==|<=|>=|&&|\|\||\?\?|\S/g)||[]
function expression(text,values){
 const symbols=Object.keys(values).map((name,i)=>[tokens(name),"v"+i,values[name]]).sort((a,b)=>b[0].length-a[0].length)
 const words=tokens(text),env={},parts=[]
 for(let i=0;i<words.length;){
  const found=symbols.find(([name])=>name.every((part,k)=>words[i+k]===part))
  if(found){
   const [name,key,value]=found
   env[key]=value
   parts.push(key)
   i+=name.length
  }else{
   const t=words[i++]
   if(!/^(?:\d+|true|false|null|[()+\-*%/<>!?:]|==|!=|<=|>=|&&|\|\||\?\?)$/.test(t))
    throw Error("Unknown observation near "+t+". Check the names, calls and spelling in the brief.")
   parts.push(t)
  }
 }
 if(!Object.keys(env).length)throw Error("Read at least one supplied observation in each output. A fixed answer cannot show what changes.")
 return runDotnet("Console.WriteLine("+parts.join(" ")+");",env).replace(/^(True|False)$/,s=>s.toLowerCase())
}
export function readPort(code,lang,values){
 const [start,end]=formats[lang]
 const lines=code.split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith("//"))
 if(!lines.length)throw Error("Print at least one result.")
 return lines.map((line,i)=>{
  const input=tokens(line),prefix=tokens(start),suffix=tokens(end)
  if(prefix.some((v,n)=>input[n]!==v)||suffix.some((v,n)=>input[input.length-suffix.length+n]!==v))
   throw Error("Line "+(i+1)+" · use one output per line, for example "+printLine(lang,Object.keys(values)[0]))
  const text=input.slice(prefix.length,-suffix.length).join(" ")
  const result=expression(lang==="Dart"?text.replace(/~\s*\//g,"/"):text,values)
  return lang==="C#"?result.replace(/^(true|false)$/,s=>s[0].toUpperCase()+s.slice(1)):result
 }).join("\n")
}
export function checkPort(code,spec){
 let output=""
 try{
  code=reportProgram(code,spec.port.lang,spec.reportFields,expr=>printLine(spec.port.lang,expr))
  for(const [i,[setup,expected,values]] of spec.replay.entries()){
   const actual=readPort(code,spec.port.lang,values)
   if(i===0)output=actual
   if(!spec.practice&&actual!==expected){
    const want=expected.split("\n"),got=actual.split("\n")
    const at=want.findIndex((value,n)=>got[n]!==value)
    const issue=at<0?"Remove extra output.":(spec.reportFields?.[at]||"Line "+(at+1))+" · "+spec.port.labels[at]+". Expected "+want[at]+", received "+(got[at]??"no line")+"."
    return {output:actual,error:"Input "+(i+1)+" · "+issue+"\n"+setup}
   }
  }
  return {output}
 }catch(e){return {output,error:e.message}}
}
