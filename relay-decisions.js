import {rules,phpResults} from "./relay-rules"
import {portInput} from "./port-course"
import {phpInput} from "./port-php"
import {declarations,makeInput} from "./studio-dotnet"
import {runDotnet} from "./studio-csharp"
import {printLine,readPort} from "./port-runner"

const notes={
 studio31:"Each example starts with one trip in a fresh database. ",
 studio32:"GET /seats reports signed availability. POST /book returns 400 for nonpositive parties, 409 for excess demand or 201 for success. ",
 studio35:"Each example starts with a fresh store. count(session) counts tickets. ",
 studio38:"Portable C++ gate model. admit adds a positive party only when everyone fits. ",
 studio40:"book returns remaining seats and nil for counts from zero to the limit, otherwise zero and an error. Price multiplies count by rate. ",
 studio41:'free returns Ok(limit minus count) for zero through limit or Err("count"). read can also return Err("parse"). cost multiplies count by rate. '
}

// Read the actual native declarations for every case. Only the first example
// is visible before submission. No state is shared with the chapter project.
export function decisionTask(c,j,original){
 const row=rules[c.id]?.[j]
 if(!row)return null
 const [one,a,two,b,hint]=row
 const {spec,l}=original
 const labels=[one,two]
 const answer=[a,b].map(expr=>spec.phpProject?"echo ("+expr+"), PHP_EOL;":printLine(l.lang,expr)).join("\n")
 const cases=spec.dotnet?[5,2,3,4,0,6,1]:[1,4,0,3,2,5,6]
 const replay=cases.map(i=>{
  if(spec.phpProject){
   const [setup,fields]=phpInput(j,i)
   return [setup,phpResults[j](fields).join("\n")]
  }
  const [setup,fields]=spec.dotnet?makeInput(c.id,i):portInput(c.id,j,i)
  return [setup,spec.dotnet?runDotnet(answer,fields):readPort(answer,l.lang,fields),fields]
 })
 const next={...spec,replay,reportFields:undefined,decision:labels}
 if(spec.port)next.port={...spec.port,labels}
 const context=spec.phpProject?"PHP 8.3 · Omit the opening tag. End each echo with PHP_EOL.":
  spec.dotnet?"C# · Use Console.WriteLine and optional var locals. The browser supports the methods from this chapter.\n"+declarations[c.id]:
  (notes[c.id]||"")+original.guide.idea+
   "\nUse one statement per line, for example "+printLine(l.lang,Object.keys(replay[0][2])[0])+
   "\nRead at least one observation per line. Combine the following with integer arithmetic, comparisons and boolean operators.\n"+
   Object.keys(replay[0][2]).join("  ·  ")
 const topic=context+"\nPrint two results in order, one per line without labels. Your code runs on seven inputs.\n1. "+one+"\n2. "+two
 const why=hint+"\nFor the first input\n"+labels.map((label,i)=>label+" → "+replay[0][1].split("\n")[i]).join("\n")
 return {...original,caption:"Decision · "+original.caption,topic,answer,spec:next,hint,why}
}
