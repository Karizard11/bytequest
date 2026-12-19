
import {explain} from './cap-batch'
import {contracts,projectFiles,runName} from './cap-files'
const $=id=>document.getElementById(id)
const key=(i,j)=>'job18_'+i+'_'+j, delivered=i=>'delivery18_'+i
const ready=(v,i,j)=>v.drafts[key(i,j)]!=null&&v.drafts[key(i,j)]===v.deployed[key(i,j)]
export function nextPhase(v,i){
 const j=contracts[i].steps.findIndex((s,n)=>!ready(v,i,n))
 return j<0?5:j
}
export function portfolioCaps(v,only){
 const out={}
 contracts.forEach((p,i)=>{
  if(only!=null&&only!==i||!v.wins[delivered(i)])return
  const saved=j=>v.deployed['ship18_'+i+'_'+j]
  const code=p.steps.map((_,j)=>saved(j))
  if(code.some(x=>!x)||!saved('report'))return
  let extra
  try{extra=JSON.parse(saved('case'))}catch{return}
  if(!Array.isArray(extra)||!Array.isArray(extra[0])||extra[0].length!==p.steps[4].args.length||!extra[0].every(Number.isSafeInteger)||!/^(-?\d+|[A-Za-z]+)$/.test(String(extra[1])))return
  for(const [file,text] of Object.entries(projectFiles(p,code,extra,saved('report'))))out['Capstones/'+p.id+'/'+file]=text
 })
 return out
}
export function capDesk({v,enter,esc,icon,menu,show,actions,edit,desk,runJob,exportFiles,award,refresh,outline,courses}){
 const course=p=>courses.find(c=>p.links[0]===c.id)
 const nav=(i,j=nextPhase(v,i))=>{v.contract=i;v.phase=j;show('contract')}
 if(v.view==='caps'){
  enter(menu('Project studio','studio')+`<section class="capHead"><div class="overline">Client work · Offline simulations</div><h1>Field capstones</h1><button data-act="clients" class="link">Explore 147 course capstones ${icon('arrow-right')}</button>
  <p>Build four components, connect them and prove your design with a test of your own. Respond to an incident and ship a runnable program.</p>
  <div class="leaf8">${['All projects','Devices','Communications','Applications','Delivered'].map((s,j)=>`<button class="subtle" data-category18="${j}">${s}</button>`).join('')}</div></section><div id="tiles18"></div>`)
  actions()
  const group=i=>i<3?1:i<8?2:3
  function draw(category){
   document.querySelectorAll('[data-category18]').forEach(b=>{b.classList.toggle('on',+b.dataset.category18===category);b.setAttribute('aria-pressed',+b.dataset.category18===category)})
   $('tiles18').innerHTML=contracts.map((p,i)=>{
    const c=course(p),won=v.wins[delivered(i)],count=p.steps.filter((_,j)=>ready(v,i,j)).length
    if(category===4?!won:category&&group(i)!==category)return ''
    return `<button class="capTile" data-project18="${i}" style="--project:${c.color}"><span class="overline">${icon(c.icon)} ${c.name} · ${p.lang}</span>
     <h3>${p.title}</h3><small>${p.client}</small><p>${p.brief}</p>
     <span class="meter"><i style="width:${count*20}%"></i></span><b>${won?'Delivered · Open':count?'Resume · '+count+'/5 tested':'Start project · 150 XP'} ${icon('arrow-right')}</b></button>`
   }).join('')||'<p>Pass a field trial to add a project here.</p>'
   $('tiles18').querySelectorAll('button').forEach(b=>b.onclick=()=>nav(+b.dataset.project18))
  }
  document.querySelectorAll('[data-category18]').forEach(b=>b.onclick=()=>draw(+b.dataset.category18))
  draw(0)
  return
 }
 const i=v.contract,p=contracts[i],j=v.phase,s=p.steps[j],c=course(p),last=p.steps[4]
 const k=n=>key(i,n),src=n=>v.drafts[k(n)]??p.steps[n].starter
 const full=()=>p.steps.map((_,n)=>src(n)).join('\n\n')
 const head=menu('All capstones','caps')+`<div class="cityHead"><div><div class="overline">${p.client} · ${p.lang}</div><h1>${p.title}</h1></div>
 <div class="leaf8"><button class="subtle" id="prep18">${icon(c.icon)} Review ${c.name}</button>${v.wins[delivered(i)]?'<button id="download18" class="primary">Export last delivery</button>':''}</div></div>
 <div class="steps8 capSteps">${['01','02','03','04','05','06'].map((n,a)=>`<button class="subtle ${j===a?'on':''}" data-phase18="${a}" ${j===a?'aria-current="step"':''}>${(a===5?v.wins[delivered(i)]:ready(v,i,a))?icon('check'):n} ${a===5?'Field trial':a===4?'Integrate':p.steps[a].name}</button>`).join('')}</div>`
 function mount(body){
  enter(head+'<div class="wWorkbench capWork" id="capWork">'+body+'</div>')
  actions()
  $('prep18').onclick=()=>outline(c)
  if($('download18'))$('download18').onclick=()=>exportFiles(portfolioCaps(v,i))
  document.querySelectorAll('[data-phase18]').forEach(b=>b.onclick=()=>nav(i,+b.dataset.phase18))
 }
 const criterion=`<details ${!j?'open':''}><summary>Client brief &amp; assumptions</summary><p>${p.brief}</p><p>${p.limit}</p></details>`
 const execute=(step,code,rows)=>runJob({lang:p.lang},code,{expr:step.name,rows},document.createElement('div'))
 const output=r=>`<pre>${esc(r.output)}</pre>`
 if(s){
  const integration=j===4,initial=s.starter,from=initial.indexOf(p.ext==='py'?'#':'//')
  const help=integration?'<details open><summary>Earlier components</summary>'+p.steps.slice(0,4).map((a,n)=>`<details><summary>${a.name}(${a.args.join(', ')})</summary>${a.task}<pre>${esc(src(n))}</pre></details>`).join('')+'</details>':''
  mount(`<section class="card wBrief"><div class="overline">${integration?'Integration':'Component '+(j+1)+' of 4'} · 10 XP</div>
    <h2>${s.label}</h2><p>${s.task}</p>${criterion}${help}
    <details open><summary>Test cases · ${s.checks.length}</summary><pre>${s.checks.map(([a,y])=>s.name+'('+a.join(', ')+') → '+JSON.stringify(y)).join('\n')}</pre></details>
    <details><summary>Engineering hint</summary><p>${s.hint}</p></details>
    <details><summary>Worked solution</summary><p>${s.hint}</p><pre>${esc(s.answer)}</pre></details></section>`+desk(s.name+'.'+p.ext,integration?'Run integration':'Test component'))
  const page=$('capWork'),button=$('exec8'),feedback=$('feedback8'),tab=document.querySelector('[aria-current="step"][data-phase18]')
  let rev=0
  function fail(text){feedback.textContent=text;feedback.className='bad8';button.disabled=false}
  edit(p.lang,k(j),initial,async code=>{
   const version=++rev
   if(integration&&nextPhase(v,i)<4)return fail('Test component '+(nextPhase(v,i)+1)+' first. Integration runs your four saved components together.')
   button.disabled=true;feedback.textContent='Running checks…'
   const result=await execute(s,integration?full():code,s.checks)
   if(!page.isConnected||version!==rev)return
   button.disabled=false
   if(result.error){
    fail(result.error+'  '+s.hint)
    feedback.insertAdjacentHTML('beforeend',output(result))
    return
   }
   v.deployed[k(j)]=code
   award(k(j))
   tab.innerHTML=icon('check')+' '+(j===4?'Integrate':s.name)
   feedback.className='ok8'
   feedback.innerHTML=`<b>${s.checks.length} checks passed</b> <button id="next18" class="primary">${j===4?'Field trial':p.steps[j+1].label} ${icon('arrow-right')}</button><p>${s.hint}</p>${output(result)}`
   $('next18').onclick=()=>nav(i,j+1)
  },from,initial.length-from-(p.ext==='py'?0:2),()=>{
   rev++
   tab.textContent='0'+(j+1)+' '+(integration?'Integrate':s.name)
   if(j<4){delete v.deployed[k(4)];document.querySelector('[data-phase18="4"]').textContent='05 Integrate'}
  })
  return
 }
 const missing=nextPhase(v,i)
 if(missing<5){
  mount(`<section class="card wBrief"><h2>Prepare for acceptance</h2><p>Pass all five stages on the current draft. Editing a component requires a fresh integration run.</p><button class="primary" id="fix18">Test ${p.steps[missing].name}</button></section>`)
  $('fix18').onclick=()=>nav(i,missing)
  return
 }
 const order=[0,1,2].map(n=>(n+i+1)%3),d=v.drafts
 mount(`<section class="card wBrief"><div class="overline">Acceptance · 100 XP on first delivery</div><h2>Test a new situation</h2>
  <p>Choose a different set of whole numbers. Predict the result before running your program. Three additional client cases will run too.</p>
  ${criterion}<details open><summary>Interface &amp; examples</summary><p>${last.task}</p><pre>${last.checks.map(([a,y])=>a.join(', ')+' → '+y).join('\n')}</pre></details>
  <label>${last.args.join(', ')}<input id="args18" autocomplete="off" maxlength="140" placeholder="Comma-separated integers"></label>
  <label>Expected result<input id="expect18" maxlength="30" placeholder="Number or text without quotes"></label></section>
  <section class="card wDesk wBrief"><div class="overline">Incident review</div><h2>Operator handover</h2><p>${p.incident}</p>
   ${order.map(n=>`<label class="capChoice"><input type="radio" name="incident18" value="${n}">${p.choices[n]}</label>`).join('')}
   <label>Explain a design choice and a limitation for the next engineer.<textarea id="note18" rows="3" maxlength="1800" placeholder="I chose … because …  Before release, check …"></textarea></label>
   <button class="primary" id="run18">${icon('play')} Run field trial</button>
   <div class="out8" id="trial18" role="status"></div></section>`)
 const button=$('run18'),log=$('trial18')
 let rev=0
 function change(){rev++;button.disabled=false;log.replaceChildren();refresh()}
 for(const id of ['args18','expect18','note18']){
  const field=$(id)
  field.value=d[k(id)]||''
  field.oninput=()=>{d[k(id)]=field.value;change()}
 }
 document.querySelectorAll('[name="incident18"]').forEach(b=>{
  b.checked=b.value===d[k('incident')]
  b.onchange=()=>{d[k('incident')]=b.value;change()}
 })
 button.onclick=async()=>{
  const version=++rev
  const fail=text=>{button.disabled=false;log.className='out8 bad8';log.textContent=text;log.scrollIntoView({block:'nearest'})}
  const parts=$('args18').value.split(',').map(x=>x.trim())
  if(parts.length!==last.args.length||parts.some(x=>! /^-?\d{1,6}$/.test(x)))return fail('Enter '+last.args.length+' whole numbers of up to six digits each, separated by commas.')
  const values=parts.map(Number)
  if(last.rows.some(([a])=>a.join()===values.join()))return fail('This case already exists. Change at least one value.')
  const raw=$('expect18').value.trim(),note=$('note18').value.trim()
  if(!/^(-?\d{1,14}|[A-Za-z]+)$/.test(raw))return fail('Predict a whole number or a single status word.')
  if(d[k('incident')]!=='0')return fail('Review the incident and choose a response that addresses the cause. '+p.limit)
  if(note.length<30)return fail('Add a handover of at least 30 characters. Include your reasoning and one assumption to verify.')
  const extra=[values,/^-?\d+$/.test(raw)?Number(raw):raw]
  button.disabled=true;log.className='out8';log.textContent='Checking your prediction…'
  const stale=()=>!log.isConnected||rev!==version
  const ref=await execute(last,p.steps.map(a=>a.answer).join('\n\n'),[extra])
  if(stale())return
  if(ref.error)return fail('Prediction needs review. '+ref.error+' '+last.hint)
  const report=[p.title,p.client,'','Regression checks']
  for(const step of p.steps){
   const rows=step===last?[...step.rows,extra]:step.rows
   log.textContent='Testing '+step.name+'…'
   const r=await execute(step,full(),rows)
   if(stale())return
   if(r.error)return fail(step.label+' · '+r.error+' '+step.hint)
   report.push(step.name+' · '+rows.length+' passed',r.output)
  }
  const outcomes=[...last.rows,extra].map(([a,y])=>a.join(', ')+' → '+y+' · '+explain(p,y))
  report.push('','Operator report',last.args.join(', '),...outcomes,'','Incident',p.incident,p.choices[0],'','Engineer note (self-assessed)',note)
  const save=(key,value)=>v.deployed['ship18_'+i+'_'+key]=value
  p.steps.forEach((_,n)=>save(n,src(n)))
  save('case',JSON.stringify(extra));save('report',report.join('\n').slice(-16000))
  award(delivered(i))
  log.className='out8 ok8'
  log.innerHTML=`<h3>Accepted · ${p.steps.reduce((n,a)=>n+a.rows.length,1)} checks passed</h3><p>Your case returned ${esc(raw)} · ${esc(explain(p,extra[1]))}. Saved to Portfolio. See README.md to run ${runName(p)} or process a CSV with batch.py.</p><button id="export18" class="primary">${icon('download')} Export delivery</button><details><summary>Operator report</summary><pre>${esc(last.args.join(', ')+'\n'+outcomes.join('\n'))}</pre></details><details><summary>Test report &amp; handover</summary><pre>${esc(report.join('\n'))}</pre></details>`
  $('export18').onclick=()=>exportFiles(portfolioCaps(v,i))
  log.scrollIntoView({block:'nearest'})
 }
}

