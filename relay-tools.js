import {operationRevision} from "./relay-operations"
import {terminalRevision} from "./relay-terminal"
import {deviceRevision} from "./relay-devices"
import {pomLab} from "./port-maven"
import {junitLab} from "./port-junit"
import {ownerLab} from "./port-owners"

function portable(c,j){
 if(c.id==="studio33"){
  const task=pomLab(c,j,9,true).task
  const [key,base,override]=task.reviewProperty
  const hint="A profile has an id and a nested properties element. The project also needs a default value outside all profiles."
  const use=j%2===0
  const edge=["Which value does "+key+" have "+(use?"with only the review profile active":"without any active profiles")+"?",use?override:base,use?base:override,"unset",hint]
  return {...task,topic:task.topic+"\nThe review profile must override "+key+" inside its own properties element. Keep the default outside the profile.",edge,hint}
 }
 if(c.id==="studio34"){
  const task=junitLab(c,j,9,true).task
  const [call,n]=task.reviewCase
  const hint="Exercise the additional input on a fresh fixture. Keep the other four checks so the earlier regressions still fail."
  return {...task,hint,edge:["On a fresh Gate, which value must an assertion for "+call+" expect?",String(n),String(n+1),String(n>0?n-1:2),task.why]}
 }
 if(c.id==="studio36"){
  const {task}=ownerLab(c,j,9,true)
  const index=[2,3,3,0,3,0,3,2,6,3][j]
  const key=["a","b","c","observed","shared","held","watch.expired()"][index]
  const sample=[0,1,2,1,0,2,1,2,0,0][j]
  const [setup,output]=task.spec.replay[sample]
  const n=output.split("\n").at(-1).split(" ")[index]
  const hint="Draw one row per operation. Moving empties the source. A value already read into observed survives a later release."
  const other=[...new Set(["0",...setup.split("\n")[0].match(/\d+/g),"1","2"])].filter(x=>x!==n)
  return {...task,hint,edge:["What is "+key+" after all six operations? Use 0 for empty and 1 for expired.\n"+setup.trim()+"\n"+task.answer,n,...other.slice(0,2),j===8?"The observer expires when both shared owners have released their allocations.":hint]}
 }
}

export function toolsRevision(c,j,t){
 const changes=portable(c,j)||deviceRevision(c.id,j,t)||terminalRevision(c.id,j,t)||operationRevision(c.id,j,t)
 if(!changes)return null
 const {topic,answer,hint,edge}=changes
 const spec={...t.spec,...changes.spec,toolsRevision:true}
 return {task:{...t,caption:"New request · "+c.units[j].title,topic,answer,hint,why:edge[4],spec},edge}
}
