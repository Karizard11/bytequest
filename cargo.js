import {fleet,chapters,langName,cargoKey} from './cargo-lessons'
import {trace} from './trace'
import {newManifest} from './fresh'
import {yardArt} from './cargo-art'
const $=id=>document.getElementById(id)
const pad=n=>String(n+1).padStart(2,'0')
const txt=(x,l)=>Array.isArray(x)?x[l]:x
const repr=(v,l)=>!l&&typeof v==='boolean'?(v?'True':'False'):JSON.stringify(v)
const pretty=(s,l)=>s==='no value'?'undefined':!l&&s==='null'?'None':!l&&s==='true'?'True':!l&&s==='false'?'False':s
export const cargoCount=(v,l)=>fleet.filter((_,i)=>v.wins[cargoKey(i,l)]).length
export function cargoFiles(v,out){
 for(let l=0;l<2;l++)fleet.forEach((m,i)=>{
  const solution=v.deployed[cargoKey(i,l)]
  if(!solution)return
  const file='Cargo/'+langName(l)+'/'+pad(i)
  out[file+(l?'.js':'.py')]=solution+'\n'
  out[file+'.md']='# '+m.title+'\n\n'+m.goal+'\n\n'+m.cases.map(x=>'- `sortCargo('+x.args.map(a=>repr(a,l)).join(', ')+')` → `'+repr(x.want,l)+'`').join('\n')
 })
}
export function yard({v,save,enter,esc,icon,show,desk,edit,runJob,award,fail,review,open,persistRound}){
 const i=v.cargo,l=v.track,m=fleet[i],ch=Math.floor(i/4),key=cargoKey(i,l),lang=langName(l),start=m.format(l,m.initial),answer=m.format(l,m.solution)
 const bonusKey='bonus_'+key,bonus=!!(v.wins[key]&&v.best[bonusKey]),draft=bonus?bonusKey:key
 const fresh=bonus?newManifest(m,i,v.best[bonusKey]):null
 const batch=fresh?.cases||m.cases,n=batch.length
 let guessing=bonus&&!v.notes[bonusKey],closeTrace
 const beginRound=()=>{
  const old=v.best[bonusKey]
  v.best[bonusKey]=1+((old||Math.floor(Math.random()*99000))+601)%99000
  delete v.notes[bonusKey]
  show('cargo')
 }
 const standard=()=>{delete v.best[bonusKey];delete v.notes[bonusKey];show('cargo')}
 const count=cargoCount(v,l)
 const reduce=save.reduce||matchMedia('(prefers-reduced-motion: reduce)').matches
 let active=true,clock,selected=0,facts=[],running=false,attempt=0
 enter(`<div class="yard ${reduce?'yCalm':''}">
  <div class="yTop"><button class="link" id="yardExit">${icon('arrow-left')} Island</button>
  <div class="yLine"></div><button class="subtle" id="yIndex">${icon('list')} Cargo Yard · ${count} / 20</button>
  <div class="stretch"></div><div class="ySwitch">${[0,1].map(a=>'<button data-track="'+a+'" aria-pressed="'+(a===l)+'">'+langName(a)+'</button>').join('')}</div></div>
  <div class="yGrid"><section class="yLeft"><div class="overline">${icon('boxes')} ${chapters[ch]} &nbsp; / &nbsp; ${pad(i)} of 20</div><h2>${m.title}</h2><p>${esc(m.goal)}</p>
   ${bonus?`<div class="newRound"><div class="overline">${icon('star')} Mystery shipment · ${v.wins[bonusKey]?'Star earned':'10 bonus XP'}</div><button class="link" id="standard10">Return to lesson</button></div>`:''}
   <div class="card yWorld">${yardArt(ch)}<div class="yPads">${batch.map((x,j)=>'<button aria-label="Inspect crate '+(j+1)+'" data-crate="'+j+'">'+pad(j)+'</button>').join('')}</div>
    <div class="yControls"><b id="yCrate"></b><div class="stretch"></div><button class="link" id="yReplay">${icon('play-circle')} Replay</button><button class="link" id="yStep">${icon('step-forward')} Step</button></div>
    <div id="yProbe"></div></div>
   <div class="yNav"><button id="yBack" class="link" ${i?'':'disabled'}>${icon('chevron-left')} Previous</button><div class="stretch"></div><button class="link" id="yNext">${i===19?'All missions':'Next mission'} ${icon('chevron-right')}</button></div>
  </section><div class="yRight"><div id="prediction10"></div>
  <div class="yLearn"><div class="overline">${icon('book-open')} How it works</div><p>${esc(m.teach)}</p>
   <details ${i===0?'open':''}><summary>Worked example</summary><pre>${esc(txt(m.sample,l))}</pre>${i===0?'<p>'+(l?'function gives the instruction its name. Curly braces enclose its steps.':'def starts a function definition. The colon introduces its steps. Indent each step with four spaces.')+' Keep the first line. Change the line starting with return.</p>':''}</details></div>
  ${desk('scanner.'+(l?'js':'py'),'Run belt').replace('<span id="line8">','<button class="subtle" id="trace10">'+icon('scan-search')+' Code steps</button><span id="line8">')}
  <button class="subtle bonus10" id="bonus10" ${!v.wins[key]?'hidden':''}>${icon('star')} ${bonus?'Shuffle shipment':v.wins[bonusKey]?'Mystery shipment · Star earned':'Mystery shipment · +10 XP'}</button>
  <details class="yHint"><summary>Get a hint</summary><p>${esc(txt(m.tip,l))}</p><details><summary>See one solution</summary><pre>${esc(answer)}</pre><p>Close this example and try writing the logic in your own words.</p></details></details>
  </div></div></div>`)
 function go(j,a=l){
  v.cargo=j;v.track=a;show('cargo')
 }
 function index(){
  open(`<div class="overline">${lang} · ${cargoCount(v,l)} / 20</div><h2>Cargo Yard</h2><p>Choose a shipment. Each mission earns 25 XP once per language. Switch languages at any time. Both drafts are saved. After a pass, clear a mystery shipment for a star and 10 more XP. Stars earned in this language · ${fleet.filter((_,a)=>v.wins['bonus_'+cargoKey(a,l)]).length} / 20.</p><div class="yList">${chapters.map((s,k)=>'<h3>'+s+'</h3>'+fleet.slice(k*4,k*4+4).map((q,b)=>{
   const a=k*4+b
   return '<button class="subtle" data-station="'+a+'">'+pad(a)+' &nbsp; '+q.title+'<span class="stretch"></span>'+(v.wins['bonus_'+cargoKey(a,l)]?icon('star'):v.wins[cargoKey(a,l)]?icon('circle-check'):icon('chevron-right'))+'</button>'
  }).join('')).join('')}</div>`)
  document.querySelectorAll('[data-station]').forEach(b=>b.onclick=()=>go(+b.dataset.station))
 }
 $('yardExit').onclick=()=>show('town')
 $('yIndex').onclick=index
 $('yBack').onclick=()=>go(Math.max(0,i-1))
 $('yNext').onclick=i===19?index:()=>go(i+1)
 document.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{if(+b.dataset.track!==l)go(i,+b.dataset.track)})
 const world=document.querySelector('.yWorld'),box=world.querySelector('.cargoBox'),pads=Array.from(world.querySelectorAll('[data-crate]'))
 function paint(j,slide=false){
  selected=j
  const f=facts[j],x=batch[j],state=f?(f.pass?'pass':'miss'):''
  $('yCrate').textContent='Crate '+pad(j)+' / '+n
  $('crateNumber').textContent=pad(j)
  $('scanStatus').textContent=running?'SCANNING':f?f.pass?'ACCEPTED':'CHECK':'READY'
  world.dataset.status=state
  if(!reduce&&slide&&box.animate){
   box.getAnimations().forEach(m=>m.cancel())
   box.animate([{transform:'translateX(65px)'},{transform:'translateX(310px)',offset:.44},{transform:'translateX(310px)',offset:.75},{transform:'translateX('+(f?.pass?'540':'310')+'px)'}],{duration:685,easing:'ease-out',fill:'forwards'})
  }else if(box.getAnimations)box.getAnimations().forEach(m=>m.cancel())
  pads.forEach((b,a)=>{
   b.setAttribute('aria-pressed',j===a)
   b.dataset.ok=facts[a]?facts[a].pass?'yes':'no':''
   b.textContent=(facts[a]?facts[a].pass?'✓ ':'× ':'')+pad(a)
  })
  const got=f?pretty(f.got,l):'—'
  $('yProbe').innerHTML=`<div class="yInput">${m.names.map((p,a)=>'<code>'+p+' = '+esc(repr(x.args[a],l))+'</code>').join('')}</div>
   <div class="yResult"><div>Target<b>${guessing?'?':esc(repr(x.want,l))}</b></div><div>Your return<b>${esc(got)}</b></div></div>
   <p>${guessing?'What should this function return for the first crate? Make a prediction to unlock this batch.':esc(x.why)}</p>`
 }
 function stop(){clearTimeout(clock);clock=null;$('yReplay').innerHTML=icon('play-circle')+' Replay'}
 function replay(k){
  paint(k,true)
  if(k+1===n)return stop()
  $('yReplay').innerHTML=icon('square')+' Pause'
  clock=setTimeout(()=>replay(k+1),reduce?1500:1050)
 }
 $('yReplay').onclick=()=>clock?stop():replay(0)
 $('yStep').onclick=()=>{stop();paint((selected+1)%n,true)}
 pads.forEach((b,j)=>b.onclick=()=>{stop();paint(j,true)})
 function reset(){attempt++;facts=[];running=false;stop();paint(selected);$('yReplay').disabled=true}
 async function submit(source){
  if(guessing)return
  reset()
  const seq=attempt
  running=true
  $('exec8').disabled=true
  const fb=$('feedback8')
  fb.className='';fb.textContent='Scanning '+n+' crates…'
  paint(selected)
  const res=await runJob({lang},source,{observe:true,expr:'sortCargo',rows:batch.map(x=>[x.args,x.want])})
  if(!active||res.canceled||seq!==attempt)return
  $('exec8').disabled=false;running=false
  facts=(res.evidence||[]).slice(0,n)
  const missed=batch.findIndex((_,k)=>!facts[k]?.pass)
  const ok=missed<0&&!res.error
  const hits=facts.filter(f=>f.pass).length
  $('yReplay').disabled=!facts.length
  paint(missed<0?0:missed,true)
  const printed=res.printed?'<details><summary>Printed output</summary><pre>'+esc(res.printed)+'</pre></details>':''
  if(!ok){
   fail(key)
   let why=String(res.error||'The scanner did not receive every answer.')
   if(facts.length===n&&missed!==-1){
    const got=pretty(facts[missed].got,l)
    why=['None','undefined'].includes(got)?'The scanner did not receive a return value. Use return inside the function. Printing only writes to the console.':'Crate '+pad(missed)+' returned '+got+'. Expected '+repr(batch[missed].want,l)+'. '+batch[missed].why
   }else if(/SyntaxError|IndentationError|unexpected token/i.test(why))why+=' '+(l?'Check the braces, quotes and parentheses.':'Check the colon after the function header and indent the body by four spaces.')
   else if(/not defined|NameError/.test(why))why+=' Match each name to the function header, including uppercase letters.'
   fb.className='bad8'
   fb.innerHTML='<b>'+hits+' / '+n+' crates passed</b><p>'+esc(why)+'</p>'+printed
   return
  }
  const old=!!v.wins[draft]
  if(!bonus)v.deployed[key]=source
  delete v.miss[key];award(draft)
  $('bonus10').hidden=false
  if(bonus){
   fb.className='ok8'
   fb.innerHTML=`<b>${n} / ${n} accepted · ${old?'Star retained':'+10 XP'}</b><p>${v.notes[bonusKey]===1?'Your prediction and your function agree.':'Your function handled the new shipment. Compare the first crate with your prediction.'} Try a fresh batch or return to the lesson. Your original code is saved separately.</p><div class="wTools"><button class="primary" id="roll10">New batch</button><button class="subtle" id="return10">Return to lesson</button></div>`
   $('roll10').onclick=beginRound;$('return10').onclick=standard
   return
  }
  $('yIndex').innerHTML=icon('list')+' Cargo Yard · '+cargoCount(v,l)+' / 20'
  fb.className='ok8'
  const next=fleet.findIndex((m,a)=>!v.wins[cargoKey(a,l)])
  fb.innerHTML=`<b>${n} / ${n} accepted · ${old?'Already cleared':'+25 XP'}</b><p>${next===-1?'All 20 '+lang+' shipments delivered!':i%4===3&&fleet.slice(i-3,i+1).every((_,a)=>v.wins[cargoKey(i-3+a,l)])?chapters[ch]+' complete!':'Your function passed every crate. Choose Replay to follow each result.'}</p>${printed}<div class="wTools"><button id="yContinue" class="primary">${next<0?'See portfolio':'Continue'} ${icon('arrow-right')}</button><button class="subtle" id="yReview">Code review</button><button class="link" id="yOther">Try ${langName(1-l)}</button></div>`
  $('yContinue').onclick=()=>next<0?show('bag'):go(i<19&&!v.wins[cargoKey(i+1,l)]?i+1:next)
  $('yOther').onclick=()=>go(i,1-l)
  $('yReview').onclick=()=>review(source,lang,key,{goal:m.goal,answer})
 }
 const pos=start.indexOf('\n')+5
 const ed=edit(lang,draft,bonus?(v.deployed[key]||start):start,submit,bonus?0:i===0?start.indexOf('0'):pos,!bonus&&i===0?1:0,reset)
 $('trace10').onclick=()=>{
  stop();closeTrace?.()
  closeTrace=trace({source:ed.state.doc.toString(),l,x:batch[selected],esc,icon,open,repr,caption:'Crate '+pad(selected)})
 }
 $('bonus10').onclick=beginRound
 if(bonus)$('standard10').onclick=standard
 function lock(value){
  guessing=value
  for(const b of [...pads,$('yStep'),$('trace10'),$('exec8')])b.disabled=value
 }
 if(guessing){
  lock(true)
  $('prediction10').innerHTML=`<div class="overline">${icon("sparkles")} Predict the first label</div><p>What should the scanner return?</p><code>sortCargo(${esc(batch[0].args.map(a=>repr(a,l)).join(", "))})</code><div class="guess10">${fresh.options.map((q,a)=>'<button class="subtle" data-guess="'+a+'">'+esc(repr(q,l))+'</button>').join('')}</div>`
  document.querySelectorAll('[data-guess]').forEach(b=>b.onclick=()=>{
   const correct=JSON.stringify(fresh.options[+b.dataset.guess])===JSON.stringify(batch[0].want)
   v.notes[bonusKey]=correct?1:2
   lock(false);paint(0)
   persistRound()
   $('prediction10').innerHTML='<b>'+(correct?'Correct. ':'Let’s work through it. ')+'</b>'+esc(batch[0].why)
   $('feedback8').textContent='Run belt to test this batch. Code steps follows one crate through your program.'
  })
 }
 $('feedback8').textContent=guessing?'Choose a prediction first. A wrong guess costs nothing.':bonus?'Test your function on these five new crates.':i===0?'Run the starter to see where zero fails. Edit it, then run again.':'Run with Ctrl or Command + Enter. Select a crate to inspect its inputs.'
 reset()
 return ()=>{active=false;clearTimeout(clock);closeTrace?.()}
}

