const assert=require('node:assert/strict'),fs=require('fs')
const load=file=>{
 const m={exports:{}}
 new Function('module',require('esbuild').buildSync({entryPoints:[file],bundle:true,format:'cjs',write:false}).outputFiles[0].text)(m)
 return m.exports
}
const {sites,degrees,samples,restore,storeBay,correct,output,rowsFor,signature,tick,request,deliver}=load('src/island/simulation.js')
const {games,puzzle}=load('src/island/games.js')
const v={deployed:{}},s=restore(v,false)
assert.deepEqual(sites.flatMap(p=>p.classes).sort((a,b)=>a-b),Array.from({length:49},(_,i)=>i))
const moves=[]
for(let i=0;i<12;i++){
 moves[i]=[]
 for(let j=0;j<3;j++){
  const repeat=(k,num)=>Array(num).fill(k)
  const sequence=[
   [[2],[3],[4]][j],Array.from({length:3},(_,k)=>repeat(k,([1,2,1][k]-k-j+4)%4)).flat(),
   [[2,2,1,1],[1,1,2,2],[1,1,2,2]][j],[j],repeat(1,j+3),[...repeat(1,3+j),...repeat(3,4+j)],
   [...repeat(1,1+j),...repeat(3,3-j)],repeat(1,2+j),[2-j],[4+j*2],
   [[0,2,1],[0,1,2,0,1],[0,1,2,0,1,0]][j],[[0,1],[2],[0,1,2]][j]
  ][i]
  const a=[0,0,0,0,0]
  for(let k of sequence)puzzle(i,j,a).change(k)
  assert(puzzle(i,j,a).ok,games[i][0]+' round '+j)
  moves[i][j]=sequence
 }
}
const code=[]
for(let p of [...sites,...degrees]){
 const rows=rowsFor(s,p)
 const fn=Function(signature(p,true,p.js)+'\nreturn '+p.fn)()
 s.runs[p.i]=rows.map(([args,y])=>{assert.equal(fn(...args),y);return y})
 code.push([signature(p,false,p.py),signature(p,true,p.js)])
 if(p.i<10){assert(correct(s.runs[p.i],p.i));s.levels[p.i]=1}
}
assert(request(s).ok)
assert(!request(s,true).ok)
assert(deliver(s,false))
assert(!deliver(s,false))
for(let i=0;i<100;i++){
 const rr=tick(s,49)
 for(let x of Object.values(rr.changes))assert(Number.isInteger(x))
 for(let x of Object.values(s))if(typeof x==='number')assert(x>=0)
}
storeBay(v,s);assert.deepEqual(s,restore(v,false))
assert.equal(restore(v,true).turn,0)
v.deployed.story10='{"levels":null,"runs":[null,[true]],"hero":"broken","plots":[null,[false,1,5]]}'
assert.equal(output(restore(v,false),1),0)
assert.equal(restore(v,false).plots.length,0)
fs.writeFileSync('bay-fixtures.json',JSON.stringify({code,moves}))
console.log('49 courses mapped once, 36 rounds solvable, 128 JS checks, 100 economic turns, restore and validation passed')
