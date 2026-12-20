import {routes,grid,consoles,sorter} from "./toys"
// Each puzzle exposes only the information available to the operator.
export const games=[
 ['Data Detective','Find the duplicate manifest. Select the later row that repeats a crate ID.','A unique key identifies a record. A repeated key can cause double billing.'],
 ['Factory Architect','Rotate the three belt tiles until every arrow reaches the next machine. The route goes right, down, then right.','The output of each stage must point at the next input. A broken handoff stops the entire line.'],
 ['Robot Expedition','Program four moves from the robot to the star. Avoid the rocks. Press Run to see the first collision.','A list preserves order. Run the same instructions starting at the same square and you get the same journey.'],
 ['Network Tycoon','Connect the port to town through one relay. Choose the lowest total latency that can carry all packets.','Latency adds along a path. The narrowest connection limits its capacity.'],
 ['Startup Simulator','Set a ticket price to maximize revenue. Each extra coin loses two buyers.','Revenue is price times buyers. Check nearby prices on both sides before accepting a maximum.'],
 ['Grid Manager','Split sunlight between homes and storage. Cover demand exactly while keeping the most reserve.','Energy has to come from somewhere. Store the surplus after serving the homes.'],
 ['AI Observatory','Fit the prediction line to three sample readings. Adjust slope and offset until the total absolute error is zero.','The slope tells you how much output changes with each step. The offset is the prediction at zero.'],
 ['Cloud Command','Dispatch a queue across two servers. Keep each load within capacity and finish as early as possible.','Parallel jobs finish when the slower server finishes. Compare the larger of the two processing times.'],
 ['Bug Hunters','Try the inputs and report the one that breaks the stated boundary rule.','An off-by-one bug changes behavior at the cutoff. Test just below it, exactly on it and just above it.'],
 ['Game Studio','Set the jump speed. Clear the wall at the halfway point and land at the flag in exactly one arc.','A simple physics model uses height = speed × time − time². The ground is height zero.'],
 ['Algorithm Arena','Sort the tokens in ascending order using adjacent swaps. Try to minimize the number of swaps.','Swapping a reversed neighboring pair removes one inversion. Each inversion needs at least one swap.'],
 ['Circuit Workshop','Switch the inputs to match both lamps. The first uses AND and the second uses XOR.','AND lights when both inputs are on. XOR lights when exactly one is on.']
]
const arrow=['↑','→','↓','←']
export function puzzle(i,j,a){
 const sum=xs=>xs.reduce((x,y)=>x+y,0),n=j+1
 let html='',ok=false,hint='',score='',name=games[i][0]
 const button=(k,text,on=false)=>`<button class="${on?'primary':'subtle'}" data-pick="${k}">${text}</button>`
 const bar=(label,x,m)=>`<div class="scale10">${label} <b>${x}</b><i style="width:${100*Math.min(1,Math.abs(x)/m)}%"></i></div>`
 const counter=(k,title,m)=>button(k*2,'−')+bar(title,a[k],m)+button(k*2+1,'+')
 let change=k=>{let t=Math.floor(k/2);a[t]=Math.min(20,Math.max(0,a[t]+(k%2?1:-1)))}
 if([0,3,8].includes(i)){
  let list,solution
  change=k=>{a[0]=k+1}
  if(i===0){
   list=[[108,130,108,142,143],[82,77,93,82,98],[19,12,11,13,12]][j]
   solution=list.findIndex((x,k)=>list.indexOf(x)<k)
   list=list.map((v,k)=>'Row '+(k+1)+' · ID '+v)
   hint='Compare the ID with all the rows above it.'
  }else if(i===3){
   let links=[[2,2,3],[1,4,6],[3,5,9]],load=3*n
   html='<p>Queue · '+load+' packets</p>'
   solution=links.findIndex(l=>l[2]>=load)
   list=links.map(([x,y,c])=>x+' + '+y+' ms · capacity '+c)
   hint='Remove links with fewer than '+load+' slots. Then compare the sums.'
  }else{
   let cut=3*n
   list=[1,2,3,4,5].map(x=>cut+x-3)
   html='<p>Allow '+cut+' and above. Current code uses <code>value &gt; '+cut+'</code></p>'
   solution=2;list=list.map(x=>'Try '+x+' → '+(x>cut?'allow':'block'))
   if(j){list=list.slice(j).concat(list.slice(0,j));solution-=j}
   hint='The code excludes equality. Which input needs equality?'
  }
  html+=routes(i,list,a[0],3*n)
  ok=a[0]===solution+1
 }else if(i===1){
  let r=a.slice(0,3).map((x,k)=>(x+j+k)%4)
  change=k=>a[k]++
  html+='<div class="belts"><span>📦</span>'+r.map((x,k)=>button(k,'<b>'+arrow[x]+'</b>',x===[1,2,1][k])).join('')+'<span>🚢</span></div>'
  let gap=r.findIndex((x,k)=>x!==[1,2,1][k])
  ok=gap<0;hint='Tile '+(gap+1)+' sends a crate the wrong way.'
 }else if(i===2){
  let path=a.slice(5),p=0,rock=[[1,5],[3,7],[4,6]][j],trail=[0],bad=false
  for(let k of path){
   if((k===1&&p%3===2)||(k===3&&p%3===0))bad=true
   p+=[-3,1,3,-1][k]
   if(bad||p<0||p>8||rock.includes(p)){bad=true;break}
   trail.push(p)
  }
  html+=grid(trail,rock,bad)+'<div>'+arrow.map((d,k)=>button(k,d)).join('')+button(4,'Undo')+'<p>'+path.map(k=>arrow[k]).join(' ')+' · '+path.length+'/4</p></div>'
  change=k=>k===4?(a.length>5&&a.pop()):a.length<9&&a.push(k)
  ok=!bad&&p===8;hint=bad?'Blocked on move '+trail.length+'. Undo and take another direction.':'Reach the bottom right in four moves.'
 }else if(i===4){
  let base=12+4*j,x=a[0],buyers=Math.max(0,base-2*x)
  html+=counter(0,'Price',base/2)+bar('Buyers',buyers,base)+bar('Revenue',buyers*x,base*base/8)
  ok=buyers*x===base*base/8;hint='Try a '+(x<base/4?'higher':'lower')+' price. The highest possible revenue is '+base*base/8+'.'
 }else if(i===5){
  let sun=7+2*j,demand=3+j
  html+=bar('Sun',sun,12)+bar('Demand',demand,12)+counter(0,'To homes',12)+counter(1,'Reserve',12)
  ok=a[0]===demand&&a[1]+a[0]===sun;hint='Homes need '+demand+'. You have '+(sun-a[0]-a[1])+' unassigned units.'
 }else if(i===6){
  html+=counter(0,'Slope',5)+counter(1,'Offset',5)
  const errs=[0,1,2].map(x=>{let y=n*x+3-j,pred=a[0]*x+a[1];html+=bar('x = '+x+' · target '+y+' · predicted',pred,10);return Math.abs(pred-y)})
  ok=sum(errs)===0;hint='Total error '+sum(errs)+'. Fit x = 0 first.'
 }else if(i===7){
  let load=6+3*j,x=a[0],y=load-x
  html+=counter(0,'A · 1 job/s',6)+bar('B · 2 jobs/s',y,10)+bar('Time',Math.max(x,Math.ceil(y/2)),load)
  ok=x<=6&&y<=10&&Math.max(x,Math.ceil(y/2))===load/3
  hint='Aim for '+load/3+' seconds by giving B twice as many jobs as A.'
 }else if(i===9){
  let end=4+2*j,f=a[0]
  const path=Array.from({length:end+1},(_,t)=>[16+t*280/end,125-Math.max(0,f*t-t*t)*6].join(",")).join(" ")
  html+=`<label>Jump speed <input aria-label="Jump speed" type="range" min="0" max="10" value="${f}"><output>${f}</output></label>
    <svg class="flight" viewBox="0 -40 320 190" role="img" aria-label="Jump preview">
    <path d="M0 128H320" stroke="#6cf7d2" stroke-width="6"/>
    <rect x="155" width="10" y="${125-6*(end*end/4-1)}" height="${6*(end*end/4-1)}" fill="#ff9854"/>
    <polyline points="${path}" fill="none" stroke="#ffda76" stroke-width="4" stroke-dasharray="5 5"/>
    <text x="285" y="121">🚩</text><text x="7" y="121">🤖</text></svg>
    <p>Wall at ${end/2} · flag at ${end}</p>`
  change=speed=>a[0]=Math.max(0,Math.min(10,speed))
  ok=f===end;hint='At the flag your height is '+(f*end-end*end)+'. Aim for zero.'
 }else if(i===10){
  let xs=[[3,1,4,2],[4,3,1,2],[4,3,2,1]][j]
  for(let k of a.slice(5))[xs[k],xs[k+1]]=[xs[k+1],xs[k]]
  html+=sorter(xs)
  change=k=>a.push(k)
  ok=xs.join('')==='1234';hint='Look for a larger number on the left.';score=' · '+(a.length-5)+' swaps'
 }else{
  change=k=>a[k]^=1
  let x=a[0]&a[1],y=a[1]^a[2],target=[[1,1],[0,1],[1,0]][j]
  html+='<div class="lamps">'+[x,y].map((on,k)=>'<span class="'+(on?'glow':'')+'"><i></i>'+['A AND B','B XOR C'][k]+' · aim '+(target[k]?'ON':'OFF')+'</span>').join('')+'</div>'
  html+='ABC'.split('').map((x,k)=>button(k,x+' '+(a[k]?'ON':'OFF'),!!a[k])).join('')
  ok=x===target[0]&&y===target[1];hint='B controls both lamps. Set A and B first.'
 }
 if([4,5,6,7].includes(i)){
  html=consoles(i,j,a)+html
  const step=change
  change=k=>{
   if(k<10)step(k)
   else if(i===7&&k>=35)a[0]=6+3*j-(k-35)
   else if(i===6&&k<35)a[1]=k-10
   else if(i===6)a[0]=Math.max(0,Math.round(((k-10)%25-a[1])/(k>=60?2:1)))
   else a[k>=35?1:0]=(k-10)%25
   a[0]=Math.min(a[0],i===4?6+2*j:i===7?6+3*j:9)
   a[1]=Math.min(a[1],i===5?7+2*j:9)
  }
 }
 return {name,html,change,ok,hint,score}
}

