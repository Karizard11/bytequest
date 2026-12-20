import {browserFiles} from "./browser-lab"
import {browserCheck,browserEdges,installBrowser} from "./browser-course"
import {seed} from "./sqlcourse"
import {exerciseIds,predict} from "./workshop-common"
import {languageExercise,languages} from "./workshop-languages"
import {webExercise} from "./workshop-web"
import {testExercise,handlerExercise} from "./workshop-services"
import {pageExercise} from "./workshop-pages"
import {databaseExercise} from "./workshop-database"
import {installReviews} from "./workshop-review"

function build(id,j,k){
 if(languages.includes(id))return languageExercise(id,j,k)
 if(id==="front"||id==="react")return pageExercise(id,j,k)
 if(id==="qa")return testExercise(j,k)
 if(id==="back")return handlerExercise(j,k)
 if(id==="db")return databaseExercise(j,k)
 return webExercise(id,j,k)
}
const extensions={js:"js",front:"js",react:"jsx",ts:"ts",jslibs:"js",node:"js",back:"js",db:"sql",qa:"js",cs:"cs",cpp:"cpp",java:"java",rust:"rs",go:"go",lua:"lua",ruby:"rb",php:"php"}
import {portFiles} from "./port-files"
import {pytestFiles} from "./studio-tests"
import {webFiles} from "./studio-web-files"
import {netFiles} from "./studio-dotnet"
export function workshopFiles(t,source=t.answer){
 const {spec,l}=t
 const files={"Exercise.txt":t.topic,...portFiles(t)}
 if(spec.browserLab)Object.assign(files,browserFiles(t,source))
 if(spec.studioFrame||spec.webTest?.kind==="express")Object.assign(files,webFiles(t,source))
 if(spec.dotnet)Object.assign(files,netFiles(t,source))
 if(spec.pySuite)Object.assign(files,pytestFiles(spec.pySuite))
 if(spec.frames)files["Frames.json"]=JSON.stringify(spec.frames,null,2)
 if(spec.readout)files["Read results.txt"]=spec.readout
 if(spec.replay)files["Inputs.txt"]=spec.replay.map(([v])=>v).join("\n\n")
 if(spec.webTest?.inputs)files["Inputs.json"]=JSON.stringify(spec.webTest.inputs,null,2)
 if(spec.mode==="schema")files["Starting-data.sql"]="PRAGMA foreign_keys=ON;\n"+seed+"\n"+(spec.schemaSetup||"")
 if(l.fixture)files["Starting-page.html"]=l.fixture
 return files
}
export const workshopEdges=Object.fromEntries(exerciseIds.map(id=>[id,Array.from({length:10},(_,j)=>{
 if(id==="js")return j<5?null:browserEdges[j-5]
 const edge=build(id,j,6).edge
 return edge
})]))
function create(c,j,k){
 const draft=build(c.id,j,k)
 const {answer,start,topic,idea,sample,trace,l,debug,prediction}=draft
 const chapter=c.units[j].title
 const title=k===6?chapter:k===7?"Independent check · "+chapter:chapter+" · "+draft.title
 const guide={title,idea,sample,trace}
 if(draft.reportExample)guide.changes=[["Store results",draft.reportExample,"The lab reads stock as 3 and afterSale as 2. Keep both variables available after your code ends. Use the names requested in your own task."]]
 const spec={...draft.spec,workshopId:c.id,ext:extensions[c.id],blind:k===6||k===7}
 const task={answer,start,l,spec,topic,caption:title,guide,why:idea,hint:trace,application:true}
 return {guide,task,mode:k===6?"Mini-project":debug?"Debug":start?"Adapt the example":"Practice",forecast:prediction?predict(guide,prediction):null}
}
export function installBatch(c){
 if(!exerciseIds.includes(c.id))return
 if(c.id==="js"){installBrowser(c);installReviews(c);return}
 for(let j=0;j<10;j++){
  const tasks=c.lessons.slice(j*10,j*10+10).filter(r=>r.kind!=="Existing")
  tasks.forEach((r,k)=>{
   // Keep the authored Beacon sequence and the introductory Rust repairs.
   if(k!==6&&(c.id==="cs"&&j<3||c.id==="rust"&&j===0&&k<4))return
   const work=create(c,j,k)
   // Stage eight combines earlier requirements in a new way. Leave
   // foundation JavaScript and the Beacon sequence with their own reviews.
   const first=c.id==="cs"?3:0
   if(k===3&&j>first){
    const previous=create(c,j-1,8)
    const caption="Revisit chapter "+j+" · "+previous.guide.title
    const guide={...previous.guide,title:caption}
    work.recall={...previous.task,guide,caption,priorChapter:j,start:"",
     topic:"Use the rule from "+c.units[j-1].title+" before the current repair.\n"+previous.task.topic,
     why:previous.guide.idea}
   }
   r.title=work.guide.title
   r.info=[work.guide.sample,work.guide.trace]
   r.foundation={...work,requires:r.p?[r.p]:[]}
  })
 }
 installReviews(c)
}
export function batchCapstone(c,j){
 if(!exerciseIds.includes(c.id)||c.id==="js"&&j<5)return []
 const task=c.id==="js"?browserCheck(j):create(c,j,7).task
 return [{...task,type:"code",title:task.caption,caption:task.topic,file:"Check."+task.spec.ext,files:source=>workshopFiles(task,source)}]
}
