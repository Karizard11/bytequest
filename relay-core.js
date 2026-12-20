import {revisedProgram} from "./relay-programs"
import {revisedSQL} from "./relay-sql"
import {revisedField} from "./relay-fields"
import {accessibleRevision} from "./series-access"
import {revisedMarkup} from "./relay-markup"
import {revisedWorkflow} from "./relay-workflows"

export function coreRevision(c,j,t){
 const id=c.id
 const row=id==="studio7"?accessibleRevision(j):
  revisedProgram(id,j,t)||revisedSQL(id,j,t)||revisedField(id,j,t)||
  revisedMarkup(id,j,t)||revisedWorkflow(id,j)
 if(!row)return null
 const {html,...changes}=row
 const spec={...t.spec,...changes.spec,coreRevision:true}
 if(html)spec.html=html
 const task={...t,...changes,caption:"New request · "+c.units[j].title,spec,why:changes.hint}
 if(t.l?.lang==="SQL")task.l={...t.l,answer:task.answer}
 if(task.lab)task.spec.ext=task.file.split(".").at(-1)
 return task
}
