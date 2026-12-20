import {serverBanks} from "./studio-servers"
import {modelBanks} from "./studio-models"
import {modelExample} from "./series-export"
import {aiBanks} from "./series-ai"
import {dataBanks} from "./series-data"
import {appBanks} from "./series-apps"
import {functionFor} from "./series-unit"
import outputs from "./series-traces.json"
import {codeTask} from "./ai-code"
import {experiment} from "./ai-labs"
import {pythonLiteral} from "./python-values"
import {predict} from "./workshop-common"

export const pythonBanks={...aiBanks,...dataBanks,...appBanks,...serverBanks,...modelBanks}
const stages=[[0],[1],[2],[0,1],[3],[0,2],[1,3],[2,3],[0,1,2],[0,1,2,3],[1,2,3]]
const probe=[[1,0],[0,1],[1,2],[2,1],[0,2],[3,0],[2,2],[0,0],[3,1]]
const short=x=>String(x).trim().replace(/[.]$/,"")

// Ask for a scalar, a count or a specific array element. Avoid making
// learners transcribe a large nested object or guess float formatting.
function reported(value){
 let operation="result"
 if(Array.isArray(value)){
  if(value.length&&["string","number","boolean"].includes(typeof value[0])&&String(value[0]).length<=40){
   operation="result[0]"
   value=value[0]
  }else{
   operation="len(result)"
   value=value.length
  }
 }else if(value&&typeof value==="object"){
  operation="len(result)"
  value=Object.keys(value).length
 }
 if(typeof value==="string"&&(!value.trim()||value.length>40||value.trim()!==value)){
  operation="len("+operation+")"
  value=Array.from(value).length
 }
 return {operation,value}
}
const display=x=>typeof x==="string"?x:typeof x==="number"&&!Number.isInteger(x)?String(Number(x.toFixed(6))):pythonLiteral(x)
// Explain the reporting step before the prediction, including the two
// different meanings of len when the output is a collection or a string.
function reportRule(operation,raw){
 switch(operation){
  case "result[0]":return "Read result[0] from the first position. For [8, 3] that gives 8, because Python starts at zero."
  case "len(result[0])":return 'First take the first string, then count its characters. For ["Bay", "Pier"], len(result[0]) gives 3.'
  case "len(result)":return Array.isArray(raw)?"len(result) counts outer items. A list containing two pairs has length 2.":
   typeof raw==="string"?'len(result) counts characters, including spaces. "A B" has length 3.':
   "len(result) counts dictionary keys. Two keys pointing to the same value still count as two."
  case "sum(result)":return "In a sum, True contributes one and False contributes zero. For [True, False, True], sum(result) is 2."
  default:return "Report the value stored in result, exactly as the function returns it."
 }
}
function prediction(guide,source,raw,measure){
 const {value,operation}=measure||reported(raw)
 const rule=reportRule(operation,raw)
 guide.trace+=" "+rule
 const approximate=typeof value==="number"&&!Number.isInteger(value)
 const question=source+"\nReport "+operation+"."+(typeof value==="string"?" Enter text without quotes.":typeof value==="boolean"?" Use True or False.":value===null?" Use Python spelling for a missing result.":approximate?" Within 0.001 is fine.":"")
 const t=predict(guide,[question,display(value),"This input returns "+pythonLiteral(raw)+". "+rule])
 t.reportOperation=operation
 const exact=t.evaluate
 t.customHint="Trace only the example input. "+(operation==="len(result)"?"Count the outer items, dictionary keys or characters, depending on the type.":operation==="result[0]"?"Read the first entry of the returned list.":"Write one value.")
 t.evaluate=s=>{
  const v=s.trim()
  const ok=typeof value==="number"&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(v)&&Math.abs(Number(v)-value)<=(approximate?.001:0)
  return exact(ok?t.answer:v)
 }
 return t
}
export function pythonRecall(c,j,guide){
 const u=pythonBanks[c.id][j]
 const task=trace(c,j,9,u,guide)
 task.why=u.idea
 return task
}
function inputDescription(u,n){
 return u.kind==="data"?"Contents of the CSV at x\n"+u.cases[n]:u.kind==="folder"?"Files in folder x\n"+JSON.stringify(u.cases[n]):"x = "+pythonLiteral(u.cases[n])
}
// A project has a fourth input reserved for assessment. Teach on a
// different practice input, preferring one that changes the observed value.
function demonstrate(c,j,k,u,guide,part,input,raw){
 const rows=outputs[c.id][j]
 const available=[0,1,2].filter(n=>n!==input)
 const example=available.find(n=>JSON.stringify(rows[n][part])!==JSON.stringify(raw))??available[0]
 const sample=functionFor(u,[part])
 const worked=inputDescription(u,example).trimEnd()+"\nFor this input, solve returns "+pythonLiteral(rows[example][part])+"."
 if(guide.sample===modelExample){
  // The Django model is the chapter's first example. Link the validation
  // function to that model before tracing what the form supplies.
  guide.sample+="\n\n# Validate form values before saving\n"+sample
  guide.trace+="\n"+worked
 }else{
  if(k!==9&&guide.sample!==sample)guide.changes=[["Related example",guide.sample,guide.trace]]
  guide.sample=sample
  guide.trace=worked
 }
 return example
}
function trace(c,j,k,u,guide){
 const ranking=c.id==="ragai"&&j===5
 const [i,n]=k===9?[3,3]:ranking&&k===2?[1,1]:ranking&&k===4?[0,0]:c.id==="studio5"&&j===8&&k===8?[1,1]:probe[k]
 const raw=outputs[c.id][j][n][i]
 const fixture=inputDescription(u,n)
 const debugging=c.id==="studio1"&&j===8
 // Compare the whole collection with an individual observation. Python
 // counts True as one when summing a list of Boolean decisions.
 const measure=debugging&&[1,2,7].includes(k)?{operation:"sum(result)",value:raw.filter(Boolean).length}:
  ranking&&k===4?{operation:"len(result)",value:raw.length}:null
 const example=demonstrate(c,j,k,u,guide,i,n,raw)
 const task=prediction(guide,fixture+"\nReport the following measurement — "+u.parts[i][0]+".\n"+functionFor(u,[i])+"\nresult = solve(x)",raw,measure)
 task.exampleInput=example
 task.predictionInput=n
 if(measure){
  task.why=debugging?"Each True contributes one to sum. Compare both rules on the zero-size requests.":"Count every ranked ID. Selecting only the first ID would report a position instead of the number of matches."
  task.hint=debugging?"Count the True entries after applying the displayed rule to each pair.":"Look at how many IDs survive the score filter."
 }
 return task
}
function edge(c,j,u){
 // Select a scalar that varies across inputs. A fresh fourth fixture
 // exercises the same concept when the learner submits the project.
 const rows=outputs[c.id][j]
 const candidates=u.parts.map((part,i)=>{
  const samples=rows.map(row=>reported(row[i]))
  const last=samples[3]
  const values=[...new Set([last,...samples].filter(x=>x.operation===last.operation).map(x=>display(x.value)))]
  return {part,last,values}
 })
 const {part,last,values}=candidates.sort((a,b)=>b.values.length-a.values.length)[0]
 for(const v of ["None","0","1","Empty list"])if(!values.includes(v)&&values.length<3)values.push(v)
 return [c.units[j].title+" · "+u.idea+"\nFor "+JSON.stringify(u.cases[3])+", result is the "+part[0]+". What is "+last.operation+"?",...values.slice(0,3),u.idea]
}
export function pythonSeries(c,j,k){
 const id=c.id,u=pythonBanks[id][j],chapter=c.units[j].title
 const ids=stages[k],blind=k>=9
 const caption=blind?(k===9?chapter:"Delivery check · "+chapter):chapter+" · "+short(u.parts[ids.at(-1)][0])
 const previous=k?stages[k-1]:[1]
 const sample=blind?"# First fixture · "+u.parts[0][0]+"\n# Example value: "+pythonLiteral(outputs[id][j][0][0])+"\n# Combine the independently computed values in order.":functionFor(u,previous)
 const intro=u.intro||"x contains the sample data shown in the lab."
 const idea=intro+" "+u.idea
 const traceText=blind?"Start from the input format. Check each component on the first fixture, then return the requested list in order.": "The example computes "+previous.map(i=>u.parts[i][0]).join(" and ")+". "+u.idea
 const guide={title:caption,idea,sample,trace:traceText}
 if(id==="studio15"&&j===6){
  guide.sample=modelExample
  guide.trace="Django maps name and party to database columns. Create and apply a migration in a real app before using Trip.objects.create(name='Jo', party=3). The export checks the model against temporary SQLite. Here, validate the form values first."
 }
 const answer=functionFor(u,ids)
 const debug=k===2||k===5||k===7
 const start=k===0||k===1?answer.slice(0,answer.lastIndexOf("\n    return "))+"\n    return None":
  debug?functionFor(u,k===2?[0]:[...ids].reverse()):k===3?functionFor(u,[0]):""
 const request=ids.map((id,i)=>(ids.length===1?"":(i+1)+". ")+u.parts[id][0]).join("\n")
 const stem=debug?"The draft reports the wrong "+(k===2?"measurement.":"order.")+" ":""
 const topic=stem+idea+"\nWrite Python solve(x). Return "+(ids.length===1?"this value":"a list in the following order")+".\n"+request
 const fixtureIds=blind?[0,2,3]:[0,1,2]
 const expected=fixtureIds.map(n=>{
  const row=outputs[id][j][n]
  return ids.length===1?row[ids[0]]:ids.map(i=>row[i])
 })
 const fieldLab={kind:u.kind||"studio",cases:fixtureIds.map(n=>u.cases[n]),expected,answer,blind,instructions:topic,chart:u.chart,labels:ids.map(i=>u.parts[i][0]),series:id,chapter:j}
 const l={lang:"Python",science:u.runtime||"core"}
 const task={caption,topic,guide,l,spec:{fieldLab,ext:"py"},answer,start,application:true,why:u.idea,hint:traceText}
 const work={task,guide,mode:k===9?"Mini-project":debug?"Debug":start?"Adapt the example":"Practice",
  forecast:blind?null:trace(c,j,k,u,guide),edge:k===9?edge(c,j,u):null}
 if(!c.ai||blind)return work
 const chapterData=c.units[j]
 if(k===3){
  const alternative={trainai:"Choose a model by its training score alone",llmai:"Copy the longest sequence in the corpus",ragai:"Return the longest available document",agentai:"Repeat the last tool call without checking its result",evalai:"Report only the fastest trial"}
  work.decision=[chapterData.prompt,chapterData.good,chapterData.bad,alternative[id],chapterData.why]
 }
 if(k===4){
  const lab=experiment(c.ci-100,j)
  work.task={...lab,guide,topic:lab.caption,hint:lab.why,spec:{workshopId:id,ext:"txt"}}
  work.mode="Live experiment"
 }
 if(k===7||k===8){
  const small=codeTask(c.ci-100,j,k===7)
  const row=small.spec.rows[k===7?0:1]
  const args=row[0].map(pythonLiteral).join(", ")
  const [term,meaning,snippet]=chapterData.facts[k===7?1:2]
  const focus={title:term,idea:meaning+" "+chapterData.why,sample:snippet,trace:meaning+" "+small.caption}
  work.guide=focus
  work.forecast=prediction(focus,small.caption+"\nresult = "+small.spec.expr+"("+args+")",row[1])
  work.task={...small,topic:small.topic+"\n"+small.caption,guide:focus,start:k===7?small.start:"",hint:focus.idea,
   spec:{...small.spec,workshopId:id,ext:"py"},application:true}
 }
 return work
}
