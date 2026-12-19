
// Each course has a permanent home. Preserve the original district order and course IDs.
export const homes=[
 [0,16,17,18,31],[2,3,4,5,15,40],[8,9,6,7,23,24],[27,42,43,44,45,46,47],
 [22,25,26,30],[12,13,14,34,35,32,36],[1,33,28,29,38,41],[37,39,10,11,19,20,21,48]
]
export const homeOf=i=>homes.findIndex(group=>group.includes(i))
export const W=10,H=7
export const phases=['Pearl cove','Drift channel','Storm passage']
export const offsets=[-W,1,W,-1,0]
export const chars=['↑','→','↓','←','•']
export const moveNames=['North','East','South','West','Wait']
export const keyFor=i=>'tide20_'+i
export const bits=n=>(n&1)+(n>>1&1)+(n>>2&1)
export const stars=(v,i)=>bits(v.best[keyFor(i)]||0)
export const mastery=(v,i)=>[0,1,2].reduce((n,k)=>n+stars(v,3*i+k),0)
export const lights=(v,save,course)=>{
 const i=course.ci, lessons=course.lessons.filter(l=>save.academy.marks[l.key]===7).length
 const projects=[0,1,2].filter(n=>v.wins['finished19_'+course.id+'_'+n]).length
 const routes=[0,1,2].filter(n=>v.wins[keyFor(i*3+n)]).length
 return {lessons,projects,routes,stars:mastery(v,i),active:!!(routes&&(lessons||projects)),complete:routes===3&&lessons===course.lessons.length&&projects===3}
}
export const sails=[['Peppermint','#ff635f','#fff3ce',0],['Sunburst','#ffad27','#fff28b',3],['Orchid','#985bff','#ffc2f2',9],['Lagoon','#00c9ac','#ccfff3',18],['Midnight','#162b58','#6ff4fc',36],['Aurora','#ed529c','#a2ffe0',72]]
export function medals(v){
 let total=0
 for(let i=0;i<147;i++)total+=stars(v,i)
 return total
}
export function points(v){
 return medals(v)+Array.from({length:8},(_,i)=>Number(!!v.wins['cache20_'+i])).reduce((a,b)=>a+b,0)+(v.wins.sprint20?3:0)
}
export function random(seed){
 let x=seed>>>0
 return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}
}
export function initial(map){return {pos:map.start,mask:0,beat:0}}
export function adjacent(pos,d){
 if(d===1&&pos%W===W-1||d===3&&pos%W===0)return -1
 const p=pos+offsets[d]
 return p<0||p>=W*H?-1:p
}
export const patrol=(pair,beat)=>pair[[0,1,2,1][beat%4]]
export function step(map,state,d){
 const path=[]
 const beat=(state.beat+1)%map.period
 let p=adjacent(state.pos,d)
 if(p<0||map.land.has(p))return {error:'Reef ahead. Choose open water.'}
 path.push(p)
 if(d!==4&&map.flow[p]!=null){p=adjacent(p,map.flow[p]);path.push(p)}
 if(d!==4&&map.gates[p]!=null){p=map.gates[p];path.push(p)}
 for(const track of map.patrols){
  const here=patrol(track,state.beat),there=patrol(track,beat)
  if(path.includes(there)||path.includes(here)&&there===state.pos)return {error:'A storm crosses your route. Wait a beat or sail around it.'}
 }
 const mask=state.mask|(map.gems.includes(p)?1<<map.gems.indexOf(p):0)
 return {pos:p,mask,beat,path,win:mask===7&&p===map.end}
}
// Breadth-first search over position, inventory and storm phase makes par reproducible.
export function solve(map,start=initial(map)){
 const code=s=>(s.pos*8+s.mask)*map.period+s.beat
 const queue=[{s:start,plan:''}],seen=new Set([code(start)])
 for(let h=0;h<queue.length;h++){
  const {s,plan}=queue[h]
  for(let d=0;d<(map.period===1?4:5);d++){
   const r=step(map,s,d)
   if(r.error)continue
   if(r.win)return plan+d
   const k=code(r)
   if(!seen.has(k)){seen.add(k);queue.push({s:r,plan:plan+d})}
  }
 }
 return null
}
const cache=new Map()
export function chart(id){
 if(cache.has(id))return cache.get(id)
 const tier=id%3,r=random(9079+id*727)
 const roll=n=>Math.floor(r()*n)
 for(let tries=0;tries<500;tries++){
  const start=W*(2+roll(3)),end=W-1+W*(1+roll(5))
  const gems=[1+roll(3)+W*roll(2),3+roll(4)+W*(5+roll(2)),7+roll(2)+W*(1+roll(4))]
  const used=new Set([start,end,...gems]),land=new Set(),flow={},gates={},patrols=[]
  const map={start,end,gems,land,flow,gates,patrols,period:tier?4:1}
  const empty=()=>{let p;do p=roll(W*H);while(used.has(p));return p}
  if(tier===2){
   const a=empty();used.add(a)
   let b=empty()
   while(Math.abs(b%W-a%W)+Math.abs(Math.floor(b/W)-Math.floor(a/W))<5)b=empty()
   used.add(b);gates[a]=b;gates[b]=a
  }
  let attempts=0
  while(patrols.length<tier&&attempts++<60){
   const a=empty(),d=roll(2)+1,b=adjacent(a,d),c=b<0?-1:adjacent(b,d)
   if(c<0||used.has(b)||used.has(c)||a%W===0||c%W===W-1)continue
   const group=[a,b,c];group.forEach(p=>used.add(p));patrols.push(group)
  }
  if(patrols.length!==tier)continue
  for(let j=0;j<tier*3&&attempts++<100;){
   const p=empty(),d=roll(4),q=adjacent(p,d)
   if(q<0||used.has(q))continue
   flow[p]=d;used.add(p);used.add(q);j++
  }
  if(Object.keys(flow).length<tier*3)continue
  while(land.size<9+tier*3){
   const p=empty()
   if(p===start+1||p===end-1)continue
   land.add(p);used.add(p)
  }
  const path=solve(map)
  if(!path||path.length<11+tier||path.length>25+tier*3)continue
  map.par=path.length
  cache.set(id,map)
  return map
 }
 throw Error('Missing chart '+id)
}

