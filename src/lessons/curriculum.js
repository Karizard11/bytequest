import {teachApplied} from "../../applied-teaching"
import {teachAcademy,missionGoal} from "../../academy-teaching"
import {missionExamples} from "../../mission-examples"
import {javascriptProjects} from "../../javascript-projects"
import {addBasicsRecall} from "../../basics-recall"
import {installSeries} from "../../series-course"
import {installDesign} from "../../design-course"
import {installPythonProjects} from "../../python-projects"
import {installBatch} from '../../workshop-batch'
import {installField} from '../../field-course'
import {installOperations} from '../../ops-course'
import {installGit} from '../../git-course'
import {installLinux} from '../../linux-course'
import {plans} from '../curriculum/blueprints'
import {extensions} from '../curriculum/extensions'
import {projectFor} from '../../project-briefs'

const tidy=x=>String(x||'').replace(/~([^~\n]+)~/g,'$1').replace(/\s+/g,' ').trim()
const short=x=>tidy(x).split(/(?<=[.!?])\s(?=[A-Z])/)[0]
// Test labs ask for a pair of tests that expose a version stuck at one value.
// Read that value and the contract so the goal and lesson text name them.
function testLab(model){
 const t=model.tasks?.find(t=>t.choices&&/expose a version stuck at /.test(t.prompt||''))
 if(!t)return null
 const [head,...rest]=String(t.prompt).split('\n')
 const value=head.replace(/^.*stuck at /,'').replace(/\.$/,'')
 const name=rest.join(' ').match(/(?:Implement|Create) ~([\w.$]+)~/)?.[1]
 const contract=short(rest.join(' ').replace(/^(?:Implement|Create) ~[\w.$]+~\.\s*/,''))
 return {value,name,contract}
}
function planTeaches(model){
 const lab=testLab(model)
 if(lab)return (lab.contract?lab.contract+' ':'')+'A useful pair of tests fails on a version that always returns '+lab.value+'.'
 const why=model.tasks?.find(t=>t.choices&&t.why)?.why
 return why?short(why):''
}
const optional=r=>r.kind==='Shared'||r.kind==='Applied lab'||r.studio?.id?.startsWith('analytics_')&&r.creditKey

// Describe the evidence a learner can produce. Keep the authored missions intact.
function objective(c,r,u,plan){
 const unit='“'+u.title+'”'
 const fix=c.kit?.units[r.j]
 if(fix){
  const place=c.kit.file+' at line '+fix.line
  const action={
   Orient:'explain the purpose of the working expression in ',
   Inspect:'identify which expression causes the failure in ',
   Predict:'predict what breaks if you change ',
   'Studio anchor':'repair the incorrect expression in ',
   Test:'identify a change that would bring back the bug in ',
   Integrate:'combine an earlier fix with the repair in ',
   Debug:'locate and correct the fault in ',
   Compare:'compare the working and broken expressions in ',
   Transfer:'restore the intended behaviour in ',
   Checkpoint:'check the repair against the reported failure in ',
   Capstone:'combine earlier repairs and verify the final change in '
  }[r.kind]
  return 'You can '+action+place+'.'
 }
 if(r.kind==='Stress test')return 'You can check how '+unit+' behaves in this case — '+u.edge+'.'
 if(r.kind==='Recall' && !c.ai)return 'You can use a technique from “'+c.units[r.j<3?Math.max(0,r.j-1):r.j-3].title+'” to solve a new task in '+unit+'.'
 if(r.kind==='Trace')return 'Predict the first line of output for '+unit+'. Change one starting number and check your prediction.'
 if(r.kind==='Build')return 'You can combine the chapter examples into a working solution for '+unit+' and check its result.'
 if(c.ai && u.facts && r.k<3)return 'You can recognise '+u.facts[r.k][0]+' in a new example and explain its role in '+unit+'.'
 if(r.info && r.info[0].length<85)return 'You can explain what “'+r.info[0]+'” does and when to use it in '+unit+'.'
 const model=plan(c.ci,r.p)
 const lab=testLab(model)
 if(lab){
  const goal='Choose two tests that would catch '+(lab.name?'a '+lab.name+'() that':'a version that')+' always returns '+lab.value+'.'
  const full=lab.contract?goal+' The rule: '+lab.contract.replace(/[.]?$/,'.'):goal
  return full.length<=200?full:goal
 }
 const practical=model.tasks.find(t=>!t.choices && !t.linked)
 if(practical?.caption){
  const task=tidy(practical.caption)
  if(/^(Return|Print|Write|Fix|Repair|Build|Create|Use|Find|Implement|Check|Choose|Test|Compare|Calculate|Display|Complete|Count|Read|Add)\b/.test(task))
   return 'You can '+task[0].toLowerCase()+task.slice(1)
  if(task.split(' ').length>=4)return /[.!?]$/.test(task)?task:task+'.'
  if(/^Trace the example\b/.test(task))return 'Trace the example in “'+r.title+'” and predict exactly what it shows.'
  return task.replace(/[.]$/,'')+' in “'+r.title+'”.'
 }
 const step=model.tasks[0]
 const sample=step.guide?.sample
 const objectives={
  "Read a file before it closes":"Decide which lines must run while the file is open and what you can still use after it closes.",
  "Wrap a function with a decorator":"Trace the extra work a wrapper does before and after calling the original function.",
  "Test design · Generator expressions":"Choose a test that checks when a generator produces its next value.",
  "Test design · Project · Reading report":"Choose a test that would catch a wrong total in a report of readings.",
  "Give a form a usable label":"Match a label to the input it names and check what happens when you click the label.",
  "Let the browser submit a form":"Identify the names and values the browser sends when you submit the form.",
  "Fit a card inside its column":"Calculate how padding and borders affect the space a card takes up.",
  "Choose grid tracks that can shrink":"Choose a column rule that lets long content fit a narrow screen.",
  "Count unmatched rows correctly":"Count matches while keeping rows that have no partner in the other table.",
  "Find groups after aggregation":"Use HAVING to keep only groups that meet the required total.",
  "Record a delivery":"Trace which values change when a delivery is recorded.",
  "Trace the first version of Rover launch log":"Follow each calculation and check the order of the lines in the launch log."
 }
 if(Object.hasOwn(objectives,r.title))return objectives[r.title]
 const focus=sample && sample.length<=70 && !sample.includes('\n') ? '“'+sample+'”' : 'the example in “'+(step.guide?.title||r.title)+'”'
 if(r.kind==='Checkpoint'||r.kind==='Capstone')return 'You can justify a decision about '+focus+' and verify the result in '+unit+'.'
 return 'Change one input in '+focus+' and predict which part of the result will change.'
}

