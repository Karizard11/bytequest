const assert=require('node:assert/strict')
const out=require('esbuild').buildSync({stdin:{contents:"export * from './clab';export * from './beacon';export * from './src/curriculum/catalogue'",resolveDir:process.cwd()},bundle:true,platform:"node",write:false}).outputFiles[0].text
const m={exports:{}}
new Function('module','exports','require',out)(m,m.exports,require)
const {runC,beaconPlan,question,library}=m.exports
let count=0
for(let n=1;n<=30;n++){
 const model=beaconPlan(n,question)
 if(!model)continue
 const [q,t]=model.tasks
 assert.equal(q.choices.length,3)
 for(const code of [model.example,q.guide.changes[0][1]]){
  const res=runC(code,'C#')
  if(n===24&&code.includes('<='))assert.match(res.error,/outside/)
  else assert.equal(res.error,'',code+' '+res.error)
 }
 const test=s=>runC(s,'C#',t.spec)
 assert.equal(test(t.answer).error,'',n+' '+test(t.answer).error)
 assert.ok(test(t.start).error,'starter '+n)
 assert.ok(test('Console.WriteLine('+JSON.stringify(t.target)+');').error,'hardcode '+n)
 count+=t.spec.inputs.length
}
const guard=beaconPlan(29,question).tasks[1]
assert.equal(runC('if(data.Length>0)Console.WriteLine(data[0]);else Console.WriteLine("Empty");','C#',guard.spec).error,'')
for(const l of library.find(c=>c.id==='cs').base.lessons){
 if(l.poly)continue
 const r=runC(l.answer,l.lang,l.test)
 assert.equal(r.error,'',l.title+': '+r.error)
}
console.log(count,'beacon scenarios passed')
