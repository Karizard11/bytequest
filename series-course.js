import {teachStudio} from "./studio-teaching"
import {aiProject} from "./ai-projects"
import {debugChapters,debugLesson} from "./debug-lessons"
import {mixEarlier} from "./series-recall"
import {portBuilders,interleave} from "./port-course"
import {concurrencySeries} from "./series-concurrency"
import {dotnetLab} from "./studio-dotnet"
import {expressLab} from "./studio-express"
import {controls} from "./studio-controls"
import {browserLab} from "./studio-browser"
import {plotLab,d3Lab} from "./studio-graphs"
import {pytestLab} from "./studio-tests"
import {figureLab} from "./studio-plots"
import {dockSeries} from "./series-dock"
import {accessSeries} from "./series-access"
import {ledgerSeries} from "./series-sql"
import {shellSeries} from "./series-shell"
import {gitSeries} from "./series-git"
import {deliverySeries} from "./series-delivery"
import {shellFiles} from "./linux-course"
import {operationsFiles} from "./ops-course"
import {gitFiles} from "./git-course"
import {workshopFiles} from "./workshop-batch"
import {pythonSeries,pythonBanks} from "./series-python"
import {installReviews} from "./workshop-review"
import {fieldFiles} from "./field-course"

export const parents={studio1:"py",studio2:"linux",studio3:"gitops101",studio4:"py",studio5:"back",studio6:"db",studio7:"front",
 studio8:"data",studio9:"ml",studio10:"solar",studio11:"ml",studio12:"three",studio13:"devops",studio14:"systems",studio15:"back",
 studio16:"back",studio17:"back",studio18:"trainai",studio19:"trainai",studio20:"data",studio21:"jslibs",studio22:"qa",studio23:"react",
 studio24:"node",studio25:"front",studio26:"jslibs",studio27:"front",studio28:"cs",studio29:"cs",studio30:"cs",
 studio31:"cs",studio32:"java",studio33:"java",studio34:"qa",studio35:"java",studio36:"cpp",studio37:"cpp",studio38:"cpp",studio39:"cpp",
 studio40:"go",studio41:"rust",studio42:"java",studio43:"java",studio44:"java",studio45:"php"}
const builders={...portBuilders,studio28:dotnetLab,studio29:dotnetLab,studio30:dotnetLab,studio24:expressLab,studio21:plotLab,studio23:controls,studio25:controls,studio26:d3Lab,studio27:browserLab,studio22:pytestLab,studio20:figureLab,studio14:concurrencySeries,studio12:dockSeries,studio7:accessSeries,studio6:ledgerSeries,studio2:shellSeries,studio3:gitSeries,studio13:deliverySeries}
export const seriesIds=Object.keys({...pythonBanks,...builders})
export const seriesEdges=Object.fromEntries(seriesIds.map(id=>[id,[]]))
function build(c,j,k){
 if(c.id==="studio1" && k<10)return debugLesson(j,k)
 const lesson=(builders[c.id]||pythonSeries)(c,j,k)
 return c.ai?aiProject(c,j,k,lesson):lesson
}
const stepNames=["Explore","Adapt","Repair","Combine","Experiment","Compare","Apply","Debug","Rebuild","Project"]
export function installSeries(c){
 const edges=seriesEdges[c.id]
 if(!edges)return
 edges.length=0
 if(c.id==="studio1")debugChapters.forEach((name,j)=>{c.units[j].title=name})
 if(c.ai)installReviews(c)
 if(c.kit){
  c.parentPath=parents[c.id]
  c.desc="Ten project stages with live checks. "+c.kit.goal+(c.id==="studio15"?" The browser runs the Python logic. Run the exported Django checks on your computer.":"")
 }
 for(const r of c.lessons.slice(0,100)){
  const {j,k}=r
  if(c.id==="studio1")r.group=c.units[j].title
  const lesson=build(c,j,k)
  if(portBuilders[c.id])interleave(c,j,k,lesson)
  else mixEarlier(c,r,lesson)
  if(c.kit)teachStudio(c,r,lesson)
  const {task,guide}=lesson
  if(c.kit&&r.kind==="Studio anchor"){
   // These tasks are independent of the optional legacy repair in the kit.
   r.key="learn26_"+c.ci+"_"+r.p
  }
  if(c.kit)r.kind="Project step"
  r.title=k===9?c.units[j].title:(lesson.recall?"Mixed practice":task.reproduce?"Debug":stepNames[k])+" · "+(c.ai&&[4,7,8].includes(k)?c.units[j].title:task.caption)
  r.info=[guide.sample,guide.trace]
  r.foundation={...lesson,series:true,requires:r.p?[r.p]:[]}
  if(k===9)edges.push(lesson.edge)
 }
}
export function seriesChecks(c,j){
 if(!seriesIds.includes(c.id))return []
 const {task}=build(c,j,10)
 const {fieldLab:lab,git,shell,ops}=task.spec
 return [{...task,type:"code",title:task.caption,caption:task.topic,file:"Check."+task.spec.ext,files:source=>lab?fieldFiles(lab):git?gitFiles(git):shell?shellFiles(shell):ops?operationsFiles(ops):workshopFiles(task,source)}]
}
