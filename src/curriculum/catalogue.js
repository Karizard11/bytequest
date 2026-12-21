import {stageKey} from "../state/lesson-keys"
import {htmlFoundation} from '../../html-foundations'
import {javascriptFoundation} from '../../javascript-foundations'
import {foundation} from '../../python-foundations'
import {operations} from './operations'
import {visualCourses} from '../../visual-courses'
import {organise} from '../lessons/curriculum'
import {addDepth} from '../../depth'
import {sqlFoundation,sqlPrediction} from '../../sql-foundations'
import {cssFoundation} from '../../css-foundations'
import {gaugeFor} from '../../gauge'
import {beaconCase} from '../../beacon-cases'
import {studioFor} from '../../specialists'
import {benchUnits} from '../../test-bench'
import {lessonContext} from '../../context-guide'
import {beaconPlan,beaconTitle} from '../../beacon'
import {transferCheck} from '../../foundation-checks'
import {improveReview} from '../../workshop-review'
import {opening} from '../../opening-workshops'
import {beginnerPlan,syntaxCheck,conceptGuide} from '../../teaching'
import {application,crewPlan} from '../../application'
import {aiCourses,aiPlan,aiRows} from './ai-courses'
import {cases} from './chapter-cases'
import raw from '../../courses26.json'
import kits from '../../kits.json'
import {courses} from '../../catalog'

