import {library,plan} from "../curriculum/catalogue"
import {executeLesson} from "../../runner"
import {javascriptTrial} from "../../javascript-foundations"
import {pythonTrial} from "../../python-values"
import {fieldResult} from "../../field-view"
import {shellResult} from "../../shell-view"
import {gitResult} from "../../git-view"
import {sqlResult} from "../../sql-grid"
import {sites} from "./simulation"

// Each site has its own signal mast. Derive it from the saved programs so
// replay, editing and switching coasts never spend resources or award XP.
const routes={
 py:[0,6],linux:[1,1],js:[2,9],gitops101:[3,3],html:[4,4],css:[5,5],sql:[7,7],studio1:[8,8]
}
export function landmark(course,row){
 if(row.foundation?.mode!=="Mini-project")return
 return routes[course.id]?.[row.j<5?0:1]
}
export function waterfront(v){
 const groups=sites.map(()=>({rows:[],count:0}))
 for(const c of library){
  if(!routes[c.id])continue
  for(const r of c.lessons.slice(0,c.mainCount)){
   const group=groups[landmark(c,r)]
   if(!group)continue
   const saved=v.deployed["chapter_"+r.key]
   const source=typeof saved==="string"&&saved.trim()?saved:null
   if(source)group.count++
   group.rows.push({c,r,source})
  }
 }
 return groups
}
export function mast({rows,count}){
 return !count?0:count===rows.length?3:count*2>=rows.length?2:1
}
export function islandLink(host,c,r,v,move){
 const site=landmark(c,r)
 if(site==null)return
 const button=document.createElement("button")
 button.className="subtle"
 button.id="visitLandmark"
 button.textContent="Run at "+sites[site].name+" · Island"
 button.onclick=()=>{
  v.notes.site10=site
  v.notes.panel10=0
  v.notes["showcase"+site]=r.p
  move("bay")
 }
 host.append(button)
}

// Use editable sample inputs for console programs. The other labs use
// the original in-browser environment, including its fixtures and sandbox.
export function replayPlan({c,r}){
 const t=plan(c.ci,r.p).tasks.at(-1)
 const {l,spec}=t
 const trial=l.lang==="Python"?pythonTrial(spec):l.lang==="JavaScript"?javascriptTrial(spec):null
 const lines=spec.stdin?.[0][0]||trial?.lines
 return {t,lines,label:trial?.label||"One reply per line, in the order your program asks for them.",
  run(host,source,input=lines){
   let code=source,options=spec
   if(spec.stdin)options={previewInput:input}
   else if(trial){code=trial.program(source,input,true);options={}}
   else if(spec.browserLab)options={...spec,preview:true}
   else if(spec.css)options={css:spec.css,practice:true}
   return executeLesson(host,l,code,options)
  },
  render(host,res){
   if(spec.shell)shellResult(host,res,spec.shell)
   if(spec.git){
    gitResult(host,res)
    const repo=host.querySelector("details")
    if(repo)repo.open=true
   }
   if(spec.fieldLab)fieldResult(host,res,spec.fieldLab)
   if(l.lang==="SQL")host.innerHTML=sqlResult(res)
   if(res.output){
    const out=document.createElement("pre")
    out.textContent=res.output
    host.append(out)
   }
  }}
}

export function projectDesk(groups,initial,v,open,esc,study){
 const modal=document.getElementById("modal")
 const total=groups.reduce((sum,g)=>sum+g.count,0)
 const slots=groups.reduce((sum,g)=>sum+g.rows.length,0)
 open(`<div class="overline">Sunrise Bay · ${total} of ${slots} programs</div>
 <h2>Your island projects</h2>
 <p>Finish a chapter project to raise a signal mast. It gains a second light halfway through and a gold beacon when the set is complete. These lights cost no supplies.</p>
 <div id="bayDesk">
 <label>Landmark<bq-picker id="landmark">${sites.map(({name},j)=>`<option value="${j}">${name} · ${groups[j].count} / ${groups[j].rows.length}</option>`).join("")}</bq-picker></label>
 <label>Chapter project<bq-picker id="chapterProgram"></bq-picker></label>
 <section id="bayProgram"></section></div>`)
 const find=id=>document.getElementById(id)
 const menu=find("landmark"),program=find("chapterProgram"),panel=find("bayProgram")
 let job
 function stop(){job?.cancel();job=null}
 function dispose(){stop();modal.removeEventListener("close",dispose)}
 modal.addEventListener("close",dispose)
 function choose(){
  stop()
  const index=+menu.value,g=groups[index],row=g.rows[program.selectedIndex]
  const {c,r,source}=row
  v.notes["showcase"+index]=r.p
  const {t,lines,label,run,render}=replayPlan(row)
  panel.innerHTML=`<p>${esc(t.caption)}</p>
    ${source?`<details><summary>View saved code</summary><pre>${esc(source)}</pre></details>
    ${lines?`<label>${esc(label)}<textarea rows="${Math.min(6,lines.length+1)}" maxlength="2000" id="bayInput"></textarea></label>`:""}
    <button class="primary" id="bayRun">Run saved code</button>`:
    "<p>Complete this project in Learn to bring your program here.</p>"}
    <button class="subtle" id="bayEdit">${source?"Revisit":"Start"} ${esc(c.name)} · ${r.p+1}</button>
    <p role="status" id="bayStatus"></p><div id="bayOutput"></div>`
  find("bayEdit").onclick=()=>{dispose();modal.close();study(c.ci,r.p)}
  if(!source)return
  const input=find("bayInput"),button=find("bayRun"),status=find("bayStatus"),out=find("bayOutput")
  if(input){
   input.value=lines.join("\n")
   input.oninput=()=>{stop();button.disabled=false;status.textContent="";out.replaceChildren()}
  }
  button.onclick=async()=>{
   stop()
   out.replaceChildren()
   button.disabled=true
   status.textContent="Running your program…"
   let active
   try{
    active=job=run(out,source,input?.value.split("\n"))
    const res=await active.result
    if(job!==active)return
    render(out,res)
    status.textContent=res.error||"Run complete · Practice only"
   }catch(error){
    if(!active||active===job)status.textContent=error.message
   }finally{button.disabled=false}
  }
 }
 function switchSite(){
  const j=+menu.value,g=groups[j]
  program.innerHTML=g.rows.map(({r,c,source})=>`<option>${source?"✓ ":""}${esc(c.name)} · ${r.p+1} · ${esc(r.title)}</option>`).join("")
  const focus=g.rows.findIndex(row=>row.r.p===v.notes["showcase"+j]&&row.source)
  program.selectedIndex=focus>=0?focus:Math.max(0,g.rows.findIndex(row=>row.source))
  choose()
 }
 menu.value=String(initial)
 menu.onchange=switchSite
 program.onchange=choose
 switchSite()
 return dispose
}
