
const fs=require('fs'),assert=require('assert')
require('esbuild').buildSync({stdin:{contents:"export * from './tides';export * from './sea-art';export * from './sea'",resolveDir:process.cwd()},bundle:true,platform:'node',outfile:'sailtest20.cjs'})
const {chart,solve,step,initial,homes,plot,docks,islands,treasure,circuit}=require('./sailtest20.cjs')
assert.deepEqual(homes.flat().sort((a,b)=>a-b),Array.from({length:49},(_,i)=>i))
let plans=[],unique=new Set()
for(let i=0;i<147;i++){
 const m=chart(i),solution=solve(m);let s=initial(m)
 assert(solution.length===m.par)
 for(const d of solution){s=step(m,s,+d);assert(!s.error)}
 assert(s.win);assert(s.mask===7)
 unique.add(solution)
 plans.push(solution)
}
assert.equal(unique.size,147)
const safe=([x,y])=>!islands.some(([a,b])=>((a-x)/95)**2+((b-y)/57)**2<1)
for(const p of [...docks,...treasure,...circuit]){
 assert(safe(p),p+' blocked')
 for(const q of [...docks,...treasure,...circuit]){
  let x=p
  const path=plot(p,q)
  assert(path.length,p+' to '+q)
  for(const y of path){
   for(let i=0;i<=100;i++)assert(safe(x.map((a,k)=>a+(y[k]-a)*i/100)),'strike '+p+' to '+q)
   x=y
  }
 }
}
fs.writeFileSync('tides20.json',JSON.stringify({plans,homes,docks,islands,treasure,circuit}))
console.log('49 course homes, 147 unique verified routes, all 729 sailing paths')

