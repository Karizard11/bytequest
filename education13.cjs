// Account separately for content, optional placements and project evidence.
const assert=require('node:assert/strict'),fs=require('node:fs')
const src="export * from './src/curriculum/catalogue';export {prepareGuide} from './teaching';export {migrateRoutes} from './src/state/migrations'"
const bundle=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()},platform:'node',bundle:true,write:false}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports','require',bundle)(m,m.exports,require)
const {library,academyPaths,plan,prepareGuide,migrateRoutes}=m.exports
const rows=[['Course','Course lessons','Begin here','Outcome','Teaching risk and sequence','First prerequisites','Chapters in order','Lessons with implementation or editable lab','Choice-only lessons','Optional practice excluded','Specialisations']]
const paths=[['Course','Specialisation','Brief','Change request','Stage','Skill','Checkpoint lesson','Additional practical lessons']]
const cases=[],seen=new Set(),visiting=new Set(),goals=new Set()
function visit(c,r){
 if(seen.has(r))return
 assert(!visiting.has(r),'Cycle '+c.id+' '+r.p)
 visiting.add(r)
 const skill=r.skill
 assert(skill.requires&&skill.teaches&&skill.goal,c.id+' '+r.p)
 for(const ref of skill.refs){
  const course=library[ref.ci],other=course.lessons[ref.p]
  assert.equal(other.key,ref.key)
  assert(c!==course||ref.p<r.p)
  assert(r.optional||!other.optional)
  visit(course,other)
 }
 visiting.delete(r)
 seen.add(r)
}
let lessons=0,tests=0,choices=0,authors=0,review=0
assert.equal(academyPaths.length,65)
for(const c of academyPaths){
 const d=c.design
 assert(d.primer&&d.watch&&d.goal&&!goals.has(d.goal),c.id)
 goals.add(d.goal)
 const primary=c.lessons.slice(0,c.mainCount)
 let writing=0,choice=0
 const keys=new Set(),signatures=new Set()
 for(const r of c.lessons){
  const label=c.id+' '+(r.p+1)
  visit(c,r)
  assert(!keys.has(r.key),label)
  keys.add(r.key)
  if(r.optional)continue
  assert(!['Shared','Applied lab'].includes(r.kind))
  lessons++
  const model=plan(c.ci,r.p)
  if(model.anchorIndex!=null){
   const l=c.base.lessons[model.anchorIndex]
   assert(l.why&&l.read&&l.example&&l.because&&l.goal,label)
   writing++
   continue
  }
  const signature=JSON.stringify(model.tasks.map(t=>[t.prompt||t.caption,t.start,t.source,t.answer]))
  assert(!signatures.has(signature),label+' repeated task set')
  signatures.add(signature)
  if(model.tasks.every(t=>t.choices))choice++
  else writing++
  for(const [i,t] of model.tasks.entries()){
   const g=prepareGuide(c,r,model,i)
   assert(g&&g.title&&g.idea&&g.sample,label+' step '+i)
   assert(g.trace||g.changes?.length,label+' needs a walkthrough')
   if(t.choices){
    choices++
    assert(t.choices.includes(t.answer)&&t.choices.length>1,label)
   }
   if(r.kind==='Case investigation'&&t.lab){
    assert(t.evaluate(t.answer).ok,label)
    assert(t.evaluate(t.answer.split('\n').reverse().join('\n')).ok,label)
    assert(!t.evaluate(t.answer.split('\n')[0]).ok,label)
    assert(!t.evaluate('1 0 1 0\n1 0 1 0').ok,label)
    tests++
   }
   if(t.runbook){
    const [a,b,c,d]=t.answer.split(' ')
    assert(t.evaluate(t.answer).ok&&t.evaluate([c,a,b,d].join(',')).ok&&t.evaluate([a,c,b,d].join('')).ok)
    for(const bad of [[b,a,c,d],[c,d,a,b],[a,b,d,c],[a,b,b,d],[a,b,c]])assert(!t.evaluate(bad.join(' ')).ok)
   }
   if(t.project13){
    assert(t.spec.rows.length>=5,label)
    if(new Set(t.spec.rows.map(row=>JSON.stringify(row[1]))).size===1)throw Error('Constant examples '+label+' '+r.title)
    authors++
   }
  }
 }
 assert.equal(choice+writing,c.mainCount)
 review+=choice
 assert.equal(d.branches.length,2)
 rows.push([c.name,c.mainCount,d.primer,d.goal,d.watch,primary[0].skill.requires,c.units.filter(u=>!u.optional).map(u=>u.title).join(' / '),writing,choice,c.lessons.length-c.mainCount,d.branches.map(b=>b.name).join(' / ')])
 for(const b of d.branches){
  assert(b.brief&&b.incident&&b.milestones.length===5,c.id)
  assert.equal(new Set(b.chapters).size,5)
  let count=0
  for(const [i,ms] of b.milestones.entries()){
   const more=primary.filter(r=>r.track===b.index&&r.studio.chapter===i&&r.studio.practical)
   count+=more.length
   paths.push([c.name,b.name,b.brief,b.incident,i+1,ms.title,ms.at+1,more.map(r=>r.p+1).join(' / ')])
  }
  assert(count>0,c.id)
 }
 const last=c.extensionStart+c.lessons.length-c.mainCount
 const first=c.extensionStart
 const oldPractice='study26/'+c.ci+'/'+first
 const v={notes:{['recent26_'+c.ci]:last+1},links:['study26/'+c.ci+'/'+last,oldPractice]}
 migrateRoutes(v,library)
 migrateRoutes(v,library)
 assert.equal(v.notes['recent26_'+c.ci],c.mainCount)
 assert.equal(v.links[0],'study26/'+c.ci+'/'+(c.mainCount-1))
 assert.equal(v.links[1],'study26/'+c.ci+'/'+c.mainCount)
 if(['py','js','cs','rust','linux'].includes(c.id)){
  const targets=c.id==='py'?[9,132,133,142,151,c.mainCount-1,c.mainCount]:c.id==='linux'?[7]:[primary.find(r=>r.kind==='Implementation'||c.id==='rust'&&r.kind==='Case investigation').p]
  for(const p of targets){
   const r=c.lessons[p]
   cases.push({id:c.id,ci:c.ci,p,j:r.j,count:c.mainCount,steps:plan(c.ci,p).tasks.map(t=>({choice:t.choices?.indexOf(t.answer),answer:t.answer}))})
  }
 }
}
assert.equal(paths.length,651)
for(const c of m.exports.catalogue.filter(c=>c.visual)){
 rows.push([c.name,c.mainCount,c.desc,c.project,'Try a worked example before changing inputs.',c.units[0].summary,c.units.map(u=>u.title).join(' / '),c.mainCount,0,0,0])
}
const output=process.env.BYTEQUEST_OUTPUT
if(output)for(const [name,data] of [['Curriculum review',rows],['Specialisation projects',paths]]){
 fs.writeFileSync(output+'/'+name+'.csv','\ufeff'+data.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\r\n'))
}
if(process.argv.includes('--cases'))fs.writeFileSync('education-cases.json',JSON.stringify(cases))
console.log({lessons,choices,choiceOnlyLessons:review,regressionLabs:tests,implementationLabs:authors,projectStages:paths.length-1,prerequisiteNodes:seen.size})
