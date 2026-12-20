const fs=require('node:fs'),assert=require('node:assert/strict')
const src="export * from './src/curriculum/catalogue';export {prepareGuide} from './teaching';export {restoreVoyage,voyageXP} from './src/state/progress'"
const out=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,platform:'node',write:false}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports','require',out)(m,m.exports,require)
const {library,academyPaths,plan,prepareGuide,cleared,restoreVoyage,voyageXP}=m.exports
const projects=[['Course','Type','Lesson or practice number','Delivery','Parts','Required work','Credit ID']],distinct=new Map()
let old=0,shared=0,added=0,total=0,fields=0
assert.equal(academyPaths.length,65)
for(const c of academyPaths){
 const seen=new Set()
 const length=c.lessons.length
 assert(c.mainCount>100&&length>c.mainCount&&length<1000,c.id)
 assert.equal(c.lessons[c.mainCount-1].kind,'Final review')
 assert(c.lessons.filter(r=>r.studio?.release).length>=3)
 total+=length
 old+=c.originalCount
 for(const r of c.lessons){
  const key=r.creditKey||r.key, label=c.id+' '+(r.p+1)+' '+r.title
  assert(!seen.has(key),label)
  seen.add(key)
  assert.equal(!!r.optional,r.p>=c.mainCount,label)
  if(!r.depth){assert(r.p<c.originalCount);continue}
  const model=plan(c.ci,r.p), work=model.tasks
  assert(work.length>0,label)
  if(r.kind==='Shared'){
   shared++
   const source=library[r.studio.source],origin=source.lessons[r.studio.original]
   assert(origin&&!origin.depth&&source!==c)
   const v=restoreVoyage()
   v.wins[origin.key]=true
   assert(cleared({marks:{[origin.key]:7}},v,r),label)
   const rev=restoreVoyage({wins:{[key]:true}})
   assert(!cleared({marks:{}},rev,origin),label)
  }else{
   added++
   const signature=JSON.stringify(work.map(t=>[t.caption,t.start,t.answer,t.source,t.topic,t.prompt,t.spec?.rows]))
   if(distinct.has(key))assert.equal(distinct.get(key),signature,label)
   distinct.set(key,signature)
  }
  const route='study26/'+c.ci+'/'+r.p,draft=r.key+'_s0'
  const v=restoreVoyage({links:[route],wins:{[key]:true},drafts:{[draft]:'trial'}})
  assert.equal(v.links[0],route)
  assert.equal(v.drafts[draft],'trial')
  assert(cleared({marks:{}},v,r),label)
  assert.equal(voyageXP({voyage:v}),10)
  for(const [i,t] of work.entries()){
   const g=prepareGuide(c,r,model,i)
   assert(g?.title&&g.idea&&g.sample&&(g.trace||g.changes?.length),label)
   if(t.choices)assert(t.choices.includes(t.answer)&&t.choices.length>=2,label)
   if(t.field){
    fields++
    assert(t.evaluate(t.answer).ok,label)
    assert(!t.evaluate(t.start).ok&&!t.evaluate('abc').ok,label)
    assert(t.evaluate(t.answer.replace(/ /g,', ')).ok,label)
    if(t.caption==='Design a test pair'||t.columns===3&&!t.start){
     const lines=t.answer.split('\n')
     assert(t.evaluate(lines.reverse().join('\n')).ok,label)
     assert(!t.evaluate(lines.map(()=>lines[0]).join('\n')).ok,label)
    }
   }
  }
  if(r.studio.release)projects.push([c.name,r.optional?'Optional':'Course',r.p+1-(r.optional?c.mainCount:0),r.title,work.length,work.map(t=>t.caption||t.prompt.split('\n')[0]).join(' / '),key])
 }
}
assert.equal(old,7150)
assert.equal(total,old+shared+added)
if(process.env.BYTEQUEST_OUTPUT)fs.writeFileSync(process.env.BYTEQUEST_OUTPUT+'/Advanced projects.csv','\ufeff'+projects.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n'))
if(process.argv.includes('--cases')){
 const py=library[0]
 const cases=[py.originalCount,py.originalCount+12,py.lessons.find(r=>r.kind==='Applied lab').p,py.lessons.find(r=>r.optional&&r.studio?.release).p,py.lessons.find(r=>r.kind==="Shared").p,py.mainCount-1]
 fs.writeFileSync('depth-cases.json',JSON.stringify(cases.map(p=>({p,j:py.lessons[p].j,steps:plan(0,p).tasks.map(t=>({choice:t.choices?.indexOf(t.answer),answer:t.answer}))}))))
}
console.log({old,added,distinctCredits:distinct.size,shared,total,deliveries:projects.length-1,fields})
