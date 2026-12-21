import {releaseGate} from './final-lab'
import {routes,coding} from './depth-map'
import {packs} from './field-cases'
import {fieldLessons,fieldRelease} from './field-engine'
import {nativeUnits} from './native-units'
import {seed} from './sqlcourse'

function practical(l,ask,source){
 const title=l.title
 const guide={title,idea:l.why,sample:l.example,trace:l.read.split('|').filter(Boolean).join(' '),
  changes:[['Try a variation',l.trial,'Change '+JSON.stringify(l.old)+' to '+JSON.stringify(l.change)+'. '+(l.practice.output==null?l.practice.hint:'Output · '+l.practice.output)]]}
 const q=ask('Predict the result in the original example.\n'+l.example,String(l.options[0]),l.options.slice(1).map(String),l.because)
 q.guide=guide
 const task={title,l,guide,spec:l.test,caption:l.goal,start:l.start.trim()===l.answer.trim()?'':l.start,answer:l.answer,topic:l.title,why:l.test.hint||l.because}
 if(l.fixture)task.context=['Supplied page',l.fixture]
 if(l.lang==='SQL')task.context=['Starting tables',seed]
 if(l.test.tests)task.topic=l.test.tests.map(t=>t.label).join(' · ')
 return {mode:source.name+' practicum',lead:l.why,focus:title,example:l.example,meaning:l.because,tasks:[q,task]}
}
function select(source,r){
 if(source.base)return r.kind==='Existing'
 if(source.ai)return r.k===4||r.k===8
 if(source.kit)return r.k===(source.kit.units[r.j]?3:1)
 return r.k===7||r.k===8
}
function shared(source,r,plan){
 const id='shared_'+source.ci+'_'+r.p
 return {id,source:source.ci,original:r.p,creditKey:'elective_'+source.ci+'_'+r.p,
  title:source.name+' · '+r.title,make:ask=>{
   if(source.base)return practical(source.base.lessons[r.old],ask,source)
   const m=plan(source.ci,r.p)
   const kit=source.kit
   if(kit&&!kit.units[r.j]){
    const unit=source.units[r.j], [code,goal]=unit.extra[0]
    const previous=source.units[r.j-1].extra?.[0] || [kit.units.at(-1).good,kit.units.at(-1).lesson]
    const guide={title:unit.title,idea:kit.goal,sample:code,trace:goal,excerpt:true,changes:[['Previous step',...previous]]}
    const q=ask('A teammate proposes the following change. What should you verify?\n'+code,goal,[previous[1]],goal+' Compare this to the earlier step. '+previous[1])
    return {mode:'Review a change',lead:kit.goal,focus:unit.title,example:code,meaning:goal,tasks:[{...q,guide}]}
   }
   if(!source.ai&&!kit){
    const unit=source.units[r.j]
    const tasks=r.k===8?m.tasks.slice(-1):m.tasks
    const entries=unit.items.filter(x=>x[3]).map(x=>x[3])
    for(const t of tasks){
     const g=t.guide
     t.guide={...g,trace:g.trace||unit.title+'\n'+entries.filter(x=>x[0]!==g.sample).slice(0,2).map(x=>x.join('  ')).join('\n')}
    }
    return {...m,mode:m.mode==='Debug'?'Debug':'Operational decision',tasks}
   }
   let guide
   for(const task of m.tasks){
    guide=task.guide||guide
    if(!task.guide)task.guide=guide
   }
   return {...m,mode:source.name+' · '+m.mode}
  }}
}
// Existing lesson positions never move. Shared placements have unique route
// identifiers and point back to the original progress or practicum record.
export function addDepth(library,plan,targets=library,core=c=>c.lessons.slice(0,c.coreCount)){
 const byId=new Map(library.map(c=>[c.id,c]))
 for(const c of targets){
  c.originalCount=c.lessons.length
  if(c.kit)continue
  function append(title,items,kind,from){
   if(!items.length)return
   const j=c.units.length
   c.units.push({title,items:[],depth:true,kind,from})
   items.forEach((studio,k)=>{
    c.lessons.push({studio,title:studio.title,kind,p:c.lessons.length,j,k,group:title,key:'more_'+c.ci+'_'+studio.id,depth:true,creditKey:studio.creditKey})
   })
  }
  for(const block of nativeUnits(c.id)){
   for(const item of block.items)if(item.id.startsWith('analytics_'))item.creditKey='lab_'+item.id
   append(block.title,block.items,'Language lab')
  }
  const route=routes[c.id].split(' ')
  const newModules=route.filter(s=>packs[s])
  newModules.forEach((tag,n)=>{
   const chapter=packs[tag]
   const language=coding[c.id]
   const items=fieldLessons(tag,language)
   items.push(fieldRelease(tag,language,n))
   for(const item of items){
    const format=item.id.endsWith('t')&&!item.release?'diagnosis':language||'report'
    item.creditKey='lab_'+format+'_'+item.id+(item.release?'_'+Math.min(n+2,4):'')
   }
   append(chapter.title,items,'Applied lab')
  })
  for(const spec of route.filter(s=>!packs[s])){
   const source=byId.get(spec.startsWith('#')?'studio'+spec.slice(1):spec.slice(1))
   if(!source||source===c)throw Error('Invalid course link '+spec+' in '+c.id)
   const chosen=core(source).filter(r=>select(source,r))
   for(let j=0;j<10;j+=source.kit?10:5){
    const block=chosen.filter(r=>r.j>=j&&r.j<j+(source.kit?10:5))
    const label=source.kit?' · Case study':j?' · Integration':' · Foundations'
    append(source.name+label,block.map(r=>shared(source,r,plan)),'Shared',source.ci)
   }
  }
  append('Final review',[releaseGate(c.id,coding[c.id])],'Final review')
 }
}
