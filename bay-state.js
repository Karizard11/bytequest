// A finite table keeps deployed code deterministic even after a save is moved offline.
export const shifts=['Sunrise','Midday','Sunset','Night']
export const skies=['Clear','Rain','Breeze','Mist']
export const samples=[[3,2],[5,1],[2,4],[4,4],[0,3],[6,0],[0,0],[7,2]]
export const weather=s=>[0,2,1,3,2,0,3,1][s.turn%8]
export const sites=[
 ['Arrival','Harbor','Pip','anchor',[0,1,23,38],'The ferry brought our first supplies. Can you count both holds before the crew unloads?','unload','bow, stern','crates','Add the front and rear loads.','A function is a named job. The names in parentheses stand for numbers that change on each call. Replace 0 after return with bow + stern. Return hands the answer to the ferry. Printing only shows it on screen.','3 crates at the bow plus 2 at the stern makes 5.','bow + stern','bow + stern',(a,b)=>a+b,'credits',[-6,4]],
 ['First Settlement','Foundry','Ada','cog',[12,13,36,17,43],'The houses need beams. Our cutters share the same pattern. Can we predict their output?','mill','sheets, cuts','beams','Multiply sheets by pieces per sheet.','Use * for multiplication. A name is a box holding one input. Multiplication repeats a quantity without making you write a loop. A zero load must give zero.','Three sheets each cut into two pieces give 6 beams.','sheets * cuts','sheets * cuts',(a,b)=>a*b,'materials',[-6,0]],
 ['Industrial Revolution','Robotics','Kai','circuit-board',[42,44,45,46,47],'The robot drops parcels when its rack overfills. Send just what fits.','carry','queue, slots','parcels','Take the smaller of waiting parcels and free slots.','A limit protects the robot. min compares two values and returns the smaller one. It handles a tie without an extra branch.','Three waiting parcels and two empty slots means it takes 2.','min(queue, slots)','Math.min(queue, slots)',Math.min,'materials',[-6,-4]],
 ['Connected Islands','Relay','Noor','network',[48,37,21,6],'A squall cut our main cable. Pick the link with the most free channels.','route','east, west','channels','Take the larger capacity.','max selects the larger number. Choosing one link is different from bonding both. Consider what happens when one link has no capacity.','Three free channels east beats two west. Use 3.','max(east, west)','Math.max(east, west)',Math.max,'compute',[0,-4]],
 ['Digital Economy','Market','Sol','store',[2,3,4,5,15,30,40],'Some buyers returned their orders. Never tell a shop that it sold a negative number.','sold','orders, returns','orders','Subtract returns, with a floor of zero.','Compute the difference first. Pass it and 0 into max to enforce the lower bound. A small rule here keeps the rest of the shop simple.','Three orders minus two returns leaves 1. Two orders minus four returns counts as 0.','max(0, orders - returns)','Math.max(0, orders - returns)',(a,b)=>Math.max(0,a-b),'credits',[0,4]],
 ['Energy Crisis','Sun farm','Luz','sun',[27,25,22],'A cloudy spell left the batteries hungry. Each panel feeds two cells. Subtract the local load first.','surplus','panels, load','cells','Double the panels, subtract load and keep only positive surplus.','Multiplication happens before subtraction. max guards against a deficit. Give the intermediate value a name like available if it helps someone read your rule.','Three panels produce 6 cells. Two consumed leaves 4.','max(0, panels * 2 - load)','Math.max(0, panels * 2 - load)',(a,b)=>Math.max(0,2*a-b),'energy',[6,4]],
 ['Intelligence Era','Observatory','Mei','brain-circuit',[26,24,18],'The sensors disagree. Give the forecasters the average rounded down to a whole reading.','estimate','north, south','readings','Add both readings, divide by two and round down.','Parentheses group the sum so that both readings get divided. Floor means the nearest integer at or below a value. This is a simple baseline for comparing predictions.','Three and two average to 2.5. Keep 2.','(north + south) // 2','Math.floor((north + south) / 2)',(a,b)=>Math.floor((a+b)/2),'research',[6,0]],
 ['Rapid Expansion','Cloud','Ari','cloud',[7,8,9,39],'Our replicas need batches of three. Count full batches across both queues.','batches','live, delayed','batches','Count groups of three in the combined queue.','Integer division discards the remainder. Combine the queues before grouping so spare items can fill a batch together.','Three live and two delayed fill one complete batch, leaving two.','(live + delayed) // 3','Math.floor((live + delayed) / 3)',(a,b)=>Math.floor((a+b)/3),'compute',[6,-4]],
 ['Engineering Excellence','Test lab','Zee','flask-conical',[10,11,14,16,19,20,31,32,33,34,35],'A package needs both test runs. Count twice the number of complete pairs.','verified','unit, system','checks','Match one of each test, then count both checks per pair.','One pair consumes one of each kind. Compute the smaller count, then multiply by 2. Encapsulate that rule here so callers never have to know how pairs are formed.','Three unit and two system checks make two pairs, or 4 checks.','2 * min(unit, system)','2 * Math.min(unit, system)',(a,b)=>2*Math.min(a,b),'research',[3,0]],
 ['Future City','Game studio','Indy','gamepad-2',[28,29,41],'Opening night! We need a repeating light pattern for the skyline. Make a dial with eight positions.','frame','beat, offset','frames','Add the offset and wrap back to zero every eight beats.','The remainder operator % counts what is left after full cycles. Using it on a non-negative total keeps every result within the available frames 0 to 7.','Three plus two lands on 5. Four plus four wraps to 0.','(beat + offset) % 8','(beat + offset) % 8',(a,b)=>(a+b)%8,'joy',[-3,0]]
].map(([chapter,name,npc,ic,classes,story,fn,args,unit,goal,teach,example,py,js,rule,res,pos],i)=>({chapter,name,npc,ic,classes,story,fn,args,unit,goal,teach,example,py,js,rule,res,pos,i}))
export const degrees=[
 ['Smart city',0,3,48,'Route one notice per arrival, up to available channels. When the second link fails, reserve the first channel for emergencies.','min(a, max(0, b - 1))','Math.min(a, Math.max(0, b - 1))',(a,b)=>Math.min(a,Math.max(0,b-1))],
 ['Industrial monitoring',2,8,47,'Count parcels with a complete pair of checks. The inspector now needs two checks per parcel.','min(a, b // 2)','Math.min(a, Math.floor(b / 2))',(a,b)=>Math.min(a,Math.floor(b/2))],
 ['Renewable microgrid',5,6,27,'Reserve one cell per forecast reading. The council now wants the unused surplus only, never below zero.','max(0, a - b)','Math.max(0, a - b)',(a,b)=>Math.max(0,a-b)],
 ['Online storefront',4,7,5,'Show confirmed orders. Each complete cloud batch can now serve three orders. Limit confirmations to the available orders.','min(a, b * 3)','Math.min(a, b * 3)',(a,b)=>Math.min(a,b*3)],
 ['Festival game',9,6,41,'Use the reading to offset the current frame. The new projector has only five positions. Wrap the sum to 0 through 4.','(a + b) % 5','(a + b) % 5',(a,b)=>(a+b)%5],
 ['Automated warehouse',1,2,42,'Count the beams left behind after the robot takes one beam per available parcel. An empty belt must now return zero even with spare carriers.','max(0, a - b)','Math.max(0, a - b)',(a,b)=>Math.max(0,a-b)]
].map(([name,a,b,ci,goal,py,js,rule],i)=>({name,a,b,ci,goal,py,js,rule,i:i+10,unit:'outputs',args:'a, b',fn:'integrate',teach:'a and b are outputs of your two live policies. Each test passes the same shift through both policies and feeds their numbers here. Check the empty case and the busiest shift.'}))
export const careers=['Builder','Analyst','Operator']
const clamp=(x,m=99999,d=0)=>Number.isFinite(x)?Math.max(0,Math.min(m,Math.floor(x))):d
export const key=(s,i)=>'bay10_'+(s.free?'play':'city')+'_'+i
export const correct=(row,i)=>samples.every(([a,b],j)=>row?.[j]===sites[i].rule(a,b))
export function restore(v,free){
 let r={}
 try{r=JSON.parse(v.deployed[free?'plot10':'story10'])||{}}catch{}
 let s={free,lastJob:0,orders:0,credits:80,energy:24,materials:18,compute:4,research:0,joy:70,people:8,rep:0,turn:0,chapter:0,career:0,coat:0,pet:0,roof:0,hero:[-3,3],levels:Array(10).fill(+free),wear:Array(10).fill(0),runs:[],plots:[],solved:[],tests:[],reviews:[],probes:[]}
 for(let k of ['lastJob','orders','credits','energy','materials','compute','research','joy','people','rep','turn','chapter','career','coat','pet','roof'])s[k]=clamp(r[k],({joy:100,chapter:10,career:2,coat:3,pet:2,roof:3})[k]??99999,s[k])
 const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=8&&Math.abs(p[1])<=5.8
 if(point(r.hero))s.hero=r.hero
 for(let i=0;i<16;i++){
  if(i<10){s.levels[i]=clamp(r.levels?.[i],3,+free);s.wear[i]=clamp(r.wear?.[i],5)}
  const a=r.runs?.[i]
  s.runs[i]=Array.isArray(a)&&a.length===8&&a.every(x=>Number.isInteger(x)&&x>=0&&x<=30)?a:null
  s.probes[i]=Array.isArray(r.probes?.[i])?r.probes[i].filter(a=>Array.isArray(a)&&a.length===3&&a.every(x=>Number.isInteger(x)&&x>=0&&x<=100)).slice(0,3):[]
  s.tests[i]=clamp(r.tests?.[i],255)
  s.reviews[i]=clamp(r.reviews?.[i],31)
  if(i<12)s.solved[i]=clamp(r.solved?.[i],3)
 }
 if(Array.isArray(r.plots))s.plots=r.plots.filter(p=>Array.isArray(p)&&point(p.slice(0,2))&&p.length===3&&Number.isInteger(p[2])&&p[2]>=0&&p[2]<=5).slice(0,36)
 return s
}
export function storeBay(v,s){v.deployed[s.free?'plot10':'story10']=JSON.stringify(s)}
export const price=(s,i)=>[10+8*s.levels[i],(s.career===0?2:4)+3*s.levels[i],2*s.levels[i]]
export const enabled=(s,i)=>s.levels[i]>0&&s.wear[i]<5&&!!s.runs[i]
export const phase=(s,i)=>(s.turn+(i===5&&weather(s)===1?2:0))%8
export function output(s,i){
 if(!enabled(s,i))return 0
 return s.runs[i][phase(s,i)]*s.levels[i]
}
export const eventNames=['Ferry day · +6 credits','Trade winds · +4 energy','Rain · solar input changes','Fog · +2 compute needed','Market day · double sales','Repair crew · service all','Research fair · +2 research','Storm · +2 wear']
export function tick(s,beacons=0){
 const before={...s},t=s.turn%8
 const raw=sites.map((_,i)=>output(s,i))
 const cost=sites.reduce((n,_,i)=>n+(enabled(s,i)?s.levels[i]:0),0)
 const demand=(t===3?2:0)+[4,6,8,9].filter(i=>enabled(s,i)).length
 const gain=k=>s.plots.filter(p=>p[2]===k).length
 const energy=s.energy+6+raw[5]+gain(1)*2+(t===1?4:0)
 const compute=s.compute+1+raw[3]+raw[7]+gain(2)
 const short=energy<cost||compute<demand
 const rate=short?.5:1
 s.credits+=8+(t===0?6:0)+Math.floor(rate*(raw[0]+raw[4]*(t===4?4:2)+beacons))+gain(3)
 s.materials+=3+Math.floor(rate*(raw[1]+raw[2]))+gain(0)
 s.energy=Math.max(0,energy-cost)
 s.compute=Math.max(0,compute-demand)
 s.research+=(s.career===1?2:1)+Math.floor(rate*(raw[6]+raw[8]))+(t===6?2:0)
 s.joy=clamp(s.joy+(short?-10:2)+raw[9]+gain(4)-s.wear.filter(n=>n===5).length*2,100)
 s.people+=s.joy>=60?1+gain(5):0
 s.rep+=short?0:raw.filter(x=>x>0).length
 s.wear=s.wear.map((w,i)=>t===5?0:Math.min(5,w+Number(enabled(s,i))*(t===7?2:s.career===2&&t%2===0?0:1)))
 s.turn++
 const changes={}
 for(const k of ['credits','materials','energy','compute','research','people','joy','rep']){
  s[k]=clamp(s[k]);changes[k]=s[k]-before[k]
 }
 return {short,changes,cost,demand,raw}
}
export const rowsFor=(s,p)=>samples.map(([x,y],j)=>{
 const pair=p.i<10?[x,y]:[s.runs[p.a]?.[j]??0,s.runs[p.b]?.[j]??0]
 return [pair,p.rule(...pair)]
})
export const signature=(p,js,body='0')=>js?'function '+p.fn+'('+p.args+') {\n  return '+body+';\n}':'def '+p.fn+'('+p.args+'):\n    return '+body


