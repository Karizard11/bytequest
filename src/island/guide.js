import {sites,phase,tick,enabled,samples} from './simulation'

// These explanations follow the same inputs, in the same order, as each workshop.
const links=[
 ['Load the first ferry','crates in front','crates at the back','Count the cargo in both holds. Each crate adds one load of cargo.','Find a repeated crate ID so the crew only counts each crate once.','You checked the labels. Now add the two verified cargo counts.'],
 ['Make beams for homes','sheets','pieces per sheet','Multiply the number of sheets by the pieces each makes. The beams give the town timber.','Connect the belts so sheets reach the cutter.','The cutter is connected. Tell it how many beams it should make.'],
 ['Pack the delivery robot','parcels waiting','free slots','Send only the parcels that fit. Each delivery brings back timber.','Plan a path to the star without hitting a rock.','Your robot can reach the depot. Decide how many parcels it can carry.'],
 ['Connect the islands','east channels','west channels','Choose the larger capacity. More channels give the town more computing power.','Choose a fast route with room for all the packets.','Your path is ready. Choose the greater of the two available capacities.'],
 ['Calculate market sales','orders','returns','Subtract returns and stop at zero. Each sale brings two loads of cargo, or four on market day.','Try a ticket price and see how many people buy.','You set a price. Now count how many sales remain after returns.'],
 ['Charge the batteries','solar panels','local demand','Each panel supplies two cells. Save any power left after local demand.','Share sunlight between homes and storage.','Turn the allocation into a rule that works with different panel counts.'],
 ['Forecast the weather','north reading','south reading','Average the readings and round down. Each whole unit funds research.','Adjust the prediction line until it matches the samples.','Build a simpler forecast from the average of two sensors.'],
 ['Scale the servers','live jobs','delayed jobs','Combine both queues. Each group of three jobs adds one unit of compute.','Share jobs between two servers so they finish quickly.','Count how many full batches the servers can process.'],
 ['Verify the release','unit tests','system tests','Pair each unit test with a system test. Both checks in each pair count toward research.','Find the boundary value that exposes a bug.','Now count checks that have a matching test of the other kind.'],
 ['Light up the festival','beat','offset','Add the offset and wrap at eight. The frame number adds to town mood.','Tune the jump until the player lands on the flag.','The game plays correctly. Calculate the frame shown by its repeating lights.']
]
export const guideFor=i=>{
 const [mission,left,right,meaning,puzzle,after]=links[i]
 return {mission,left,right,meaning,puzzle,after}
}
// Run the same simulation twice to isolate this site's contribution. This accounts
// for shared shortages, level multipliers, the market, rounding and resource caps.
export function impact(s,i,beacons,table=s.runs[i]){
 const at=phase(s,i),p=sites[i],pair=samples[at]
 const copy=JSON.parse(JSON.stringify(s))
 copy.runs[i]=table?.slice()??null
 const running=enabled(copy,i),before=copy[p.res],level=copy.levels[i]
 const zero=JSON.parse(JSON.stringify(copy))
 if(running)zero.runs[i][at]=0
 const r=tick(copy,beacons)
 tick(zero,beacons)
 return {pair,at,running,level,raw:table?.[at]??null,delta:copy[p.res]-zero[p.res],before,after:copy[p.res],base:zero[p.res]-before,short:r.short}
}
const plus=x=>x<0?String(x):'+'+x
export function courseTitle(p){return links[p.i][0]}
export function islandLesson({s,i,beacons,icon,labels,paid,receipt,solved,scene}){
 const p=sites[i],guide=guideFor(i),info=impact(s,i,beacons)
 const built=!!s.levels[i],shipped=s.runs[i]?.every((x,j)=>x===p.rule(...samples[j]))
 const [x,y]=info.pair,resource=labels[p.res].toLowerCase(),fn=p.fn+'('+x+', '+y+')'
 const current=!built?0:!solved?1:!shipped?2:3
 const progress=['Build','Try it','Code','Reward'].map((x,j)=>{
  const complete=[built,solved,shipped,paid][j]
  return `<div class="${complete?'done23':j===current?'active23':''}"><b>${complete?'✓':j+1}</b>${x}</div>`
 }).join('')
 const help=[
  p.story,
  'Change the inputs and see what happens. Then try two predictions before you code.',
  guide.meaning+' '+(s.runs[i]?'Fix the missed checks in your trial.':'Write the rule in Python or JavaScript.'),
  info.running?'Your code is ready. Run a shift to see how much it adds.':'Repair the workshop to use your code again.'
 ][current]
 const result=info.raw??p.rule(x,y)
 const model=JSON.parse(JSON.stringify(s))
 model.levels[i]=model.levels[i]||1
 const forecast=impact(model,i,beacons,samples.map(pair=>p.rule(...pair)))
 const preview=`<div class="chain23">${scene(p,info.pair)}
  <div class="in23"><span><b>${x}</b> ${guide.left}</span><span><b>${y}</b> ${guide.right}</span></div>
  <div class="call23">${icon('code-2')}<code>${fn}</code> → <strong>${result} ${p.unit}</strong></div>
  <div class="pay23">${info.running?'Shift '+(s.turn+1)+' forecast · '+plus(info.delta)+' '+resource:info.raw===null?'Goal · +'+forecast.delta+' '+resource:'Saved · '+(built?'repair to resume':'build to activate')}</div></div>`
 return `<div class="path23" aria-label="Chapter steps">${progress}</div>
  <div class="mentor23 ${paid?'celebrate24':''}"><b>${p.npc} · ${paid?'Shift complete':['Start here','Try it with me','Write your rule','Run your code'][current]}</b>${receipt||help}</div>${preview}`
}
// Store the actual numbers. Later shifts can change the phase, supply and wear.
export function recordShift(s,i,beacons,n,k){
 const r=impact(s,i,beacons)
 if(!r.running)return
 for(const [field,value] of Object.entries({at:r.at,raw:r.raw,gain:r.delta,old:r.before,total:r.after,shift:s.turn+1}))n[k+field]=value
 n[k+'paid']=1
}
export function shiftReceipt(i,labels,n,k){
 const p=sites[i],pair=samples[n[k+'at']]
 if(!pair)return ''
 const gain=n[k+'gain'],before=n[k+'old'],after=n[k+'total']
 return `Shift ${n[k+'shift']} · ${p.fn}(${pair.join(', ')}) returned ${n[k+'raw']}. Your rule added ${gain} ${labels[p.res].toLowerCase()}. ${labels[p.res]} ${before} → ${after} including ${plus(after-before-gain)} from other changes.`
}
