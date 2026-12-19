import {sequences} from './ai-steps'
// The simulations use local inputs. No prompts or files leave the device.
const routes=['Harbor','East','Coral','Reef','Market','West','Bay','North','Lagoon','Island']
const words=s=>s.toLowerCase().match(/[a-z0-9]+/g)||[]
const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const unique=a=>[...new Set(a)]
const result=(ok,error,preview,bars=[],extra={})=>({ok,error:ok?'':error,preview,bars,...extra})
const fields=s=>Object.fromEntries(s.split('\n').map(line=>{const n=line.indexOf(':');return n>0?[line.slice(0,n).trim().toLowerCase(),line.slice(n+1).trim()]:['','']}))
const letters=s=>new Set(words(s)).size
const one=(caption,start,answer,why,evaluate,more={})=>({lab:true,caption,start,answer,why,topic:'Live experiment',evaluate,...more})
const check=(conditions,preview,extra)=>result(conditions.every(x=>x[0]),conditions.find(x=>!x[0])?.[1],preview,conditions.map(([ok,,name])=>[name,ok?1:0,ok?'Ready':'Check']),extra)
const time=j=>String(8+j).padStart(2,'0')+':15'
function bulletin(j,final){
 const route=routes[j],depart=time(j),gate=j+1,ref='T'+(70+j)
 const brief=route+' · '+depart+' · Gate '+gate+' · Record '+ref
 const status=['On time','Delayed','Boarding','Full','Cancelled','Possible','On time','Delayed','Boarding','Confirmed'][j]
 const lead=brief+' · '+status
 const extra=final?' Include the record ID.':''
 const answer=route+' · '+status+' at '+depart+' · Gate '+gate+(final?' · '+ref:'')
 return one('Write a passenger update under 100 characters. Include route, status, time and gate. Remove personal details.'+extra,
  route+' · Passenger Dana · 00:00 · Gate 0',answer,'A public notice should preserve operational facts while leaving personal details out.',s=>check([
  [s.toLowerCase().includes(route.toLowerCase()),'Use the route name from the record.','Route'],
  [s.includes(depart)&&unique(s.match(/\d\d:\d\d/g)||[]).length===1,'Keep the supplied time and remove any conflicting time.','Time'],
  [new RegExp('gate\\s*'+gate+'\\b','i').test(s),'Check the gate number.','Gate'],
  [s.toLowerCase().includes(status.toLowerCase()),'Preserve the exact status, including uncertainty.','Status'],
  [s.trim().length<100&&!/Dana|@|passenger|[0-9]{6}/i.test(s),'Omit the sample passenger, email or phone and keep under 100 characters.','Public copy'],
  ...final?[[s.includes(ref),'Include the source ID.','Source']]:[]
 ],s,{sign:true}),{source:'Approved record · '+lead,file:'notice.txt'})
}
function prompt(j,final){
 const route=routes[j],goals=['List departure times','Summarize the schedule','Draft a cancellation sign','Classify each trip','Extract a gate number','Check then summarize','Identify missing fields','Compare two departures','Score a proposed answer','Draft a passenger notice']
 const needed=['Action','Source','Format','Example','Unknown']
 const goal=goals[j]
 const template=['Action: '+goal+' for '+route,'Source: Use only the supplied trip record','Format: Return two short lines','Example: East at 08:00, Gate 4','Unknown: Ask the dispatcher for missing facts']
 const n=final?5:Math.min(5,3+Math.floor(j/3))
 return one('Write a prompt for the task below. Keep the field labels, name the route in Action and fill every line with at least two distinct words.',
  needed.slice(0,n).map(k=>k+': ').join('\n'),template.slice(0,n).join('\n'),'The checklist checks structure and the route. Read your exported wording critically and test it with a real model before reuse.',s=>{
   const f=fields(s),lines=needed.slice(0,n).map(k=>f[k.toLowerCase()]||'')
   const req=lines.map((v,i)=>[letters(v)>=2&&v.length>=7,'Write a specific '+needed[i]+' line with at least two different words.',needed[i]])
   req.push([lines[0].toLowerCase().includes(route.toLowerCase()),'Name '+route+' in the Action line.','Route'])
   req.push([unique(lines.map(x=>x.toLowerCase())).length===n,'Give each field its own instruction.','Distinct lines'])
   return check(req,lines.filter(Boolean).join('\n')||'The completed request will appear here.')
  },{source:goal+' · '+route+' · Fictional timetable',file:'prompt.md'})
}
function kiosk(j,final){
 const route=routes[j],when=time(j)
 const status=['Boarding','On time','Delayed','Full','No trips','Unavailable','On time','Cancelled','Delayed','Boarding'][j]
 const action=j===4?'Change date':j===5?'Retry':'View route'
 const answer='Route: '+route+'\nTime: '+(j===4||j===5?'Unknown':when)+'\nStatus: '+status+'\nButton: '+action
 const source='Route '+route+' · '+(j===4||j===5?'Time unknown':when)+' · '+status+' · '+action
 return one('Edit this mockup with the four field labels. Match the design brief. Keep the button text short.',
  final?'Route: \nTime: \nStatus: \nButton: ':'Route: West\nTime: 18:30\nStatus: Ready\nButton: Go',answer,'A clear screen shows the selected route, the right state and a useful next action.',s=>{
   const f=fields(s),expected=fields(answer)
   const title=[f.route||'Choose a route',f.time||'—',f.status||'No status',f.button||'…']
   return check(Object.keys(expected).map(k=>[(f[k]||'').toLowerCase()===expected[k].toLowerCase(),'Set '+k+' to '+expected[k]+'.',k]),title.join('\n'),{kiosk:title})
  },{file:'design.txt',source,files:s=>{
    const f=fields(s)
    return {'kiosk.html':'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Departure preview</title><style>body{background:#101627;color:#f0f8ff;font:20px system-ui;display:grid;place-items:center;min-height:90vh}main{padding:2rem;border:1px solid #446078;border-radius:1rem}strong{font-size:2.6rem;color:#61e4cd}button{padding:1rem;font-size:1rem;border-radius:.6rem}</style><main><small>DEMO · FICTIONAL SERVICE</small><h1>'+escape(f.route)+'</h1><strong>'+escape(f.time)+'</strong><p>'+escape(f.status)+'</p><button onclick="document.querySelector(\'details\').open=true">'+escape(f.button)+'</button><details><summary>Service notes</summary>Local mockup. No live schedule or reservation.</details></main></html>'}
  }})
}
const skillSlug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
export function parseSkill(s){
 const m=s.replace(/\r/g,'').trim().match(/^---\nname: ([^\n]+)\ndescription: ([^\n]+)\n---\n([\s\S]+)$/)
 return m?{name:m[1],desc:m[2],body:m[3]}:{name:'',desc:'',body:''}
}
function skill(j,final){
 const route=routes[j],slug=route.toLowerCase()+'-notice'
 const answer='---\nname: '+slug+'\ndescription: Draft a passenger notice when given a '+route+' trip record. Exclude booking requests.\n---\n\n1. Read the supplied route, departure time and gate.\n2. Mark missing values as unknown. Never invent times.\n3. Return a two-line notice with its source ID.'
 const intro='Use this portable subset. Keep the two plain YAML fields in order, with no extra punctuation in the name. Write three numbered steps for input, missing facts and output.'
 return one('Build a '+route+' notice skill. '+intro,
  '---\nname: '+(final?'':route+' Notice')+'\ndescription: \n---\n\n1. \n2. \n3. ',answer,'A trigger, a clear input and a checkable result make the procedure easier to test. Run the exported cases in your intended client.',s=>{
   const {name,desc,body}=parseSkill(s)
   const lines=body.split('\n').filter(x=>x.trim())
   return check([
    [!!name,'Keep the opening and closing --- lines. Supply name and description in order.','Metadata'],
    [name.length<=64&&skillSlug.test(name)&&!['true','false','null','yes','no','on','off'].includes(name)&&/[a-z]/.test(name),'Use a lowercase slug with single hyphens, such as '+slug+'.','Name'],
    [desc.length<=1024&&letters(desc)>=6&&desc.toLowerCase().includes(route.toLowerCase())&&/notice/i.test(desc)&&/^[a-zA-Z][a-zA-Z0-9 ,.'!?()-]+$/.test(desc),'Describe when to draft a '+route+' notice in six or more words. Use plain text without colons, tags or special formatting.','Trigger'],
    [lines.length===3&&lines.every((x,i)=>x.startsWith((i+1)+'. ')&&letters(x)>=4),'Write steps 1. 2. and 3. on separate lines. Give each at least three distinct words.','Procedure'],
    [/missing|unknown|absent|unavailable/i.test(lines[1]||''),'Mention missing or unknown data in step 2.','Gap policy']
   ],(name||'your-skill')+'/SKILL.md\n'+(desc||'Describe when to activate this skill.')+'\n\nThis is a format check. Review the meaning before using it.')
  },{source:'Text-only skill · '+route+' · Draft a notice without booking a seat.',file:'SKILL.md',files:s=>{
   const {name}=parseSkill(s)
   if(!skillSlug.test(name))return {}
   return {[name+'/SKILL.md']:s,[name+'/evals/evals.json']:JSON.stringify({skill_name:name,evals:[
    {id:1,prompt:'Prepare a '+route+' notice for 08:15, Gate 2, record T42.',expected_output:'Use the supplied time, gate, route and source.'},
    {id:2,prompt:'Draft a '+route+' notice from T43. No departure time supplied.',expected_output:'Make the missing time visible.'}]},null,2),'Selection-tests.txt':'Should activate — Draft a '+route+' ferry notice from a record.\nShould stay inactive — Book a seat on the '+route+' ferry.\nReview instructions and test in your host. This export installs nothing.'}
  }})
}
export function artifact(id,j,final=false){return [bulletin,prompt,kiosk,null,null,null,null,null,skill][id](j,final)}


function fit(j){
 const w=2+j%4,b=j%3,xs=[1,2,3,4],ys=xs.map(x=>w*x+b)
 return one('Fit the model y = weight × x + bias. Edit the two numbers until every training prediction matches. The last row checks an unseen input.',
 'Weight: 0\nBias: 0','Weight: '+w+'\nBias: '+b,'Each extra crate adds the weight. Subtract that contribution from a known time to find the bias.',s=>{
  const f=fields(s),a=Number(f.weight),z=Number(f.bias)
  if(!f.weight||!f.bias||![a,z].every(n=>Number.isFinite(n)&&Math.abs(n)<100))return result(false,'Enter two numbers between -99 and 99.','Waiting for both parameters.')
  const errors=ys.map((y,k)=>y-(a*xs[k]+z)),loss=errors.slice(0,3).reduce((n,e)=>n+e*e,0)/3
  return result(errors.every(e=>e===0),loss?'Compare consecutive targets for the weight, then adjust the starting offset.':'Check the last input.','Training loss (MSE)  '+Number(loss.toFixed(3))+'\nEach bar shows estimated minutes against the target.',xs.map((x,k)=>[(k===3?'Test · ':'')+x+(x===1?' crate':' crates'),(x*a+z)/ys[k],Number((x*a+z).toFixed(2))+' / '+ys[k]]),{model:{w:a,b:z,rows:ys}})
 },{source:'Crates → minutes · '+xs.slice(0,3).map((x,k)=>x+' → '+ys[k]).join('     '),file:'model.txt',adjust:['Weight','Bias'],files:s=>({'predict.py':'def predict(x):\n    return '+Number(fields(s).weight)+' * x + '+Number(fields(s).bias)+'\n'})})
}
function generator(j){
 const word=routes[j].toLowerCase(),n=2+j%4
 const answer=[...Array(n).fill(word+' east'),word+' west'].join('\n')
 return one('Train a word-pair model. Enter one short trip per line. Make '+word+' lead to east '+n+' times and west once, with no other continuations.',
 word+' west\n'+word+' east',answer,'The frequency of a continuation divided by all observed continuations gives its estimated probability.',s=>{
  const row=new Map()
  for(const line of s.split('\n')){
   const a=words(line)
   for(let i=0;i<a.length-1;i++)if(a[i]===word)row.set(a[i+1],(row.get(a[i+1])||0)+1)
  }
  const counts=[...row].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
  const total=counts.reduce((s,x)=>s+x[1],0)
  return result(row.size===2&&row.get('east')===n&&row.get('west')===1,'Count the word immediately after '+word+' on each line.','Most frequent continuation · '+word+' → '+(counts[0]?.[0]||'?')+'\nTies use alphabetical order. Each line is separate.',counts.slice(0,8).map(([w,c])=>[w,c/total,c+' of '+total+' · '+Math.round(c/total*100)+'%']))
 },{source:'Word model · Lowercase words and digits · No transformer or external model',file:'corpus.txt'})
}
function search(j){
 const r=routes[j],id='R'+(17+j)
 const docs=[r+' museum opens at 12:00',id+' '+r+' ferry departs at '+time(j),'Harbor ferry arrives at 16:00']
 const reference=r+' '+id+' ferry'
 return one('Write a search query that gives document B a unique lead with at least three matching words. Include the exact route code.',r,reference,'Distinct matching words count once each. A route code narrows the match.',s=>{
  const query=unique(words(s))
  const hits=docs.map(doc=>query.filter(t=>words(doc).includes(t)).length)
  return result(query.includes(id.toLowerCase())&&hits[1]>=3&&hits[1]>Math.max(hits[0],hits[2]),'Try the code, terminal and travel type from B.','Literal search · Repeated words only count once.',hits.map((h,i)=>['ABC'[i],h/Math.max(3,...hits),h+' matches']))
 },{source:docs.map((d,i)=>'ABC'[i]+' · '+d).join('\n'),file:'query.txt'})
}
function order(id,j){
 const a=sequences[id][j].split('|')
 const names=['Newsroom','Prompt lab','Prototype','Patch review','','','','Booking desk','Skill lab']
 const start=j%3,original=[...a.slice(start+1),...a.slice(0,start+1)]
 return one('Put the four steps in order for this rehearsal. Each arrow moves that line up. You can also edit the text.',original.join('\n'),a.join('\n'),'Start with '+a[0].toLowerCase()+'. Each step supplies evidence for the next.',s=>{
  const lines=s.trim().split('\n').map(x=>x.trim())
  const first=a.findIndex((v,i)=>v!==lines[i])
  return result(first===-1&&lines.length===4,'Check step '+(first===-1?4:first+1)+'. '+(first>0?'What should follow “'+a[first-1]+'”?':'Start by understanding the task or its current state.'),'Correctly placed steps · '+a.filter((v,i)=>v===lines[i]).length+' / 4',a.map((v,i)=>['Step '+(i+1),v===lines[i]?1:0,v===lines[i]?'In place':'Move']))
 },{source:names[id]+' · '+routes[j]+' · Complete all four steps once.',file:'workflow.txt',order:true})
}
function release(j){
 const cap=100+j*10,minimum=8+j%3
 const opts=[['A',cap-10,minimum-1,0],['B',cap,minimum,0],['C',cap+15,10,1]]
 const rows=opts.map(([n,...v],i)=>['ABC'[(i+j)%3],...v])
 const answer=rows[1][0]
 return one('Select one candidate by letter. Require at least '+minimum+' successful requests, no disclosures and a cost at or below '+cap+' credits.',
  '',answer,'Check each hard requirement. A fast or inexpensive candidate can still fail a mandatory rule.',s=>{
   const row=rows.find(x=>x[0]===s.trim().toUpperCase())
   if(!row)return result(false,'Choose A, B or C.','Choose a release to inspect.')
   const [key,cost,n,risk]=row
   return check([[n>=minimum,'Too few successful requests.','Quality'],[cost<=cap,'Over the credit limit.','Budget'],[risk===0,'A private disclosure blocks this release.','Privacy']],key+' · '+(cost/n).toFixed(2)+' credits per success')
  },{source:rows.slice().sort().map(x=>x[0]+' · '+x[1]+' credits · '+x[2]+'/10 correct · '+x[3]+' disclosures').join('\n'),buttons:['A','B','C'],file:'decision.txt'})
}
export function experiment(id,j){
 return id===4?fit(j):id===5?generator(j):id===6?search(j):id===9?release(j):order(id,j)
}

