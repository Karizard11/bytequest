import {concurrencySeries} from "./series-concurrency"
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
 studio8:"data",studio9:"ml",studio10:"solar",studio11:"ml",studio12:"three",studio13:"devops",studio14:"systems",studio15:"back"}
const builders={studio14:concurrencySeries,studio12:dockSeries,studio7:accessSeries,studio6:ledgerSeries,studio2:shellSeries,studio3:gitSeries,studio13:deliverySeries}
export const seriesIds=Object.keys({...pythonBanks,...builders})
export const seriesEdges=Object.fromEntries(seriesIds.map(id=>[id,[]]))
function build(c,j,k){
 return (builders[c.id]||pythonSeries)(c,j,k)
}
const stepNames=["Explore","Adapt","Repair","Combine","Experiment","Compare","Apply","Debug","Rebuild","Project"]
export function installSeries(c){
 const edges=seriesEdges[c.id]
 if(!edges)return
 edges.length=0
 if(c.ai)installReviews(c)
 if(c.kit){
  c.parentPath=parents[c.id]
  c.desc="Ten project stages with live checks. "+c.kit.goal+(c.id==="studio15"?" The browser runs the Python logic. Run the exported Django checks on your computer.":"")
 }
 for(const r of c.lessons.slice(0,100)){
  const {j,k}=r
  const lesson=build(c,j,k)
  const {task,guide}=lesson
  if(c.kit&&r.kind==="Studio anchor"){
   // These tasks are independent of the optional legacy repair in the kit.
   r.key="learn26_"+c.ci+"_"+r.p
  }
  if(c.kit)r.kind="Project step"
  r.title=k===9?c.units[j].title:stepNames[k]+" · "+(c.ai&&[4,7,8].includes(k)?c.units[j].title:task.caption)
  r.info=[guide.sample,guide.trace]
  r.foundation={...lesson,series:true,requires:r.p?[r.p]:[]}
  if(k===9)edges.push(lesson.edge)
 }
}
export function seriesChecks(c,j){
 if(!seriesIds.includes(c.id))return []
 const {task}=build(c,j,10)
 const {fieldLab:lab,git,shell,ops}=task.spec
 return [{...task,type:"code",title:task.caption,caption:task.topic,file:"Check."+task.spec.ext,files:()=>lab?fieldFiles(lab):git?gitFiles(git):shell?shellFiles(shell):ops?operationsFiles(ops):workshopFiles(task)}]
}
