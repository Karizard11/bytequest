const assert=require("node:assert/strict"),fs=require("node:fs")
const out=require("esbuild").buildSync({stdin:{contents:"export * from './src/curriculum/catalogue';export * from './teaching'",resolveDir:process.cwd()},bundle:true,platform:'node',write:false}).outputFiles[0].text
const m={exports:{}}
new Function("module","exports","require",out)(m,m.exports,require)
const {library,plan,prepareGuide}=m.exports
let openings=0
const checks=[],stats=[],lessons=[],optional=[],outPath=process.env.BYTEQUEST_OUTPUT
const signature=(c,n)=>JSON.stringify(plan(c.ci,n-1).tasks?.map(t=>[t.prompt,t.caption,t.start,t.answer]))
for(const c of library){
 assert.notEqual(signature(c,17),signature(c,27),c.name)
 if(!c.kit)assert(c.lessons.length>100,c.name)
 let reading=0,thin=0,custom=0,bench=0
 for(const r of c.lessons){
  const model=plan(c.ci,r.p)
  if(r.kind==='Test lab')bench++
  if(r.kind==='Specialist')custom++
  const row=[c.name,r.optional?r.p-c.mainCount+1:r.p+1,r.group,r.studio?.release?'Delivery':r.foundation?.mode||r.kind,r.title,c.kit?'Studio':'Academy',r.kind==='Shared'?library[r.studio.source].name:'',r.creditKey||r.key,r.skill.requires,r.skill.teaches,r.skill.goal,r.skill.refs.map(x=>x.key).join(' / '),r.track!=null?c.design.branches[r.track].name:'']
  if(r.optional){optional.push(row);continue}
  lessons.push(row)
  if(model.anchorIndex!=null)continue
  const tasks=model.tasks
  for(const [index,t] of tasks.entries()){
   if(!c.kit && r.p<10 && t.choices){
    const guide=prepareGuide(c,r,model,index)
    assert.ok(guide?.trace?.trim() || guide?.changes?.length,c.name+' missing worked example in lesson '+(r.p+1))
    openings++
   }
   if(/^What does this example show\?|^Which example fits this requirement\?/.test(t.prompt)){
    reading++
    if(!prepareGuide(c,r,model,index).trace?.trim())thin++
   }
  }
  if(!r.depth&&r.studio&&tasks[1]?.l || model.revision==='page11' || c.id==='cs'&&model.revision==='beacon'){
    checks.push({ci:c.ci,p:r.p,id:c.id,choice:tasks[0].choices.indexOf(tasks[0].answer),answer:tasks[1].answer})
  }
 }
 if(c.id==='cs')assert.equal(reading,0)
 const main=c.lessons.slice(0,c.mainCount)
 stats.push([c.name,c.coreCount,custom,bench,c.mainCount,reading,thin,c.kit?'Studio':'Academy',
  ...['Language lab','Case investigation','Implementation','Final review'].map(kind=>main.filter(r=>r.kind===kind).length),
  c.lessons.length-c.mainCount,c.lessons.filter(r=>r.kind==='Shared').length])
}
for(const c of m.exports.catalogue.filter(c=>c.visual)){
 const programs=c.lessons.filter(r=>r.kind==='Program').length
 stats.push([c.name,c.mainCount,0,0,c.mainCount,0,0,'Academy',c.mainCount-programs,0,programs,0,0,0])
 for(const r of c.lessons){
  const prior=c.lessons[r.p-1]
  lessons.push([c.name,r.p+1,r.group,r.kind,r.title,'Academy','',r.key,prior?.title||c.desc,r.title,r.skill.goal,prior?.key||'',''])
 }
}
function csv(name,rows){
 if(outPath)fs.writeFileSync(outPath+'/'+name+'.csv','\ufeff'+rows.map(row=>row.map(cell=>'"'+String(cell).replaceAll('"','""')+'"').join(',')).join('\r\n'))
}
csv('Course coverage',[['Path','Core','Specialist','Test design','Total','Legacy matching questions','Of those without a separate trace','Library','Subject labs','Case investigations','Implementation','Final review','Optional placements excluded','Of which shared workshops'],...stats])
const headers=['Path','Lesson','Chapter','Type','Title','Library','Workshop source','Credit ID','Prerequisites','Teaches','Objective','Related lesson keys','Specialisation']
csv('Lesson directory',[headers,...lessons])
csv('Optional workshops',[headers,...optional])
if(process.argv.includes('--cases'))fs.writeFileSync('eleven-cases.json',JSON.stringify(checks))
console.log('Opening guided questions with explanations', openings)
console.log('C# and extension code labs',checks.length,'course lessons',m.exports.learnPaths.reduce((a,c)=>a+c.mainCount,0),'legacy questions',stats.reduce((n,a)=>n+a[5],0),'no separate trace',stats.reduce((n,a)=>n+a[6],0))

