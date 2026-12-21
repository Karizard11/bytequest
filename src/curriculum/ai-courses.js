import {transfers,reviews} from '../../ai-finals'
import {firstDecisions} from '../../first-decisions'
import topics from '../../ai-topics.json'
import {experiment,artifact} from '../../ai-labs'
import {programs,codeTask} from '../../ai-code'
const icons=['compass','terminal','panel-top','git-branch','braces','book-open','search','route','hammer','table-properties']
const labNames=['Newsroom','Prompt lab','Prototype lab','Review queue','Fit a model','Train a bigram','Search lab','Agent simulator','Skill workshop','Release lab']
const verb=['Write a verified notice','Draft a prompt','Design a kiosk','Implement the rule','Compute a result','Program a model','Write a retrieval rule','Program a tool decision','Write a skill','Calculate the metric']
const fileLab=['Review a public update','Test the brief','Check the prototype','','','','','','Check a skill package']
const labs=topics.map((c,id)=>({
 ...c,prior:programs[id]?c.prior.replace(/[.]$/,"")+". The code exercises use Python functions. See Python lesson 45 for return values.":c.prior,ci:100+id,ai:true,icon:icons[id],color:['#79edcf','#98baff','#ffbe86','#c4a0ff','#77dfff'][id%5],
 units:c.units.slice()
}))
export function aiRows(course){
 const id=course.ci-100,c=topics[id]
 return c.units.flatMap(({title,facts},j)=>{
  const code=programs[id]?.[j]
  return [...facts.map(f=>f[0]+' · '+title),'Make the call · '+title,labNames[id]+' · '+title,
   'Match the evidence · '+title,'Recall · '+(j?c.units[j-1].title:'Your first decision')+' → '+title,
   (code?'Debug '+code[0].split('(')[0]:fileLab[id])+' · '+title,verb[id]+' · '+title,
   j===9?'Deliver · '+c.project:'Module check · '+title].map((name,k)=>({
   title:name,kind:['Explore','Predict','Apply','Case','Lab','Compare','Recall',code?'Debug':'Review',code?'Python':'Create',j===9?'Capstone':'Checkpoint'][k],group:title,j,k,p:j*10+k,key:'ai27_'+id+'_'+(j*10+k)
  }))
 })
}
export const aiCourses=labs
export function aiPlan(c,p,question){
 const id=c.ci-100,{j,k}=c.lessons[p],unit=c.units[j],{facts,good,bad,why}=unit,prev=c.units[j?j-1:0]
 const tasks=[],f=facts[k<3?k:k%3]
 const ask=(q,a,others,w)=>tasks.push(question(q,a,others,w))
 function concept(u,n,format){
  const [term,meaning,example]=u.facts[n]
  // Compare only concepts already taught. Never borrow the next lesson.
  const known=k<3 ? [...(j?prev.facts:[]),...facts.slice(0,k)] : u.facts
  const m=known.filter(x=>x!==u.facts[n]).reverse().slice(0,2)
  if(format===0)ask('Which example illustrates '+term.toLowerCase()+'?\n'+meaning,example,m.map(v=>v[2]),term+' · '+meaning)
  if(format===1)ask('What principle does this example illustrate?\n'+example,meaning,m.map(v=>v[1]),term+' · '+meaning)
  if(format===2)ask('Choose the matching term.\n'+example,term,m.map(v=>v[0]),meaning)
  if(format===3)ask('Which idea fits this description?\n'+meaning,term,m.map(v=>v[0]),example)
  const check=tasks.at(-1)
  check.why=term+' · '+meaning+'\nExample · '+example
  if(m.length)check.why+='\nCompare with '+m[0][0]+' · '+m[0][2]
  check.feedback=Object.fromEntries(m.map(([label,note,demo])=>[
   format===0?demo:format===1?note:label,format===0?'This example illustrates '+label+'. '+note:'Compare your choice with this example · '+demo]))
  check.guide={title:term,idea:meaning,sample:example,changes:m.map(([title,note,demo])=>[title,demo,note])}
 }
 function decision(u){
  ask(u.prompt,u.good,[u.bad],u.why)
  const [first,...rest]=u.facts
  tasks.at(-1).guide={title:u.title,idea:u.why.replace(/\.{2,}$/,'.'),sample:first[2],trace:first[0]+' - '+first[1],
   changes:rest.map(([term,meaning,sample])=>[term,sample,meaning])}
 }
 const lab=()=>experiment(id,j)
 const real=!!programs[id]
 const build=(final=false)=>real?codeTask(id,j,false):artifact(id,j,final)
 let lead=f[1],example=f[2],meaning=f[0]+' · '+f[1],focus=f[0]
 if(k===0 && j===0){
  const [prompt,answer,other,note]=firstDecisions[id]
  ask(prompt,answer,[other],note)
  tasks.at(-1).guide={title:f[0],idea:f[1],sample:f[2]}
 }
 if(k===0 && j)concept(unit,0,0)
 if(k===1)concept(unit,1,0)
 if(k===2){concept(unit,2,0);concept(unit,0,2)}
 if(k===3){
  lead='Read the situation. Pick the action you can defend, then identify the principle behind a related example.'
  decision(unit);concept(unit,2,3)
 }
 if(k===4){tasks.push(lab());concept(unit,0,3)}
 if(k===5){
  lead='Connect each example to a concept. Try to identify what changes between the examples before opening the notes.'
  for(const n of [1,2,0])concept(unit,n,2)
 }
 if(k===6){
  lead='Recall the earlier idea, then use the current module to make a decision.'
  concept(prev,j%3,3);if(j)decision(prev);concept(unit,(j+1)%3,1)
 }
 if(k===7){
  if(real)tasks.push(codeTask(id,j,true))
  else{
   ask('A simulated assistant gives this suggestion. What should the reviewer recommend?\n“'+bad+'”',good,[bad],why)
   tasks.at(-1).guide={title:unit.title,idea:why.replace(/\.{2,}$/,'.'),sample:bad,trace:'Review this proposal against the requirement. '+facts[0][1],
    changes:facts.map(([term,meaning,example])=>[term,example,meaning])}
   const draft=artifact(id,j)
   const broken=draft.answer.replace(id===0?/\d\d:15/:id===1?/^Action: .*/:id===2?/^Status: .*/m:/^name: .*/m,
    id===0?'00:59':id===1?'Action: Draft':id===2?'Status: Draft':'name: Bad--Name')
   tasks.push({...draft,start:broken,caption:'Repair the draft. '+draft.caption})
  }
 }
 if(k===8){tasks.push(build())}
 if(k===9){
  lead='Make a decision, then show the result. Export your work after the final check.'
  if(j===9){
   for(const [i,[q,a,b,w]] of reviews[id].entries()){
    ask(q,a,[b],w)
    const [sample,trace]=transfers[id][i]
    tasks.at(-1).guide={title:unit.title,idea:'Study a different case before making your decision.',sample,trace}
   }
   decision(c.units[7])
   tasks.push(lab())
  }else concept(unit,(j+1)%3,0)
  decision(unit);tasks.push(build(j===9))
 }
 const active=tasks.find(t=>!t.choices)
 if(active&&k!==9){
  if(k===4)lead='Try changing the inputs. Watch the effect before you check your answer. This experiment runs on your device.'
  if(k===7)lead='A suggested solution can look correct and still fail a case. Check the result against the requirement, then repair the smallest thing that is wrong.'
  if(k===8)lead=real?'Implement the function below. The Python runner tests the behavior on several inputs. Other correct implementations can pass.':'Write your own version. The local checklist covers structure and selected facts. Review the meaning yourself before reuse.'
  if(active.l){
   lead+=' '+facts.map(x=>x[1]).slice(0,1).join(' ')
  }else if(k===4){
   lead=['Start with the source. Check a draft before sharing it.','A small change in instructions should have a visible reason.','Test one visible change at a time before asking for more.','A small reviewable patch needs a check before and after the change.','Weight is the minutes added for each extra crate. Bias is the starting delay. Mean squared error (MSE) averages the squared misses. Aim for zero in this toy dataset.','A bigram is a pair of neighbors. This tiny model learns by counting what follows each word. It starts a fresh sequence on every line.','This local search counts distinct words shared with each document. More matches raise the score. It does not understand synonyms.','A proposed call must pass the host’s checks before it can change a booking.','A skill packages a repeatable procedure. Check what it does and when it should run.','A candidate must meet every mandatory rule. Compare the cost per successful answer only after the hard requirements pass.'][id]
  }
  meaning=active.why;example=active.answer;focus=active.l?'Python example':'Sample submission'
 }
 if(!tasks[0].choices) {
  const lesson=tasks[0]
  // Show the purpose and a prior example before a lab, without exposing its solution.
  lesson.guide=lesson.l && j===0 && k===7 ? {
    title:unit.title,idea:"A function receives values in parentheses. The indented return line sends a result back. The checks call your function with different values.",
    sample:"def double(amount):\n    return amount * 2\n\nprint(double(3))",
    trace:"Here amount is 3, so the call gives 6. Keep the name required by your activity. If this is new, try Python lesson 45 first."
  } : {title:unit.title,idea:lesson.l?lesson.caption:lead,sample:facts[0][2],trace:facts[0][1]}
 }
 return {lead,example,meaning,focus,tasks,facts:k<2?facts.slice(0,k+1):facts,mode:real?'AI workshop':'Offline AI workshop'}
}
