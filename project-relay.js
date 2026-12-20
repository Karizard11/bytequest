import {decisionTrace,traceHint} from "./relay-trace"
import {relayHint} from "./relay-hints"
import {plan} from "./src/curriculum/catalogue"
import {cases,projectSpec} from "./edge-cases"
import {objectExercise,objectTracks} from "./design-objects"
import {webRevision} from "./relay-web"
import {coreEdge} from "./relay-core-edges"
import {toolsRevision} from "./relay-tools"
import {interfaceRevision} from "./relay-interfaces"
import {coreRevision} from "./relay-core"
import {languageTask} from "./relay-languages"
import {decisionTask} from "./relay-decisions"
import {observation} from "./relay-observations"
import {reportReading} from "./relay-readings"
import {reportTask} from "./relay-python"

// A round is deliberately short. Always take the oldest two, then revisit
// a chapter that needed help or missed its prediction. Untried projects
// take precedence. Spread the first round across the available chapters.
export function relayPool(c,v){
 return c.lessons.slice(0,c.mainCount).filter(r=>r.foundation?.mode==="Mini-project"&&v.wins[r.key])
}
const clean=row=>row&&!row.helped&&row.predicted
export function relayRound(c,v){
 const history=r=>v.relay[r.key]
 const pool=relayPool(c,v).sort((a,b)=>(history(a)?.at||0)-(history(b)?.at||0))
 const fresh=pool.filter(r=>!history(r))
 if(fresh.length>=3)return [fresh[0],fresh.at(-1),fresh[Math.floor(fresh.length/2)]]
 const [a,b,...rest]=pool
 // Keep the last three out of this priority slot when there is a choice.
 const third=rest.slice(0,-3).find(r=>!clean(history(r)))||rest[0]
 return [a,third,b].filter(Boolean)
}

export function relayItem(c,r,previous){
 const original=plan(c.ci,r.p).tasks[0]
 const pair=objectTracks[c.id]?objectExercise(c.id,r.j,6,true):null
 const report=reportTask(c,r.j,original)
 const decision=decisionTask(c,r.j,original)||languageTask(c,r.j,original)
 const application=interfaceRevision(c,r.j,original)||toolsRevision(c,r.j,original)
 const revision=application?.task||webRevision(c,r.j,original)||coreRevision(c,r.j,original)
 const reading=report&&reportReading(c.id,r.j,report.spec.fieldLab.labels)
 const trace=decision&&decisionTrace(decision,previous)
 const edge=trace?.edge||application?.edge||pair?.edge||reading?.edge||observation(c.id,r.j)?.edge||(revision?.spec.coreRevision?coreEdge(c.id,r.j):cases[c.id][r.j])
 const task=pair?{...original,caption:"Two-step preview · "+c.units[r.j].title,
  topic:pair.topic,answer:pair.answer,spec:pair.spec,
  hint:"Write down two proposed values. Start the second calculation from the first proposal. A read after either preview should still find the original value.",
  why:"Treat each proposal as the input to the next step. Only the update and reset methods can change the stored value. "+pair.idea}:
  revision||decision||report||{...original,spec:projectSpec(original.spec,edge)}
 const mode=revision||decision||report||pair?"New brief":"Rebuild"
 const lead=(revision?"A requirement changed. Test your revision against the supplied cases.":decision?"Use the supplied data to answer two new questions. Test your reasoning on the first input.":pair?"Quote two changes in order without committing either one.":report?"The output format has changed. Read the new request before you write.":"Rebuild from memory. Check the requirements before you write.")+
  " Debug as often as you like. Opening a hint or solution marks this attempt as supported."
 return {trace,ci:c.ci,courseId:c.id,chapter:r.j,p:r.p,key:r.key,title:r.title,edge,relay:{helped:false,errors:0},model:{lead,mode,tasks:[task]}}
}

export function relayButton(c,v){
 const pool=relayPool(c,v)
 if(!pool.length)return ""
 const completed=pool.filter(r=>clean(v.relay[r.key])).length
 return '<section class="relayIntro"><div><b>Project Relay · '+completed+' / '+pool.length+'</b>'+
  '<small>Rebuild from a blank editor, then predict an edge case. Your latest result counts here when you solve without help and predict correctly on the first try. Leaving discards this practice draft. Your lesson work and XP stay the same.</small></div>'+
  '<button type="button" class="subtle" id="startRelay">Practise '+(pool.length===1?"1 project":Math.min(pool.length,3)+" projects")+' →</button></section>'
}

export function relayEvent(relay,event){
 if(event==="hint"||event==="solution")relay.helped=true
 if(event==="error")relay.errors++
}

export function finishRelay(v,item,answer,now=Date.now()){
 const {helped,errors}=item.relay
 const result={at:now,helped,errors,predicted:answer===item.edge[1]}
 if(item.trace)result.trace=item.trace.index
 v.relay[item.key]=result
 return result
}

