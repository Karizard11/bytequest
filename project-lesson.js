import {gates,projectFor} from './project-briefs'
import {cases} from './src/curriculum/chapter-cases'
const tidy=s=>String(s??'').replace(/~([^~\n]+)~/g,'$1').replace(/\.{2}$/,'.')
// A second, ungraded view into each subject. Only use material already
// introduced in this chapter or during a preceding chapter.
export function demonstration(c,r){
 if(r.foundation){
  const {guide,task}=r.foundation
  return [r.title,guide.idea,['Example',guide.sample,guide.trace],['Your task',task.topic,task.hint]]
 }
 if(r.depth||r.portfolio){
  const model=r.studio.make((prompt,answer,choices,why)=>({prompt,answer,choices,why}))
  const a=model.tasks[0].guide
  if(a?.changes?.length)return [a.title,a.idea,['Original',a.sample,a.trace||a.idea],a.changes[0]]
  return [r.title,model.lead,['Brief',model.example,model.meaning],['Goal',model.tasks.at(-1).caption||model.focus,model.tasks.at(-1).why||model.meaning]]
 }
 const j=Math.min(9,r.j)
 if(c.kit){
  const k=c.kit,fix=k.units[j]
  if(fix){
   const excerpt=s=>s.split('\n').slice(Math.max(0,fix.line-2),fix.line+1).join('\n')
   const broken=k.script.slice(0,fix.offset)+fix.bad+k.script.slice(fix.offset+fix.good.length)
   return [fix.topic,'Trace the problem in '+k.file+' at line '+fix.line+'.',
    ['Fault',excerpt(broken),fix.err],['Repair',excerpt(k.script),fix.lesson]]
  }
  const previous=c.units[j-1],previousFix=k.units[j-1]
  const [a,b]=previousFix?[previousFix.good,previousFix.lesson]:previous.extra[0]
  const [x,y]=c.units[j].extra[0]
  return [c.units[j].title,k.goal,['Earlier step',a,b],['New step',x,y]]
 }
 if(c.ai){
  const unit=c.units[j],active=Math.min(2,r.k)
  if(r.k>=3)return [unit.title,unit.prompt,['Risky choice',unit.bad,unit.why],['Better choice',unit.good,unit.why]]
  const [term,meaning,example]=unit.facts[active]
  return [term,'Read the example and try to explain the rule in your own words.',['Example',example,term],['Why',example,meaning]]
 }
 if(!c.base){
  const unit=c.units[j]
  if(r.k>=7||r.j>9){
   const [prompt,good,bad,,why]=cases[c.ci-49][j]
   return [unit.title,prompt,['First attempt',bad,'What would go wrong with this choice?'],['Review',good,why]]
  }
  const pair=unit.items[r.k]?.[3]||unit.items[0][3],last=unit.items[Math.max(0,r.k-1)]?.[3]||pair
  return [unit.title,'Try to explain the effect before you reveal it.',['Example',last[0],r.k?last[1]:'What does this tell you?'],['Effect',pair[0],pair[1]]]
 }
 if(c.id==="js"&&j>=5)return demonstration(c,c.lessons[j*10+8])
 const available=c.lessons.filter(x=>x.kind==='Existing'&&x.p<=r.p&&x.j===j)
 const row=available.find(x=>x.p===r.p)||available[Math.max(0,r.k-3)%available.length]
 const l=c.base.lessons[row?.old]
 if(!l){
  const [before,after,why]={
   db:['One ticket with a changing flight name','flights(id, name)\ntickets(id, flight_id)','Give each flight a number. Both tickets can point to flight 7. When its name changes, edit one flight record.'],
   data:['Bay, 09:00, 3','Bay, 09:00, 3\nBay, 10:00, 5','Each row describes one reading at one time. A new time adds a row so the previous reading survives.'],
   objjava:['private int cents;','private int cents = 50;','The field starts at 50 cents. Code outside this class cannot assign it directly. A method in the class can check a deposit before adding it.']
  }[c.id]
  return [r.title,r.info[1],['Example',before,r.info[1]],['Apply it',after,why]]
 }
 const changed=l.practice.output
 const outcome=changed!==undefined?'Result · '+String(changed):l.practice.hint
 return [l.title,l.why,['Original',l.example,l.because],['Change one thing',l.trial,'Change '+JSON.stringify(l.old)+' to '+JSON.stringify(l.change)+'. '+(outcome||l.read.split('|').at(-1))]]
}
export function connectLesson(parent,c,r){
 const n=Math.min(4,Math.floor(r.p/20))
 const project=projectFor(c)
 const [task,experiment]=project.sprints[n]
 const box=document.createElement('details')
 box.className='projectWhy11'
 const node=(kind,text,where=box)=>{
  const x=document.createElement(kind)
  x.textContent=tidy(text)
  where.append(x)
  return x
 }
 node('summary','Worked example & project')
 parent.append(box)
 box.addEventListener('toggle',()=>{
  if(!box.open||box.children.length>1)return
  const example=demonstration(c,r)
  if(example){
   const [title,intro,...variations]=example
   node('b',title)
   node('p',intro)
   const controls=node('div','')
   const sample=node('pre','')
   const why=node('p','')
   why.setAttribute('aria-live','polite')
   function select(index){
    const [,code,desc]=variations[index]
    sample.textContent=tidy(code)
    why.textContent=tidy(desc)
    Array.from(controls.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
   }
   variations.forEach(([name],i)=>{
    const b=node('button',name,controls)
    b.type='button';b.className='subtle'
    b.onclick=()=>select(i)
   })
   select(0)
  }
  node('b',project.title+' · '+(r.p<100?'After lesson '+(gates[n]+1):'Extend your final build'))
  node('p',task)
  node('p','Try it · '+experiment)
 })
}

