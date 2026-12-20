import {reportExercise} from "./report-fields"
import {predict} from "./workshop-common"
import {lab,groups,instructions} from "./series-lab"
import {printLine,readPort} from "./port-runner"
import {mobile} from "./port-mobile"
import {systems} from "./port-systems"
import {services} from "./port-services"
import {phpLab} from "./port-php"
import {pomLab,modelRecall} from "./port-maven"
import {junitLab,assertionRecall} from "./port-junit"
import {ownerLab} from "./port-owners"

// Each fixture supplies real source declarations, observed fields and a small
// API. The native suite executes those declarations with the same submissions.
const families={...mobile,...systems,...services}
export function portInput(id,j,i){
 const {setup,values}=families[id].build(j,i)
 return [setup,values]
}
const special={studio33:pomLab,studio34:junitLab,studio36:ownerLab,studio45:phpLab}
export const portBuilders={...Object.fromEntries(Object.keys(families).map(id=>[id,project])),...special}
function project(c,j,k){
 const {lang,ext,build,heading,imports}=families[c.id]
 const cases=[0,1,2,3,4].map(i=>build(j,i))
 const {idea,parts}=cases[0],ids=groups[k]
 const make=list=>list.map(i=>printLine(lang,parts[i][1])).join("\n")
 const answer=make(ids),sample=make([(ids.at(-1)+1)%4])
 const run=(source,index)=>readPort(source,lang,cases[index].values)
 const replay=(k>=9?[0,2,3,4]:[0,1,2]).map(i=>[cases[i].setup,run(answer,i),cases[i].values])
 const labels=ids.map(i=>parts[i][0])
 const atoms=Object.keys(cases[0].values).join("  ·  ")
 const report=ids.length>1&&k<10?reportExercise(c,j,ids,lang,parts,make):null
 const draft=report?.program||make
 const tip=report?report.tip+" Use at least one listed observation per calculation. Combine observations with integer arithmetic, comparisons or parentheses.":"Use one output statement per line. Each line must read at least one observation. Combine the listed observations with integer arithmetic, comparisons or parentheses. No imports or main function."
 const goal=heading+"\n"+idea+"\n"+tip+"\nAvailable observations\n"+atoms+"\n"+(report?.instructions||instructions(parts,ids))
 const debug=k===2||k===3||k===7
 let initial=debug?(ids.length>1?[...ids].reverse():[0]):ids.slice(0,-1)
 // A swap can be unobservable (e.g. two database counts both equal 1).
 // In that case choose a different observed field that actually fails.
 if(debug&&[0,1,2].every(i=>run(make(initial),i)===run(answer,i))){
  for(const other of [0,1,2,3]){
   const alternative=[other,...ids.slice(1)]
   if([0,1,2].some(i=>run(make(alternative),i)!==run(answer,i))){initial=alternative;break}
  }
 }
 // Read individual observations first, then compare two related values
 // on the same fixture. Do not show the exact code for the pending task.
 const probes=[[2],[0],[1],[0,2],[1,2],[1,3],[0,3],[0,1],[2,3]]
 const ix=k%3,fields=c.id==='studio40'&&j===4&&k===0?[3]:probes[k]||[0],probe=make(fields)
 const prediction=k<9?{setup:cases[ix].setup,code:probe,output:run(probe,ix)}:null
 const forecast=prediction?[(fields.length===1?"Trace one result. Type the line printed by this program.":"Trace two results on the same input. Type one result per line in print order.")+"\n"+prediction.setup+"\n"+probe,prediction.output,
  "Read "+fields.map(i=>parts[i][0]).join(", then ")+". "+idea]:null
 const edgeProbe=make([3]),edgeResult=run(edgeProbe,4)
 const edge=["Input changes. What does this print?\n"+cases[4].setup+"\n"+edgeProbe,edgeResult,...(Number.isFinite(Number(edgeResult))?[String(Number(edgeResult)+1),String(Number(edgeResult)-1)]:[edgeResult.toLowerCase()==="true"?(lang==="C#"?"False":"false"):(lang==="C#"?"True":"true"),"An exception"])]
 // Include the input declarations. Demonstrate the same observation on
 // another practice fixture and reserve the held-out cases for assessment.
 const example=prediction?(ix+1)%3:0
 const expression=prediction?probe:sample
 const observations=prediction?fields:[(ids.at(-1)+1)%4]
 const output=run(expression,example).split("\n").join(" followed by ")
 const trace="Read "+observations.map(i=>parts[i][0]).join(", then ")+". With these starting values the output is "+output+"."
 const start=k>=8?"":initial.length?draft(initial):printLine(lang,"999")
 const result=lab(c,j,k,{lang,ext,idea,title:labels.at(-1),sample:cases[example].setup+"\n"+expression,trace,goal:(debug?"Repair the calculation assigned to each incorrect result.\n":"")+goal,answer:draft(ids),start,forecast,edge,
  spec:{reportFields:report?.fields,port:{lang,labels,prediction,imports:imports||""},workshopId:c.id,replay,blind:k>=9}})
 if(report)result.guide.changes=[["Named values",report.example,"Read the right side first. The sum is 5. The name on the left lets the checker find that value."]]
 if(debug)result.mode="Debug"
 return result
}

// Bring back an earlier skill before the new exercise. Use a held-out input
// from that chapter and ask for a calculation, never the previous answer key.
export function interleave(c,j,k,lesson){
 if(!portBuilders[c.id])return
 if(k===4||k===5){
  lesson.task.start=""
  lesson.mode="Practice"
 }
 if(k!==6||j===0)return
 const earlier=j-1
 const past=portBuilders[c.id](c,earlier,9)
 const {task}=past,s=task.spec
 let question,answer
 if(s.pom){
  ;[question,answer]=modelRecall(earlier)
 }else if(s.junit){
  ;[question,answer]=assertionRecall(earlier)
 }else if(s.owner){
  const [setup,results]=s.replay.at(-1)
  const step=2+(earlier%2)
  const state=results.split("\n")[step-1].split(" ").slice(0,3)
  question="After step "+step+", how many of a, b and c own an integer?\n"+setup+"\n"+task.answer.split("\n").slice(0,step).join("\n")
  answer=state.filter(v=>v!=="0").length
 }else{
  const [setup,expected]=s.replay.at(-1)
  question="Trace the output. Give just the first line, keeping any JSON quotes.\n"+setup+"\n"+task.answer.split("\n")[0]
  answer=expected.split("\n")[0]
 }
 const topic=c.units[earlier].title
 lesson.recall=predict(past.guide,["Recall · Chapter "+(earlier+1)+"\n"+question,answer,past.guide.idea])
 lesson.recall.prerequisiteLessons=[(earlier+1)*10]
 lesson.recall.caption="Recall · "+topic
 lesson.mode="Mixed practice"
}
