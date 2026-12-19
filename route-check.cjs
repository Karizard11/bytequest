// Cross-check the search against permutations of crystals using pairwise walking distances.
const assert=require('assert/strict'), es=require('esbuild')
es.buildSync({entryPoints:['level-studio.js'],platform:'node',bundle:true,outfile:'route-test.cjs'})
const {route15}=require('./route-test.cjs')
let seed=4261
function pick(n){seed=seed*16807%2147483647;return seed%n}
function metric(m,start){
 const dist=Array(35).fill(Infinity),q=[start]
 dist[start]=0
 for(let i=0;i<q.length;i++){
  const p=q[i]
  for(const x of [p+7,p-7,p+1,p-1]){
   if(x<0||x>34||Math.abs(x%7-p%7)>1||m[x]==='#'||dist[x]<Infinity)continue
   dist[x]=dist[p]+1
   q.push(x)
  }
 }
 return dist
}
let solved=0
for(let i=0;i<1000;i++){
 const a=Array.from({length:35},(_,i)=>i),pop=()=>a.splice(pick(a.length),1)[0]
 const s=pop(),end=pop(),gems=Array.from({length:1+pick(6)},pop)
 const goal=1+pick(gems.length)
 const m=Array(35).fill('.')
 m[s]='S';m[end]='E'
 for(const p of gems)m[p]='*'
 for(const p of a)if(!pick(4))m[p]='#'
 const b={map:m.join(''),goal}
 const dist={}
 for(const p of [s,...gems])dist[p]=metric(m,p)
 function tour(p,left,g){
  if(!g)return dist[p][end]
  return Math.min(...left.map(x=>dist[p][x]+tour(x,left.filter(y=>y!==x),g-1)))
 }
 const min=tour(s,gems,goal)
 assert.equal(route15(b)?.cost??Infinity,min,b.map)
 if(min===Infinity)continue
 solved++
 let p=s,taken=[]
 for(let k=min;k;k--){
  const r=route15(b,p,taken)
  assert.equal(r.cost,k)
  p+=[-7,-1,7,1][r.first]
  if(m[p]==='*'&&!taken.includes(p))taken.push(p)
 }
 assert.equal(p,end)
 assert.ok(taken.length>=goal)
}
console.log('1000 boards matched independent route lengths, '+solved+' winning hint sequences verified')