// Stable anchor indices keep all existing drafts, missions, links and island rewards intact.
// The builder supplies counts and mini-project keys from the same compiler
// used by the audits. Node tools without an index compile the full catalogue.
const index=typeof QUEST_INDEX==="undefined"?null:QUEST_INDEX
export const projectKeys=new Set(index?.projects)
export const library=raw.map(({i,id,name,goal,prior,units})=>{
 const base=courses[i],kit=kits[i-55]
 return {...(base||{ci:i,id,name,prior,desc:kit?goal:'Offline operations lab · '+goal,project:units[9].title,icon:kit?'hammer':'terminal',color:kit?'#ffbd80':'#63e6db'}),units:units.slice(),kit,base}
})
// These projects use a function from their first coding exercise.
for (const course of library) {
 if (course.id==="game") course.prior="Start in Level Studio without code. For the coding missions, practise functions in JavaScript lesson 33 first."
 if (["pi","arduino","stm32","i2c","rs485","modbus","netplus"].includes(course.id)) {
  const bridge=["arduino","stm32"].includes(course.id)?"C++ lesson 32":"Python lesson 45"
  course.prior="Explore Signal Lab first. The code exercises use functions from "+bridge
 }
}
library.push(...aiCourses)
// Preserve original positional routes. Optional branches use independent keys
// so completed work never moves when a language gets another studio.
function core(c,full){
 const {id,ci:i,base}=c
 if(c.ai)return aiRows(c)
 const lessons=raw[i].units.flatMap((unit,j)=>unit.items.map(([title,kind,old,info],k)=>({
  foundation:!full?undefined:id==='py'?foundation(j*10+k+1):id==='js'?javascriptFoundation(j*10+k+1):id==='html'?htmlFoundation(j*10+k+1):id==='css'?cssFoundation(j*10+k+1):id==='sql'?sqlFoundation(j*10+k+1):undefined,
  title:(id==='cs'&&beaconTitle(j*10+k+1))||title,kind,old,info,group:unit.title,j,k,p:j*10+k,
  key:kind==='Existing'?base.lessons[old].key:kind==='Studio anchor'?'r'+(i-55)+'_'+j:'learn26_'+i+'_'+(j*10+k)
 })))
 return lessons
}
function hydrate(c){
 c.lessons=core(c,true)
 if(!c.ai&&!c.kit){
  for(const row of c.lessons){
   if(!row.foundation && row.kind==='Recall' && row.j===2 && !(c.id==='cs'&&row.p===26))row.title='Carry forward · '+c.units[1].title+' to '+c.units[2].title
  }
 }
 c.coreCount=c.lessons.length
 const extend=(title,items,kind)=>{
  if(!items.length)return
  const j=c.units.length
  c.units.push({title,items:[]})
  for(const [k,studio] of items.entries()){
   c.lessons.push({studio,title:studio.title,kind,p:c.lessons.length,j,k,group:title,key:'learn26_'+c.ci+'_'+studio.id})
  }
 }
 extend(c.name+' in practice',[...studioFor(c.id),...gaugeFor(c.id)],'Specialist')
 const tests=benchUnits(c)
 for(let i=0;i<tests.length;i+=8)extend('Find the failing test · '+(i/8+1),tests.slice(i,i+8),'Test lab')

 addDepth(library,plan,[c],source=>core(source,false))
 organise(library,plan,[c])
 for(const r of c.lessons){
  if(!r.foundation)continue
  if(r.foundation.mode==="Mini-project")projectKeys.add(r.creditKey||r.key)
  for(const t of [r.foundation.forecast,r.foundation.recall]){
   if(t?.file==="Prediction.txt")t.source=readablePrediction(c.id,t.source)
  }
 }
}
for(const c of library){
 if(!index){hydrate(c);continue}
 const {mainCount,total,coreCount,first}=index.courses[c.ci]
 Object.assign(c,{mainCount,total,coreCount,first})
 // Keep the original object identity for saved positions and cross-links.
 const fields=['lessons','design','extensionStart','originalCount','units']
 const units=c.units
 function load(){
  for(const key of fields)delete c[key]
  c.units=units
  hydrate(c)
 }
 for(const key of fields)Object.defineProperty(c,key,{enumerable:true,configurable:true,get(){load();return c[key]}})
}
export const academyPaths=library.filter(c=>!c.kit)
export const originalPos=(ci,old)=>library[ci].lessons.findIndex(r=>(r.kind==='Existing'||r.browserAnchor)&&r.old===old)
export const cleared=(s,v,r)=>{
 if(r.kind==='Existing'||r.browserAnchor&&s.marks[r.key]===7)return s.marks[r.key]===7
 if(r.creditKey){
  if(r.studio.source!=null){
   const origin=library[r.studio.source].lessons[r.studio.original]
   if(origin.kind==='Existing'?s.marks[origin.key]===7:v.wins[origin.key])return true
  }
  return !!v.wins[r.creditKey]
 }
 return !!v.wins[r.key]
}
export function earned(s,v,c){
 if(!Object.keys(v.wins).length&&!Object.keys(s.marks).length)return 0
 let count=0
 for(let p=0;p<c.mainCount;p++)if(cleared(s,v,c.lessons[p]))count++
 return count
}
export function resumeAt(s,v,c){
 let p=(v.notes['recent26_'+c.ci]||0)-1
 if(!c.lessons[p])p=c.visual?0:Math.max(0,originalPos(c.ci,s.recent[c.id]))
 if(!cleared(s,v,c.lessons[p]))return p
 const next=c.lessons.findIndex(r=>r.p>p&&!!r.optional===!!c.lessons[p].optional&&!cleared(s,v,r))
 return next>=0?next:Math.max(0,c.lessons.findIndex(r=>!r.optional&&!cleared(s,v,r)))
}
const hash=s=>Array.from(s).reduce((h,ch)=>(Math.imul(31,h)+ch.charCodeAt(0))>>>0,173)
const unique=xs=>Array.from(new Set(xs.filter(Boolean)))
export function question(prompt,answer,other,why){
 const choices=unique([answer,...other]).slice(0,3).sort((a,b)=>hash(prompt+a)-hash(prompt+b))
 return {prompt,answer,choices,why}
}
function facts(c,j){
 const unit=c.units[j],fix=c.kit?.units[j]
 if(fix)return [[fix.good,fix.lesson,fix.topic]]
 if(unit.extra)return [[...unit.extra[0],unit.title]]
 return unit.items.filter(x=>x[3]).map(x=>[...x[3],x[0]])
}
// The recall schedule deliberately revisits one module after three more units.
const recallUnit=j=>j<3?Math.max(0,j-1):j-3
// Keep completed review exercises accessible through their original lesson.
// Never skip the main exercise or replace a draft already in progress.
export function studyTasks(model,state,notes,key) {
 if(notes[stageKey(key,model.revision)])return model.tasks
 return model.tasks.filter(t=>!t.linked || state.marks[t.l.key]!==7)
}
function relatedLab(l,[code,,name]){
 const significant=(s)=>s.toLowerCase().match(/[a-z]{4,}/g)||[]
 const tokens=new Set(significant(l.title+' '+l.example))
 return significant(name+' '+code).some(t=>tokens.has(t)&&!['console','print','writeline','system','println','return','string','const','with','from','data','value','this','when','your','that'].includes(t))
}
// Keep calls stateless. Comparing the two raw plans also works when jumping
// directly into a checkpoint or restoring a lesson in the middle of a course.
const questionKey=t=>JSON.stringify([t.prompt,t.answer])
import {readablePrediction} from '../../prediction-inputs'
import {writingStarter} from './starters'
export function plan(ci,p){
 if(!library[ci])return visualCourses.find(c=>c.ci===ci).lessons[p].model
 const model=lessonPlan(ci,p)
 if(model.mode?.endsWith("Adapt the example")){
  model.tasks=model.tasks.map(t=>{
   const start=writingStarter(t,model.mode)
   return start===t.start?t:{...t,start}
  })
 }
 const r=library[ci].lessons[p]
 if(!r.foundation && model.tasks)for(const t of model.tasks){
  if(t.file==="Prediction.txt") t.source=readablePrediction(library[ci].id,t.source)
 }
 if(!model.tasks || r.studio)return model
 if(p && model.tasks.some(t=>t.choices)){
  const previous=lessonPlan(ci,p-1).tasks||[]
  const seen=new Set(previous.filter(t=>t.choices).map(questionKey))
  const fresh=model.tasks.filter(t=>!t.choices||!seen.has(questionKey(t)))
  if(fresh.length<model.tasks.length && fresh.some(t=>!t.linked)){
   model.tasks=fresh
   model.revision=(model.revision||'')+'-distinct'
  }
 }
 if(r.kind==='Checkpoint'||r.kind==='Capstone'){
  const first=model.tasks[0]
  const sample=first.guide?.sample || first.l?.example || first.start
  if(sample){
   model.example=sample
   model.meaning=first.guide?.trace || first.guide?.idea || first.why
  }
 }
 return model
}