// Compile one index for search, saves, the phone chapter chooser and the audit.
// The initial 100 positions stay stable. Only the optional material and the
// sign-off move. Positions are transport addresses, progress lives on keys.
export function organise(library,plan,targets=library){
 const byId=new Map(library.map(c=>[c.id,c]))
 for(const c of targets){
  if(c.kit){c.mainCount=c.lessons.length;installSeries(c);continue}
  const design=plans.get(c.id)
  c.design=design
  design.entry.forEach(ref=>{ref.ci=byId.get(ref.course)?.ci})
  const groups=c.units.map(unit=>[unit,[]])
  for(const row of c.lessons)groups[row.j][1].push(row)
  const main=[],extras=[]
  let last
  for(const g of groups){
   if(!g[1].length)continue
   const r=g[1][0]
   if(r.kind==='Final review'){last=g;continue}
   // Analytical SQL is a SQL course unit. Its DB cross-list is optional.
   const extra=optional(r)&&!(c.id==='sql'&&r.kind==='Language lab')
   ;(extra?extras:main).push(g)
  }
  c.extensionStart=main.reduce((n,g)=>n+g[1].length,0)
  for(const unit of extensions(c)){
   if(!unit.items.length)continue
   main.push([{title:unit.title,kind:unit.kind,items:[],depth:true,track:unit.track},
    unit.items.map((studio,k)=>({studio,title:studio.title,key:'advanced13_'+c.ci+'_'+studio.id,group:unit.title,kind:unit.kind,k,depth:true,track:unit.track}))])
  }
  c.units=[];c.lessons=[]
  function attach([unit,list],extra=false){
   const j=c.units.length
   c.units.push({...unit,optional:extra})
   for(const r of list){
    r.p=c.lessons.length;r.j=j;r.optional=extra
    c.lessons.push(r)
   }
  }
  main.forEach(g=>attach(g))
  attach(last)
  c.mainCount=c.lessons.length
  extras.forEach(g=>attach(g,true))
  if(c.id==='linux')installLinux(c)
  if(c.id==='gitops101')installGit(c)
  installOperations(c)
  installField(c)
  installBatch(c)
  if(c.id==='py')installPythonProjects(c)
  installDesign(c)
  installSeries(c)
  addBasicsRecall(c)
  if(c.id==="js")javascriptProjects(c)
  teachAcademy(c)
  teachApplied(c)
 }
 // Share one context per course. Only build the prerequisite graph and
 // teaching copy when a player, search or an audit requests them.
 for(const c of targets){
  const context={library,plan,c,starts:[]}
  for(const r of c.lessons){
   if(/^[a-z]/.test(r.title)&&!/^[\w.]+\(|^(?:git|npm|cd|ls|echo|grep|cat|pwd|mkdir|cp|rm|for|if|while|const|let|def)\b/.test(r.title))
    r.title=r.title[0].toUpperCase()+r.title.slice(1)
   if(r.kind==='Existing' && c.base?.lessons[r.old]){
    c.base.lessons[r.old].missionExample=missionExamples[c.id]?.[r.p+1]
   }
   context.starts[r.j]??=r.p
   r.skill=new LessonSkill(context,r)
  }
  if(c.design){
   const p=projectFor(c)
   c.design.branches.forEach((b,index)=>{
    b.index=index
    // Branch cards are opened from the course plan. Defer the per-chapter
    // lesson searches and teaching text until that plan is actually viewed.
    let milestones
    Object.defineProperty(b,"milestones",{enumerable:true,configurable:true,get(){
     return milestones??=b.chapters.map((j,i)=>({
      at:j*10+9,
      title:c.units[j].title,
      concept:c.lessons[j*10].skill.teaches,
      lab:c.lessons.find(r=>r.track===index&&r.studio?.chapter===i)?.p
     }))
    }})
    b.base=p.title
   })
  }
 }
}

class LessonSkill {
 #context
 #row
 #refs
 #goal
 #teaches
 constructor(context,row){
  this.#context=context
  this.#row=row
 }
 get refs(){return this.#refs??=prerequisites(this.#context,this.#row)}
 get requires(){return this.refs.map(x=>x.title).join(' · ')||this.#context.c.prior}
 get teaches(){return this.#teaches??=teachingPoint(this.#context,this.#row)}
 get goal(){return this.#goal??=lessonGoal(this.#context,this.#row)}
 toJSON(){
  const {refs,requires,teaches,goal}=this
  return {refs,requires,teaches,goal}
 }
}

function prerequisites({library,c,starts},r){
 const refs=[]
 const link=(course,p,reason)=>{
  const prev=course.lessons[p]
  if(!prev||prev===r||refs.some(x=>x.key===prev.key))return
  refs.push({ci:course.ci,p,key:prev.key,title:prev.title,reason})
 }
 if(r.portfolio){
  link(c,r.p-1,"Previous project step")
 }else if(r.foundation){
  for(const n of r.foundation.requires)link(c,n-1,'Practise this skill')
 }else if(r.kind==='Shared'){
  const from=library[r.studio.source]
  link(from,r.studio.original,'Source lesson')
 }else if(!r.p){
  for(const entry of c.design?.entry||[])link(library[entry.ci],entry.p,'Starting skill')
 }else if(r.kind==='Final review'){
  link(c,99,'Course handoff')
  for(const b of [0,1]){
   const last=c.lessons.findLast(x=>x.p<r.p&&x.track===b)
   if(last)link(c,last.p,'Optional practice')
  }
 }else if(r.depth&&r.k===0){
  if(r.track!=null){
   const chapter=c.design.branches[r.track].chapters[r.studio.chapter??0]
   link(c,chapter*10+9,'Foundation')
   link(c,99,'Before advanced work')
  }else{
   link(c,99,'Foundation')
  }
 }else if(r.k===0){
  link(c,r.p-1,'Previous chapter')
 }else{
  const begin=starts[r.j]
  if(!r.depth&&r.k>=6){
   const learned=c.lessons.slice(begin,r.p).filter(x=>x.kind==='Existing'||x.info||c.ai&&x.k<3)
   for(const prev of learned)link(c,prev.p,'Used in this task')
   if(r.kind==='Recall')link(c,Math.max(0,r.j-(r.j<3?1:3))*10,'Earlier example')
  }
  if(!refs.length)link(c,r.p-1,'Previous skill')
  if(r.studio?.release)link(c,begin,'Project brief')
 }
 return refs
}

function teachingPoint({c,plan},r){
 const u=c.units[r.j],l=c.base?.lessons[r.old]
 let teaches=r.foundation?.guide.idea||short(l?.why||r.info?.[1]||r.studio?.objective)
 if(c.ai&&!r.studio&&u.facts?.[r.k])teaches=u.facts[r.k][1]
 if(c.kit&&!r.foundation)teaches=c.kit.units[r.j]?.lesson||u.extra?.[0]?.[1]
 if(teaches)return tidy(teaches)
 if(r.depth){
  const model=r.studio.make((prompt,answer,choices,why)=>({prompt,answer,choices,why}))
  teaches=short(model.tasks[0].guide?.idea||model.lead||model.meaning)
 }else{
  teaches=planTeaches(plan(c.ci,r.p))
 }
 if(teaches)return teaches
 const verbs={Checkpoint:'Defend a decision and check an edge case in',Recall:'Recall an earlier skill and apply it to',Build:'Combine the chapter skills to build',Trace:'Predict the change in'}
 return tidy((verbs[r.kind]||'Apply the worked example to')+' '+u.title+'.')
}

function lessonGoal({c,plan},r){
 const u=c.units[r.j],l=c.base?.lessons[r.old]
  return tidy(r.foundation?.goal||r.foundation?.task.topic||
  (c.id==='py'&&r.p===1?'Repair an unquoted greeting and explain how quotes change its meaning.':
   c.id==='py'&&r.p===5?'Name a crew count and use it to calculate a new total.':null)||(r.kind==="Existing"&&missionGoal(c.id,r.p+1))||l?.goal||r.studio?.goal||objective(c,r,u,plan))
}

export const lessonLabel=(c,p)=>p>=c.mainCount?'Practice '+(p-c.mainCount+1)+' / '+(c.lessons.length-c.mainCount):'Lesson '+(p+1)+' / '+c.mainCount