// Rotating cooperative jobs. Each component uses the same recorded results as normal production.
export const requests=[
 ['Welcome aboard',0,1,'The boat needs a count and a new ramp. Could we book your crew?', 'materials',4],
 ['Relay replacement',2,3,'Our maintenance robot needs free channels for the diagnostic feed.', 'compute',3],
 ['Night market',4,5,'The traders want battery power for their stalls. Can we open?', 'energy',6],
 ['Forecast run',6,7,'The forecast is due at dawn. We need data and room on the server.', 'compute',4],
 ['Launch rehearsal',8,9,'Can we test the projection before the festival crowd arrives?', 'research',3]
]
export function request(s,boosted=0){
 const idx=(s.turn+Math.floor(s.turn/8))%5
 const [name,a,b,ask,resource,cost]=requests[idx],pair=[a,b]
 const need=pair.map(j=>Math.max(0,sites[j].rule(...samples[phase(s,j)])*(boosted?2:1)))
 const ready=pair.map((j,k)=>enabled(s,j)&&correct(s.runs[j],j)&&output(s,j)>=need[k])
 const expense=cost*(boosted?2:1)
 return {idx,name,ask,resource,expense,need,pair,ready,ok:ready.every(Boolean)&&s[resource]>=expense&&s.lastJob!==s.turn+1}
}
export function deliver(s,rush){
 const deal=request(s,rush)
 if(!deal.ok)return false
 s[deal.resource]-=deal.expense
 s.lastJob=s.turn+1
 s.orders++
 s.credits+=rush?50:20
 s.joy=Math.min(100,s.joy+(rush?10:4))
 s.rep+=rush?10:4
 return true
}
