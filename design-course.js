import {installReviews} from "./workshop-review"
import {objectExercise,objectTracks} from "./design-objects"
import {changeExercise} from "./design-changes"
import {capacityExercise} from "./design-systems"
import {gameExercise} from "./design-game"
import {modelExercise} from "./design-models"
import {recordReview,workflowExercise,workflowCheck,workflows} from "./design-workflows"
import {predict} from "./workshop-common"
import {workshopFiles} from "./workshop-batch"

export const designIds=[...Object.keys(objectTracks),"arch","solid","patterns","systems","three","blender","game",...workflows]
export const designEdges=Object.fromEntries(designIds.map(id=>[id,[]]))
export function designExercise(id,j,k){
 if(Object.hasOwn(objectTracks,id))return objectExercise(id,j,k)
 if(id==="systems")return capacityExercise(j,k)
 if(id==="game")return gameExercise(j,k)
 if(id==="three"||id==="blender")return modelExercise(id,j,k)
 if(workflows.includes(id))return workflowCheck(id,j)
 return changeExercise(id,j,k)
}
const extensions={JavaScript:"js",Python:"py","C++":"cpp","C#":"cs",Java:"java"}
function prepare(c,j,k){
 const draft=designExercise(c.id,j,k)
 const {title,answer,start,idea,topic,sample,trace,debug,l,prediction,edge}=draft
 const guide={title,idea,sample,trace,warmup:draft.warmup}
 const spec={...draft.spec,workshopId:c.id,ext:extensions[l.lang],blind:k>=6}
 const task={answer,start,topic,caption:title,guide,spec,l,why:idea,hint:trace,application:true}
 return {guide,task,edge,decision:draft.decision,mode:k===6?"Mini-project":debug?"Debug":start?"Adapt the example":"Practice",forecast:prediction?predict(guide,prediction):null}
}
export function installDesign(c){
 if(!designIds.includes(c.id))return
 installReviews(c)
 if(c.ai)c.prior+=" The automated acceptance checks use JavaScript functions and objects. Practise JavaScript lesson 33 first."
 const edges=designEdges[c.id]
 edges.length=0
 for(let j=0;j<10;j++){
  const rows=c.lessons.slice(j*10,j*10+10).filter(r=>r.kind!=="Existing")
  rows.forEach((r,k)=>{
   const work=c.ai?workflowExercise(c,j,k):prepare(c,j,k)
   if(j>0&&r.p%10===6){
    const prior=c.ai?recordReview(c.id,j-1):prepare(c,j-1,8).task
    const caption="Revisit chapter "+j+" · "+c.units[j-1].title
    work.recall={...prior,caption,priorChapter:j,guide:{...prior.guide,title:caption}}
   }
   if(!c.ai)r.title=c.units[j].title+" · "+work.guide.title
   r.info=[work.guide.sample,work.guide.trace]
   r.foundation={...work,requires:r.p?[r.p]:[]}
   if(work.mode==="Mini-project")edges.push(work.edge)
   if(Object.hasOwn(objectTracks,c.id))r.objectStep=k
  })
 }
}
export function designCapstone(c,j){
 if(!designIds.includes(c.id))return []
 const {task}=prepare(c,j,7)
 return [{...task,type:"code",title:task.caption,caption:task.topic,file:"Check."+task.spec.ext,files:()=>workshopFiles(task)}]
}