// A renamed data variable can still be a valid solution. Keep API names,
// property names, operators, strings and literal values significant.
function sameExample(left,right){
 if(left===right)return true
 const names=new Map()
 const shape=s=>{
  names.clear()
  return s.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[A-Za-z_$][\w$]*/g,(token,i)=>{
   if(/^["']/.test(token)||s[i-1]==='.'||s[i+token.length]==='('||/^(?:true|false|null|None|True|False|return|await|throw)$/.test(token))return token
   if(!names.has(token))names.set(token,names.size)
   return '#'+names.get(token)
  })
 }
 return /[.()[\]{}=]/.test(left) && shape(left)===shape(right)
}
function explainChoice([code,effect,name],guide,alternative){
 const detail=guide.trace && guide.trace!==effect && !guide.trace.startsWith('Earlier in this chapter') ? guide.trace : ''
 const contrast=alternative ? 'Compare with '+alternative[0]+' · '+alternative[1] : ''
 return [name+' · '+code,effect,detail||contrast].filter(Boolean).join('\n')
}
function lessonPlan(ci,p){
 const c=library[ci],r=c.lessons[p],{j,k,kind}=r,unit=c.units[j],kit=c.kit
 if(r.studio && !r.foundation){
  const model=r.studio.make(question)
  return r.reviewIndex==null?model:improveReview(c,r,model,question)
 }
 if(!r.foundation&&c.id==="cs"&&beaconTitle(p+1))return beaconPlan(p+1,question)
 if(r.foundation){
  const {mode,guide,decision}=r.foundation,tasks=[]
  if(r.foundation.recall)tasks.push(r.foundation.recall)
  if(decision){
   const [ask,answer,one,two,why]=decision
   tasks.push({...question(ask,answer,[one,two],why),guide})
  }
  if(c.id==="react"&&p===18)tasks.push(transferCheck(c.id,p,guide.title,guide.idea,question))
  else if(r.foundation.forecast)tasks.push(r.foundation.forecast)
  if(c.id==='py' && p===8)tasks.push(syntaxCheck(question))
  if(c.id==='py' && p===3)tasks.push({...question('Which message appears first?\nprint("Leave")\nprint("Arrive")','Leave',['Arrive','Both on the same line'],'Python runs the top line first. Each print puts its message on a new line.'),guide})
  if(c.id==='sql' && r.foundation.prediction)tasks.push(sqlPrediction(r.foundation,question))
  tasks.push(r.foundation.series||r.foundation.task?.spec?.workshopId||r.foundation.task?.spec?.fieldLab||r.foundation.task?.spec?.ops||['html','css','sql','linux','gitops101'].includes(c.id)?{...r.foundation.task}:application(ci,p))
  return {mode,example:guide.sample,meaning:guide.trace,focus:guide.title,lead:guide.idea,tasks,revision:r.foundation.revision || (r.foundation.recall?'mixed1':r.foundation.task?.spec?.browserLab?'browser1':r.foundation.series?'build3':r.foundation.task?.spec?.workshopId?'work2':r.foundation.task?.spec?.fieldLab?'field1':r.foundation.task?.spec?.ops?'ops1':c.id==='gitops101'?'git1':c.id==='linux'?'shell1':c.id==='sql'?'sql14':c.id==='css'?'css14':c.id==='html'?'html14':c.id==='js'?'js14':'py14')}
 }
 if(c.ai)return aiPlan(c,p,question)
 const beginner=beginnerPlan(ci,p,question)
 if(beginner)return beginner
 if(ci===0 && p===5)return crewPlan(question)
 if(kind==='Existing')return {anchorIndex:r.old}
 const now=facts(c,j),prev=facts(c,Math.max(0,j-1))
 // Build alternatives from the learner's history only. The old circular pool
 // pulled future subjects into both the question and the comparison tab.
 const learned=kit?now:unit.items.slice(0,k+1).filter(x=>x[3]).map(x=>[...x[3],x[0]])
 const pool=[...learned].reverse()
 for(let earlier=j-1;earlier>=0;earlier--)pool.push(...facts(c,earlier))
 const tasks=[]
 const incident=cases[ci-49]?.[j]
 function caseStudy(module){
  const [prompt,answer,a,b,why]=cases[ci-49][module]
  const known=facts(c,module)
  tasks.push({...question(prompt,answer,[a,b],why),
   guide:{title:c.units[module].title,idea:"Apply the ideas from this module to a new situation. Read the details before choosing a response.",
    sample:known.slice(0,3).map(x=>x[0]).join('\n'),trace:known.slice(0,3).map(x=>x[1]).join(' '),
    changes:[["More examples",known.slice(3,6).map(x=>x[0]).join('\n'),known.slice(3,6).map(x=>x[1]).join(' ')]]}})
 }
 function explain([code,why,name]){
  const source=c.lessons.find(x=>x.info?.[0]===code && x.info[1]===why)
  const teaching=source && conceptGuide(c.id,source.p,name,why)
  if(teaching)return teaching
  const practice=source && application(ci,source.p)
  return lessonContext(c,source||r,name,code,why,practice)
 }
 function caseFor(f) {
  if(c.id!=='cs')return
  const lesson=c.lessons.find(x=>x.info?.[0]===f[0])
  if(!lesson)return
  return beaconCase(lesson.p+1,lesson.title,question) || beaconPlan(lesson.p+1,question)?.tasks[0]
 }
 function match(f,n){
  const example=caseFor(f)
  if(example){tasks.push(example);return}
  const [code,why,name]=f
  const alt=pool.filter(x=>x[1]!==why&&x[2]!==name&&!sameExample(code,x[0]))
  // Apply the idea in context instead of guessing a syllabus heading.
  const chooseCode=n===0
  const check=chooseCode
   ?question('Which example fits this requirement?\n'+why,code,alt.map(x=>x[0]),why)
   :question('What does this example show?\n'+code,why,alt.map(x=>x[1]),why)
  check.guide=explain(f)
  // The two plausible alternatives are also available as worked examples
  // before the question, only from skills already introduced.
  if(!kit && !check.guide.changes?.length && alt.length){
   check.guide={...check.guide,changes:alt.slice(0,2).map(([sample,effect,title],i)=>
    ['Compare '+(i+1),sample,title+'\n'+effect])}
  }
  check.feedback=Object.fromEntries(alt.slice(0,2).map(([snippet,effect])=>[chooseCode?snippet:effect,
    (chooseCode?'Effect of this choice · '+effect:'That description fits this example · '+snippet)+'\nCheck the requirement again.']))
  check.why=explainChoice(f,check.guide,alt[0])
  tasks.push(check)
 }
 // Small excerpts, commands and diagrams often cannot run on their own.
 // Ask for the decision in context. Use the module's runnable lab where available.
 function review(f) {
  const example=caseFor(f)
  if(example){
   if(!tasks.some(t=>t.prompt===example.prompt))tasks.push(example)
   return
  }
  const [code,why,title]=f
  const related=pool.filter(x=>x[1]!==why&&!sameExample(code,x[0]))
  const prior=tasks.some(t=>t.answer===code)
  if(prior)tasks.push(question('Which requirement does this address?\n'+code,why,related.map(x=>x[1]),why))
  else tasks.push(question('Choose a change for '+title+'.\n'+why,code,related.map(x=>x[0]),why))
  const g=explain(f)
  tasks.at(-1).why=explainChoice(f,g,related[0])
  tasks.at(-1).feedback=Object.fromEntries(related.slice(0,2).map(([snippet,effect])=>[
   prior?effect:snippet,prior?'That description fits this example · '+snippet:'Effect of this change · '+effect]))
  tasks.at(-1).guide=g.trace||g.changes?.length?g:{...g,changes:related.slice(0,2).map(([sample,effect,name],i)=>['Compare '+(i+1),sample,name+'\n'+effect])}
 }
 const runner=(l,trial=false)=>{
  const spec=trial?l.practice:l.test,answer=trial?l.trial:l.answer
  const start=trial?l.example:l.start
  tasks.push({l,spec,answer,start:start.trim()===answer.trim()?'':start,caption:trial?'Replace '+JSON.stringify(l.old)+' with '+JSON.stringify(l.change)+' in the example.':l.goal,why:l.test.hint||l.because,topic:l.title})
 }
 let lead='',example='',meaning='',focus='',mode=kit?'Project workshop':c.base?'Guided practice':'Offline operations lab'
 if(kit){
  const fix=kit.units[j],f=now[0],other=kit.units.slice(0,j).reverse()
  const dep=prev[0]
  lead=kit.goal+' '+(k===0?(fix?fix.lesson:now[0][1]):fix?'Inspect '+kit.file+' at line '+fix.line+'. '+fix.err:'Use this extension to practice a related change. Compare the example with the goal before choosing a change.');focus=fix?kit.file+' · Line '+fix.line:'Extension · '+unit.title
  example=fix?kit.script.split('\n').slice(Math.max(0,fix.line-3),fix.line+1).join('\n'):f[0]
  meaning=f[1]
  const context=fix?{title:fix.topic,idea:fix.lesson,sample:example,trace:"Look at line "+fix.line+" in "+kit.file+".",
   changes:[["See the fault",fix.bad,fix.err]]}:explain(f)
  function fileRepair(start,caption,why) {
   const repair={topic:kit.file,caption,why,answer:kit.script,start,file:kit.file,repair:kit}
   if(ci===55){
    repair.l={lang:'Python'}
    repair.spec={expr:'can_board',rows:[[[5,3,8],true],[[4,5,8],false],[[0,0,8],false],[[1,-1,3],false],[[0,1,1],true],[[2,2,3],false]]}
    repair.topic='Keep can_board(aboard, party, seats). Only positive groups that fit may board. Keep the tests passing.'
   }
   repair.guide=context
   tasks.push(repair)
  }
  function repair(){
   if(!fix){review(f);return}
   const start=kit.script.slice(0,fix.offset)+fix.bad+kit.script.slice(fix.offset+fix.good.length)
   fileRepair(start,'Repair line '+fix.line+' · '+fix.err,fix.lesson)
  }
  const symptom=()=>fix?tasks.push(question('Which expression causes this failure?\n'+fix.err,fix.bad,[fix.good,...other.map(x=>x.bad)],fix.lesson)):match(f,1)
  const compare=()=>fix?tasks.push(question('Which change prevents this failure?\n'+fix.err,fix.good,[fix.bad,...other.map(x=>x.good)],fix.lesson)):match(f,0)
  if(j===0){
   // There is no earlier project module yet. Contrast the working and broken
   // lines here, and only integrate earlier repairs from the second module.
   if(k!==8)([1,2,4,6].includes(k)?symptom:compare)()
   if([2,3,5,6,8,9].includes(k))repair()
   if(k===8)compare()
  }else switch(k){
   case 0: compare();break
   case 1:
    if(fix)tasks.push(question('Which expression needs attention?\n'+fix.err,fix.bad,[fix.good,...other.map(x=>x.bad)],fix.lesson))
    else match(dep,1)
    match(f,0);break
   case 2: symptom();if(fix)repair();else review(f);break
   case 3: compare();repair();break
   case 4:
    if(fix){
     tasks.push(question('The change must prevent this symptom. Which earlier expression would bring it back?\n'+fix.err,fix.bad,[fix.good,...other.map(x=>x.bad)],fix.lesson))
     match(f,1)
    }else{match(dep,2);match(f,0);review(dep)}
    break
   case 5: match(dep,2);review(dep);if(fix)repair();else review(f);break
   case 6: if(fix){symptom();repair()}else{match(dep,0);review(f)};break
   case 7:
    if(fix)tasks.push(question('Which version should survive review?\n'+fix.lesson,fix.good,[fix.bad,dep[0]],'Using '+fix.bad+' causes this problem — '+fix.err+' Check the corrected expression at line '+fix.line+' of '+kit.file+'.'))
    else match(dep,1)
    match(f,1);match(dep,0);break
   case 8: if(fix)repair();else review(f);match(f,1);break
   case 9: if(j===9){
     const starter=kit.units.reduceRight((s,x)=>s.slice(0,x.offset)+x.bad+s.slice(x.offset+x.good.length),kit.script)
     fileRepair(starter,'Repair the '+kit.units.length+' faults in '+kit.file,kit.units.map(x=>'Line '+x.line+' · '+x.lesson).join('\n'))
     for(const idx of [7,8]){const ref=facts(c,idx)[0];match(ref,1);review(ref)}
    }else{match(dep,0);symptom()}
    repair();break
  }
  for(const t of tasks)if(t.choices && !t.guide)t.guide=context
 }else if(r.info){
  const f=[...r.info,r.title]
  focus=kind==='Stress test'?'Boundary check':'New concept'
  example=f[0];meaning=f[1]
  const task=application(ci,p)
  const linked=c.lessons.filter(x=>x.j===j && x.kind==='Existing' && x.p<p)
  const applied=linked[Math.min(linked.length-1, Math.max(0,now.findIndex(x=>x[0]===f[0])))]
  lead=task?(task.introduction||task.why):meaning
  const first=transferCheck(c.id,p,r.title,meaning,question) || (pool.length===1 && opening(c.id,r.title,meaning,question))
  if(first)tasks.push(first)
  else match(f,!task && kind==='Stress test'?0:1)
  if(task) {
   tasks.push(task)
  }else if(c.id!=="cs" && applied && relatedLab(c.base.lessons[applied.old],f)) {
   const lab=c.base.lessons[applied.old]
   runner(lab)
   const linkedTask=tasks.at(-1)
   linkedTask.topic='Review from lesson '+(applied.p+1)+' · '+lab.title+'. '+lab.why
   linkedTask.linked=true
   linkedTask.guide={title:"Review · Lesson "+(applied.p+1)+" · "+lab.title,idea:lab.why,sample:lab.example,trace:lab.because}
  }
  if(incident && k===8)caseStudy(j)
 }else{
  const past=kind==='Recall',from=past?recallUnit(j):j,src=past?facts(c,from):now
  const last=k===9,project=k===7
  const anchors=c.lessons.filter(x=>x.j===from&&x.kind==='Existing').map(x=>c.base.lessons[x.old])
  focus=last?'Module assessment':project?'Build challenge':past?'Recall challenge':'Trace challenge'
  lead=past?'Bring a technique from '+c.units[from].title+' into your next project.':last?'Check the expected behavior, then demonstrate the solution. Watch for this case — '+unit.edge+'.':'Work through the parts of '+unit.title+' in sequence. Each check unlocks the next step.'
  const f=src[project?1:0]
  example=f[0];meaning=f[1]
  if(c.base){
   const l=anchors[last?anchors.length-1:project?1:past?(j<3?1:Math.min(2,anchors.length-1)):0]
   if(k===6){
    tasks.push({...question('Predict the result before editing.\n'+l.example,l.options[0],l.options.slice(1),l.because),
     guide:{title:l.title,idea:l.why,sample:l.example,trace:l.read?.split('|')[0]}})
    runner(l,true)
    if(past){
     const task=tasks.at(-1)
     task.caption='Apply the change to '+l.title+'.'
     task.topic='Start from the example. Change '+JSON.stringify(l.old)+' to '+JSON.stringify(l.change)+' and check the effect. '+l.why
    }
   }else{
    match(f,1)
    if(last)match(now[now.length-1],0)
    if(project){
     // The learner has seen the original. Ask about a changed input before
     // the independent exercise, without revealing its implementation.
     const changed=l.practice?.output
     if(c.id!=='cs' && typeof changed==='string'&&changed.trim()&&l.trial!==l.example&&l.options[0]!==changed){
      const q=question('What will this edited version display?\n'+l.trial,changed,l.options,
       'The change from '+JSON.stringify(l.old)+' to '+JSON.stringify(l.change)+' gives '+JSON.stringify(changed)+'. '+l.because)
      q.guide={title:l.title,idea:l.why,sample:l.example,trace:l.because,
       changes:[['Follow the lines',l.example,l.read.split('|').join('\n')]]}
      q.feedback={[l.options[0]]:'That is the original result. Locate '+JSON.stringify(l.change)+' and follow the value through the edited version.'}
      tasks.push(q)
     }else review(f)
    }
    runner(l)
    if(last&&j===9){match(prev[1],2);review(now[now.length-1])}
   }
  }else{
   if(k===6){
    if(past && j===1){match(src[4],1);caseStudy(from);review(src[5])}
    else if(past && j>=3){match(src[1],1);match(src[3],0);caseStudy(from)}
    else {match(src[0],1);match(src[2],0);review(src[4])}
   }
   if(project){review(now[0]);review(now[2]);tasks.push(operations(c,j))}
   if(last){
    if(j===9)for(const n of [1,4,6,8])caseStudy(n)
    match(now[6],0);match(now[3],1);review(now[1]);review(now[5])
   }
  }
 }
 return {lead,example,meaning,focus,mode,tasks,revision:kind==='Recall'&&c.base?'recall11':''}
}

// Keep the relay and capstone generators scoped to long-form courses.
export const catalogue=[...library,...visualCourses]
export const learnPaths=catalogue.filter(c=>!c.kit)
