import {plan} from "./paths26"
import {cases,projectSpec} from "./edge-cases"
import {objectExercise,objectTracks} from "./design-objects"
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

export function relayItem(c,r){
 const original=plan(c.ci,r.p).tasks[0]
 const pair=objectTracks[c.id]?objectExercise(c.id,r.j,6,true):null
 const edge=pair?.edge||cases[c.id][r.j]
 const report=reportTask(c,r.j,original)
 const task=pair?{...original,caption:"Two-step preview · "+c.units[r.j].title,
  topic:pair.topic,answer:pair.answer,spec:pair.spec,
  hint:"Write down two proposed values. Start the second calculation from the first proposal. A read after either preview should still find the original value.",
  why:"Treat each proposal as the input to the next step. Only the update and reset methods can change the stored value. "+pair.idea}:
  report||{...original,spec:projectSpec(original.spec,edge)}
 const mode=report||pair?"New brief":"Rebuild"
 const lead=(pair?"Quote two changes in order without committing either one.":report?"The output format has changed. Read the new request before you write.":"Rebuild from memory. Check the requirements before you write.")+
  " Debug as often as you like. Opening a hint or solution marks this attempt as supported."
 return {ci:c.ci,p:r.p,key:r.key,title:r.title,edge,relay:{helped:false,errors:0},model:{lead,mode,tasks:[task]}}
}

export function relayButton(c,v){
 const pool=relayPool(c,v)
 if(!pool.length)return ""
 const completed=pool.filter(r=>clean(v.relay[r.key])).length
 return '<section class="relayIntro"><div><b>Project Relay · '+completed+' / '+pool.length+'</b>'+
  '<small>Rebuild from a blank editor, then predict an edge case. Your latest result counts here when you solve without help and predict correctly. Leaving discards this practice draft. Your lesson work and XP stay the same.</small></div>'+
  '<button type="button" class="subtle" id="startRelay">Practise '+(pool.length===1?"1 project":Math.min(pool.length,3)+" projects")+' →</button></section>'
}

export function relayEvent(relay,event){
 if(event==="hint"||event==="solution")relay.helped=true
 if(event==="error")relay.errors++
}

export function finishRelay(v,item,answer,now=Date.now()){
 const {helped,errors}=item.relay
 const result={at:now,helped,errors,predicted:answer===item.edge[1]}
 v.relay[item.key]=result
 return result
}

function summary(results,esc){
 const count=results.filter(clean).length
 const list=results.map(row=>{
  const code=row.helped?"Used help":row.errors?"Debugged without help":"Solved without help"
  return '<li><b>'+esc(row.title)+'</b><br>'+code+' · '+(row.predicted?"Correct prediction":"Missed prediction")+'</li>'
 }).join("")
 const next=results.find(x=>!clean(x))
 return '<h3>Round complete · '+count+' / '+results.length+'</h3><ul>'+list+'</ul><p>'+
  (next?"Revisit "+esc(next.title)+". "+(next.helped?"Write the steps in your own words, then close the example and rebuild.":"Trace the edge case by hand. Look for the first value that surprised you."):
  "Try the next round after a break. Before you run each draft, predict what a different input will do.")+'</p>'
}

// A single committed prediction, followed by a debrief. An interrupted
// question never changes the previous result. No XP or repair timer here.
export function relayPrediction(host,review,esc){
 const [prompt,answer,a,b,why]=review.edge
 const choices=[answer,a,b]
 for(let i=2;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[choices[i],choices[j]]=[choices[j],choices[i]]
 }
 host.innerHTML='<section class="rewardCard relayCheck"><h3 tabindex="-1">Predict the edge case</h3><p>'+esc(prompt)+'</p>'+
  '<div class="rewardOptions">'+choices.map((x,i)=>'<button type="button" class="subtle" data-relay="'+i+'">'+esc(x)+'</button>').join("")+
  '</div><p>Choose once, then compare your reasoning.</p></section>'
 const panel=host.firstElementChild
 panel.querySelector("h3").focus()
 let answered=false
 for(const btn of panel.querySelectorAll("button"))btn.onclick=()=>{
  if(answered)return
  answered=true
  const choice=choices[btn.dataset.relay]
  const results=review.finish(choice)
  panel.innerHTML='<h3 tabindex="-1">'+(choice===answer?"Correct prediction":"Compare your prediction")+'</h3><p>'+esc(prompt)+'</p>'+
   (choice===answer?"":'<p>You chose '+esc(choice)+'</p>')+'<p><b>'+esc(answer)+'</b> · '+esc(why)+'</p>'+
   (review.last?summary(results,esc):"")+
   '<button type="button" class="primary" id="continue26">'+(review.last?"Back to course":"Next project")+'</button>'
  panel.querySelector("button").onclick=review.next
  panel.querySelector("h3").focus()
 }
}
