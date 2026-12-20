const fs=require('node:fs'),{buildSync}=require('esbuild'),assert=require('node:assert/strict')
const m={exports:{}}
const entry="export * from './project-lesson'; export * from './src/curriculum/catalogue'; export * from './project-briefs'; export * from './project-checks'; export {restoreVoyage,voyageXP} from './src/state/progress'"
const bundle=buildSync({stdin:{contents:entry,resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text
new Function('module','exports','require',bundle)(m,m.exports,require)
const {library,projectFor,projectKey,projectChecks,gates,trialResult,restoreVoyage,voyageXP}=m.exports
const directory=[['Library','Course','Project','Build','After lesson','Prerequisite chapters','New assignment','Trial','Practical checks','Review records','XP']]
const keys=new Set(),totals={},smoke=[]
for(const c of library){
 for(const r of c.lessons){
  const demo=m.exports.demonstration(c,r)
  assert(demo&&demo.length===4&&demo.slice(2).every(x=>x.every(s=>s!==undefined&&s!==null)),c.name+' '+r.p)
 }
 const p=projectFor(c)
 assert(p?.title,c.id)
 assert.equal(p.sprints.length,5)
 assert.equal(new Set(p.sprints.map(x=>x[0])).size,5)
 const v=restoreVoyage()
 gates.forEach((pos,n)=>{
  const key=projectKey(c,n), [task,test]=p.sprints[n]
  assert(task&&test)
  assert(!keys.has(key));keys.add(key)
  assert(c.lessons[pos] && c.lessons[pos].j===n*2+1)
  const checks=projectChecks(c,n)
  assert(checks.length)
  const xp=voyageXP({voyage:v})
  v.wins[key]=true
  v.drafts[key+'_work']='draft'
  v.deployed[key+'_work']='release'
  v.links=['project11/'+c.ci+'/'+n]
  const next=restoreVoyage(v)
  assert.equal(next.links[0],v.links[0])
  assert.equal(next.drafts[key+'_work'],'draft')
  assert.equal(next.deployed[key+'_work'],'release')
  assert.equal(voyageXP({voyage:next})-xp,[30,45,60,80,120][n])
  for(const t of checks){
   assert(t.title&&t.caption&&t.answer&&t.start!=null,t.title)
   assert(t.answer.length<=16000)
   totals[t.type]=(totals[t.type]||0)+1
   if(t.type==='code'){
    assert(t.l&&t.spec)
    if(c.base&&t.l.key)assert(c.lessons.some(r=>r.key===t.l.key&&r.p<=pos))
   }else{
    assert.equal(trialResult(t,t.answer),'',t.title)
    assert(trialResult(t,t.start),[c.name,t.title,t.start])
   }
   if(t.rows){
    for(let i=0;i<t.rows.length;i++){
     const wrong=t.answer.slice(0,i)+'0'+t.answer.slice(i+1)
     assert(trialResult(t,wrong))
     if(t.script)assert.notEqual(t.script(wrong),c.kit.script)
    }
    if(t.script)assert.equal(t.script(t.answer),c.kit.script)
   }
  }
  directory.push([c.kit?'Studio':'Academy',c.name,p.title,n+1,pos+1,c.units[2*n].title+' / '+c.units[2*n+1].title,task,test,checks.map(t=>t.title).join(' / '),n+1,voyageXP({voyage:next})-xp])
  if(process.argv.includes('--cases'))smoke.push({ci:c.ci,n,title:p.title,tasks:checks.map(t=>({kind:t.type,answer:t.answer,rows:t.rows}))})
 })
 assert.equal(voyageXP({voyage:v}),335)
}
if(process.argv.includes('--cases')){
 fs.writeFileSync('project-cases.json',JSON.stringify(smoke))
 const code=buildSync({stdin:{contents:entry+";export {executeLesson} from './runner'",resolveDir:process.cwd()},bundle:true,write:false,globalName:'ProjectQA',minify:true}).outputFiles[0].text
 fs.writeFileSync('project-harness.tmp',code)
}
if(process.env.BYTEQUEST_OUTPUT){
 fs.mkdirSync(process.env.BYTEQUEST_OUTPUT,{recursive:true})
 fs.writeFileSync(process.env.BYTEQUEST_OUTPUT+'/Capstone directory.csv','\ufeff'+directory.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n'))
}
console.log(keys.size,'capstones across',library.length,'courses and tracks',totals)