function summary(results,esc){
 const count=results.filter(clean).length
 const list=results.map(row=>{
  const code=row.helped?"Used help":row.errors?"Debugged without help":"Solved without help"
  return '<li><b>'+esc(row.title)+'</b><br>'+code+' · '+(row.predicted?"Correct prediction":row.corrected?"Corrected with a hint":"Missed prediction")+'</li>'
 }).join("")
 const next=results.find(x=>!clean(x))
 return '<h3>Round complete · '+count+' / '+results.length+'</h3><ul>'+list+'</ul><p>'+
  (next?"Revisit "+esc(next.title)+". "+(next.helped?"Write the steps in your own words, then close the example and rebuild.":"Trace the edge case by hand. Look for the first value that surprised you."):
  "Try the next round after a break. Before you run each draft, predict what a different input will do.")+'</p>'
}

// Record only the first committed choice. Later feedback is local to this
// question and cannot turn a supported correction into independent credit.
export function predictionAttempt(review){
 const [,answer]=review.edge
 let first,results,retried=false,done=false
 return function choose(value){
  const reveal=value===undefined
  if(done||(!results&&reveal))return
  if(!reveal&&!review.edge.slice(1,4).includes(value))return
  if(!results){
   first=value
   results=review.finish(first)
   if(value!==answer)return {stage:"retry",hint:review.trace?traceHint(review,value):relayHint(review.courseId,review.chapter,review.edge,value)}
  }else if(!reveal){
   if(retried||value===first)return
   retried=true
   if(value!==answer)return {stage:"review"}
  }
  done=true
  const corrected=first!==answer&&!reveal
  if(corrected)results.at(-1).corrected=true
  return {stage:"done",first,results,corrected}
 }
}

export function relayPrediction(host,review,esc,submitted){
 const [prompt,answer,a,b,why]=review.edge
 const choices=[answer,a,b]
 for(let i=2;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[choices[i],choices[j]]=[choices[j],choices[i]]
 }
 const choose=predictionAttempt(review)
 const example=review.trace?'<pre class="relayTrace" aria-label="Input for this run">'+esc(review.trace.input.trim())+'</pre>':""
 const traceCode=review.trace&&submitted?'<details class="relayCode"><summary>Trace your submitted code</summary><pre class="relayTrace">'+esc(submitted)+'</pre></details>':""
 host.innerHTML='<section class="rewardCard relayCheck"><h3 tabindex="-1">Predict the edge case</h3>'+example+'<p>'+esc(prompt)+'</p>'+traceCode+
  '<p id="relayNote" tabindex="-1">Your first prediction counts. If you miss it, try again with a hint.</p>'+
  '<div class="rewardOptions">'+choices.map((x,i)=>'<button type="button" class="subtle" data-relay="'+i+'">'+esc(x)+'</button>').join("")+
  '</div><button type="button" class="subtle" id="relayExplain" hidden>Show reasoning</button></section>'
 const panel=host.firstElementChild
 const note=panel.querySelector("#relayNote"),explain=panel.querySelector("#relayExplain")
 panel.querySelector("h3").focus()
 function update(state){
  if(!state)return
  if(state.stage!=="done"){
   explain.hidden=false
   if(state.stage==="retry"){
    note.textContent="Try once more. "+state.hint
   }else{
    panel.querySelector(".rewardOptions").remove()
    note.textContent="That prediction also missed. Trace the example once more, then open the explanation."
   }
   note.focus()
   return
  }
  const {first,results,corrected}=state
  const heading=corrected?"Corrected with a hint":first===answer?"Correct prediction":"Compare your prediction"
  panel.innerHTML='<h3 tabindex="-1">'+heading+'</h3>'+example+'<p>'+esc(prompt)+'</p>'+traceCode+
   (first===answer?"":'<p>Your first choice was '+esc(first)+'. Try this project again later for independent credit.</p>')+
   '<p><b>'+esc(answer)+'</b> · '+esc(why)+'</p>'+
   (review.trace||review.model.tasks[0].why===why?"":'<details class="relayFeedback"><summary>Project feedback</summary><p>'+esc(review.model.tasks[0].why)+'</p></details>')+
   (review.last?summary(results,esc):"")+
   '<button type="button" class="primary" id="continue26">'+(review.last?"Back to course":"Next project")+'</button>'
  panel.querySelector("button").onclick=review.next
  panel.querySelector("h3").focus()
 }
 explain.onclick=()=>update(choose())
 for(const btn of panel.querySelectorAll("[data-relay]"))btn.onclick=()=>{
  const result=choose(choices[btn.dataset.relay])
  if(result?.stage==="retry")btn.disabled=true
  update(result)
 }
}
