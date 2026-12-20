import {courseTier} from "./course-search"
import {fieldExtension} from './field-course'
import {extensions} from './ops-course'
import {gameReward,sideGame,level,canEquip,outfits,outfitLevels} from './src/state/rewards'
import {clientDesk} from './client-desk'
import {clients,clientPortfolio,delivered} from './client-files'
import {capDesk,portfolioCaps} from './cap-ui'
import {contracts} from './contracts'
import {bayView,bayFiles} from './src/island/bay'
import {sea} from './sea'
import {rally} from './rally'
import {homes,lights,chart,solve} from './tides'
import {yard,cargoCount,cargoFiles} from './cargo'
import {fleet,langName} from './cargo-lessons'
import {mapView,palette} from './island'
import {archive,tours,tiers,langFile,audit,damaged,kitFiles} from './voyage'
import {restoreFerry} from './src/state/progress'
import {names,symbols,tree,roles,bosses,impacts,checkCode,schema} from './missions'
import {courses} from './catalog'
import {editor} from './editor'
import {executeLesson} from './runner'
const $=id=>document.getElementById(id), esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const all=(s,f)=>document.querySelectorAll(s).forEach(f)
const pad=i=>String(i+1).padStart(2,'0'),wait=n=>new Promise(r=>setTimeout(r,n))
const entries=courses.flatMap(c=>c.lessons.map((l,i)=>[c,i,l.key]))
import {programText,extension} from './island-languages'
const labs=[['Python','print("Hello, island!")','py'],['JavaScript','console.log([2,3,4].map(n=>2*n))','js'],['SQL','SELECT * FROM pilots;','sql'],['HTML','<h1>Welcome aboard</h1>','html'],['React','function App() { return <h1>Harbor</h1> }','jsx'],['Three.js',bosses[6].answer,'js'],['Scientific Python','import numpy as np\nprint(np.mean([3,5,10]))','py'],['Machine learning','from sklearn.linear_model import LinearRegression\nm = LinearRegression().fit([[0],[1],[2]], [1,3,5])\nprint(m.predict([[3]]))','py'],['Solar · pvlib','import pvlib as pv\nprint(pv.pvsystem.pvwatts_dc(500,25,400,-0.004))','py'],['Rust','let mut cells = 3;\ncells += 2;\nprintln!("{}", cells);','rs'],['Go','queue := []int{2, 5}\nfmt.Println(len(queue))','go'],['Lua','local hero = {points = 8}\nprint(hero.points)','lua'],['Ruby','scores = [3, 5, 7]\nputs scores.sum','rb'],['PHP','$seats = 4;\necho $seats * 5;','php']]
import {library,earned} from './src/curriculum/catalogue'
export function createVoyage({v,save,xp,send,open,icon,refresh,saveDraft,tone,lesson,outline,visitPort,enter,tools,studyProgram}){
 let leaveSea,ed,job,unmap,leaveYard,message,serial=0,angle=0,filter=-1,term='',scope=-1,token=0
 const wins=v.wins,won=i=>!!wins['b'+i],unitDone=(i,j)=>wins['r'+i+'_'+j]
 const completed=()=>bosses.filter((_,i)=>won(i)).length
 const levels=()=>names.map((_,i)=>+won(i)+homes[i].filter(j=>lights(v,save,courses[j]).active).length+tours.filter((k,n)=>k.loc===i&&wins['p'+n]).length+tree[i].filter(j=>courses[j].lessons.every(l=>save.academy.marks[l.key]===7)).length)
 function clear(){
  leaveSea?.();leaveSea=null;leaveYard?.();leaveYard=null;serial++;token++;ed?.destroy();ed=null;job?.cancel();job=null;unmap?.();unmap=null
  if(message)window.removeEventListener('message',message)
  message=null
 }
 const award=k=>{
  let sparkAward=0
  if(!wins[k]){
   wins[k]=true
   if(sideGame(k))sparkAward=gameReward(v.rewards)
   else if(k.startsWith("sunrise_")){
    v.rewards.sparks+=2
    v.rewards.badges.island=true
   }
   tone(720,.12);tone(990,.15,.12)
  }
  refresh()
  return sparkAward
 }
 const fail=k=>{v.miss[k]=(v.miss[k]||0)+1;refresh()}
 const btn=(a,title,ic,css='subtle')=>`<button class="${css}" data-act="${a}">${ic?icon(ic):''}${title}</button>`
 function menu(title,back='town'){
  return `<div class="wMenu">${btn(back,title,'arrow-left','link')}<div class="stretch"></div>${btn('shift','Dispatch','gauge','link')}${btn('sandbox','Sandbox','terminal','link')}${btn('bag','Portfolio','backpack','link')}</div>`
 }
 function cargo(){
  leaveYard=yard({persistRound:refresh,v,save,enter,esc,icon,show,desk,edit,runJob,award,fail,review,open})
 }
 function clientsView(){clientDesk({v,enter,esc,icon,menu,show,actions,edit,desk,runJob,exportFiles,award,refresh,outline,courses})}
 function caps(){capDesk({v,enter,esc,icon,menu,show,actions,edit,desk,runJob,exportFiles,award,refresh,outline,courses})}
 function show(view){
  v.view=view
  ;({bay,bayJobs:bay,bayLearn:bay,bayBug:bay,bayLab:bay,bayGames:bay,bayDegree:bay,town,city,rally:race,cargo,studio,caps,clients:clientsView,client:clientsView,contract:caps,kit,boss,ferry,sandbox,bag,shift,jobs:studio}[view]||town)()
 }
 const note=(title,msg)=>open('<h2>'+esc(title)+'</h2><p class="wNote">'+esc(msg)+'</p>')
 const exportFiles=files=>archive(files,send,note)
 function actions(){
  all('#v8 [data-act]',b=>b.onclick=()=>{
   let [a,j]=b.dataset.act.split(':'),i=+j
   if(a==='pick'){v.district=i;return show('city')}
   if(a==='read')return outline(courses[i])
   if(a==='track26')return outline(library[55+i])
   if(a==='course'){v.kit=i;v.unit=tours[i].units.findIndex((_,j)=>!unitDone(i,j));if(v.unit<0)v.unit=tours[i].units.length;return show('kit')}
   if(a==='unit'){v.unit=i;return show('kit')}
   if(a==='group'){scope=i;term='';filter=-1;return show('studio')}
   if(a==='challenge'){v.district=i;return show(i?'boss':'ferry')}
   if(a==='practice'){
    if(/^cargo[01]_[0-9]+$/.test(j)&&fleet[+j.split('_')[1]]){v.track=+j[5];v.cargo=+j.split('_')[1];return show('cargo')}
    const e=entries.find(x=>x[2]===j)
    if(e){delete v.notes[j];return lesson(e[0],e[1],2)}
    if(/^r\d+_\d+$/.test(j)&&tours[j.slice(1).split('_')[0]]){[v.kit,v.unit]=j.slice(1).split('_').map(Number);return show('kit')}
    if(/^b[0-7]$/.test(j)){v.district=+j[1];return show(v.district?'boss':'ferry')}
    return
   }
   if(a==='day'){v.night=!v.night;return show('city')}
   if(a==='flat'){v.flat=!v.flat;return show('city')}
   if(a==='look'){angle=i;return show('city')}
   if(a==='outfit'){v.gear=i;return show('bag')}
   if(a==='laboratory'){v.language=i;return show('sandbox')}
   if(a==='trace')return trace()
   if(a==='showCode')return downloadKit(i)
   show(a)
  })
 }
 function drawWorld(){
  const el=$('city8');if(!el)return
  unmap?.()
  const prefs={save,flags:level(xp())>=5,docked:v.notes.lastSail===2,night:v.night,flat:v.flat,gear:v.gear,levels:levels(),angle,selected:v.district}
  const end=mapView(el,prefs,send,i=>{angle=prefs.angle;v.district=i;show('city')},names)
  unmap=()=>{end();el.querySelectorAll('.pin8').forEach(b=>b.remove())}
 }
 function voyageGame(fn){leaveSea=fn({v,save,enter,esc,icon,courses,menu,show,actions,btn,visitPort,open,tone,lesson,outline,refresh,award})}
 const cam={angle:.28,mode:0,zoom:1}
 function bay(){leaveSea=bayView({v,save,studyProgram,icon,enter,esc,refresh,show,open,edit,desk,runJob,award,exportFiles,outline,courses,lesson,tone,tools,cam})}
 function town(){voyageGame(sea)}
 function race(){voyageGame(rally)}
 function city(){
  const d=v.district,b=bosses[d],num=completed(),k=tours.filter(t=>t.loc===d)
  const growth=tree[d].reduce((n,id)=>n+courses[id].lessons.filter(l=>save.academy.marks[l.key]===7).length,0)
  const r=Object.keys(v.miss).sort((a,b)=>v.miss[b]-v.miss[a])[0],e=entries.find(x=>x[2]===r)
  const [ii,jj]=r?.slice(1).split('_')||[]
  const label=r?.startsWith('cargo')?langName(+r[5])+' · '+fleet[+jj]?.title:e?e[0].lessons[e[1]].title:r?.startsWith('b')?bosses[+ii]?.name:tours[ii]?.units[jj]?.topic
  const action=d===0&&!v.ferry?'Start my first shift':won(d)?'Replay project':d===0?'Continue ferry':'Take challenge'
  enter(`<div class="cityHead"><div><div class="overline">${icon('compass')} Byte Islands · ${num} / 8 districts restored</div><h1>${num===8?'Your city is running':'Build your island'}</h1><div id="return11"></div></div>
   <div class="wTools">${btn('town','Sea chart','map')}${btn('cargo','Cargo Yard','boxes','subtle yEntry')}${btn('shift','Dispatch','gauge')}${btn('sandbox','Sandbox','terminal')}${btn('bag','Portfolio','backpack')}</div></div>
   <div class="wGrid"><div class="cityLeft"><div id="city8"><canvas aria-label="Island map. Drag to rotate or use the numbered stops."></canvas>
    <div class="cityBar">${btn('day',v.night?'Day':'Night',v.night?'sun':'moon')}${btn('look:0','Reset view','rotate-ccw')}${window.QUEST_NATIVE?btn('flat',v.flat?'Unreal 3D':'Map view','map'):''}</div><span class="drag8">${v.notes.lastSail===2?"Ferry held · ":""}Drag to orbit</span></div>
    <div class="wDistricts">${names.map((s,i)=>`<button data-act="pick:${i}" class="${d===i?'chosen':''}" style="--accent:${palette[i]}">${icon(won(i)?'circle-check':symbols[i],palette[i])}<span>${s}</span><small>${pad(i)}</small></button>`).join('')}</div></div>
    <section class="citySide" style="--accent:${palette[d]}"><div class="districtIcon">${icon(symbols[d])}</div>
    <div class="overline">${names[d]} · ${won(d)?'Restored':'District '+pad(d)}</div>
    <h2>${b.name}</h2><p>${won(d)?impacts[d]:roles[d]+'. '+(d===0?'Start with five small Python puzzles. No experience needed.':b.goal)}</p>
    <div class="wReward">${icon('zap')} ${b.tool} · ${won(d)?'100 XP earned':'100 XP'}</div>${btn('challenge:'+d,action,'play','primary')}
    <div class="wRule"></div><div class="wSub">Skill tree <span>${growth} lessons complete</span></div>
    <div class="leaf8">${tree[d].map(ci=>btn('read:'+ci,esc(courses[ci].name),null)).join('')}</div>
    ${btn('group:'+d,'Explore '+k.length+' project tracks','arrow-right','link')}</section></div>
    ${r?`<aside class="wAlert">${icon('rotate-ccw')}<b>Try it again</b> ${esc(label||'Review the last challenge')}<div class="stretch"></div>${btn('practice:'+r,'Practice','play')}<button id="later8">Dismiss</button></aside>`:''}
    <div class="wFoot">${btn('studio','45 project tracks','hammer','link')}<span>${tours.filter((_,i)=>wins['p'+i]).length} complete</span><div class="stretch"></div><span>${num<2?'Restore two districts to unlock a gold suit.':num<4?'Restore four districts to unlock a violet suit.':num<6?'Restore six districts to unlock a drone.':'Open Portfolio to choose your gear.'}</span></div>`)
  actions();drawWorld();if(r)$('later8').onclick=()=>{delete v.miss[r];city()}
 }
 function studio(){
  enter(menu('Island')+`<div class="cityHead"><div><div class="overline">45 tracks · 4,500 activities · 157 client & field capstones</div><h1>Project studio</h1></div><input id="filter8" type="search" placeholder="Find a stack or skill" aria-label="Find a project"></div><div class="capBanner clientEntry"><span><h3>147 course capstones</h3><small>Three client projects for each core course. Test your code and deliver a working solution.</small></span>${btn('clients','Browse course capstones','hammer','primary')}</div><p>Open a track to work through ten chapters. Every track checks your code here in the browser. Some also include a full project you can download and run on your computer.</p><div class="capBanner">${btn('caps','10 field capstones','hammer','subtle')}<span>Take on a client brief. Write and test a complete program, resolve an incident and export your work.</span></div><div class="filters8" id="tiers8"></div><div id="studioSummary11" hidden><span role="status"></span><button class="link" id="clearProject11">Clear filters ${icon('x')}</button></div><div class="studioCards"></div>`)
  $('filter8').value=term
  const draw=()=>{
   $('tiers8').innerHTML=['All levels',...tiers].map((s,i)=>`<button class="subtle ${filter===i-1?'on':''}" aria-pressed="${filter===i-1}" data-tier="${i-1}">${s}</button>`).join('')+`<select id="place8" aria-label="Choose a district">${['All districts',...names].map((s,i)=>'<option value="'+(i-1)+'" '+(scope===i-1?'selected':'')+'>'+s+'</option>').join('')}</select>`
   $('place8').onchange=()=>{scope=+$('place8').value;draw()}
   all('[data-tier]',b=>b.onclick=()=>{filter=+b.dataset.tier;draw()})
   document.querySelector('.studioCards').innerHTML=tours.map((k,i)=>{
    if(filter>=0&&filter!==k.tier||scope>=0&&scope!==k.loc||![k.name,k.goal,k.file,...k.units.map(u=>u.topic)].join(' ').toLowerCase().includes(term.trim().toLowerCase()))return ''
    return `<button class="studioCard" data-act="track26:${i}" style="--accent:${palette[k.loc]}"><div class="overline">${icon(symbols[k.loc])} ${tiers[k.tier]} · ${courseTier(library[55+i])}</div><h3>${esc(k.name)}</h3><p>${esc(k.goal)}</p>
    <div class="wSub">${earned(save.academy,v,library[55+i])} / 100 activities <span>${wins['p'+i]?'Project complete':'Final build '+icon('arrow-right')}</span></div><div class="meter"><i style="width:${earned(save.academy,v,library[55+i])}%"></i></div></button>`
   }).join('')||'<p>No matching projects. Clear the filters or search for another skill.</p>'
   const total=document.querySelectorAll('.studioCard').length
   $('studioSummary11').hidden=filter<0&&scope<0&&!term
   $('studioSummary11').querySelector('span').textContent=total+' of 45 projects'+(scope>=0?' in '+names[scope]:'')
   $('clearProject11').onclick=()=>{filter=scope=-1;term=$('filter8').value='';draw();$('filter8').focus()}
   actions()
  }
  $('filter8').oninput=()=>{term=$('filter8').value;draw()};draw()
 }
 function ferry(){
  enter(menu('Island')+'<iframe id="boat8" title="Last Ferry · five Python missions" sandbox="allow-scripts"></iframe><div class="wFoot"><span id="boatLog"></span><div class="stretch"></div>'+btn('shift','Open dispatch','gauge')+'</div>')
  const frame=$('boat8')
  message=e=>{
   if(e.source!==frame.contentWindow)return
   if(typeof e.data?.ferryexport==='string')return exportFiles({'last_ferry.py':e.data.ferryexport.slice(0,90000)})
   const height=e.data?.height11,spot=e.data?.spot11
   if(Number.isInteger(height)&&height>240&&height<7000){frame.style.height=height+'px';return}
   if(Number.isInteger(spot)&&spot>=0&&spot<7000){window.scrollTo({top:scrollY+frame.getBoundingClientRect().top+spot-$('global11').offsetHeight-10,behavior:'instant'});return}
   if(e.data?.find11){$('findAll').click();return}
   if(!e.data?.trip)return
   v.ferry=restoreFerry(e.data.trip)
   const n=[0,1,2,3,4].filter(i=>v.ferry.solved[i]).length
   $('boatLog').textContent=n===5?'Harbor restored · ready for dispatch.':n+' / 5 stops complete'
   if(typeof e.data.passed==='string')v.deployed.b0=e.data.passed.slice(0,16000)
   if(n===5){v.deployed.b0??=v.ferry.drafts[4];award('b0')}
   refresh()
  }
  window.addEventListener('message',message);actions()
  // Share the large background and Python runtime with the rest of the game.
  // Substitute the player data last so text in a draft is never used as a template.
  const trip={...v.ferry,quiet:!!save.reduce,sound:!!save.sound,size:save.size}
  frame.srcdoc=PACK.ferry
    .replace('__HARBOR8__',()=>PACK.assets[2])
    .replace('__SKULPT8__',()=>JSON.stringify(PACK.sk).slice(1,-1).replace(/<\/script/gi,'<\\/script'))
    .replace('__FERRY8__',()=>JSON.stringify(trip).replaceAll('<','\\u003c'))

 }

 function inspect(l,c,i,stage,src){
  const trace=l.tour?.split(' / ').map(s=>s.split('|').slice(1).join('|')).filter(Boolean)||l.read.split('|')
  const cases=l.test.rows
  open(`<div class="overline">${icon('scan-search')} Investigation · ${esc(c.name)}</div><h2>${esc(l.title)}</h2><p>${esc(l.why)}</p><pre>${esc(l.example)}</pre><h3>Walk through the example</h3>
  ${trace.map((s,n)=>'<details class="review"><summary>Step '+(n+1)+'</summary><p>'+esc(s.replaceAll('~',''))+'</p></details>').join('')}
  <h3>Find the change</h3><p>Imagine replacing <code>${esc(l.old)}</code> with <code>${esc(l.change)}</code>. Which result would change first?</p>
  <details class="review"><summary>Check your reasoning</summary><pre>${esc(l.trial)}</pre><p>${esc(l.changed||l.practice.hint||l.because)}</p></details>
  <h3>Make it yours</h3><p>${esc(l.goal.replaceAll('~',''))}</p>${cases?'<p>Predict the last test before running your solution. Input '+esc(JSON.stringify(cases.at(-1)[0]))+'</p><details class="review"><summary>Reveal expected result</summary><pre>'+esc(JSON.stringify(cases.at(-1)[1]))+'</pre></details>':''}
  <div class="wTools"><button class="primary" id="debug8">Open mission</button><button class="subtle" id="feedback8">Review current code</button></div>`)
  $('feedback8').onclick=()=>review(src,l.lang,l.key,l)
  $('debug8').onclick=()=>{delete v.notes[l.key];lesson(c,i,2)}
 }
 function review(src,lang,key,item,practice){
  open(`<div class="overline">${icon('badge-check')} Code review</div><h2>Improve your solution</h2><p>These are local style checks and questions. They do not change your score.</p><pre>${esc(src)}</pre>${checkCode(src,lang).map(s=>'<p>'+esc(s)+'</p>').join('')}
   <details class="review"><summary>Compare two approaches</summary><p>${esc(item?.why||item?.goal)}</p>${item?.answer?'<pre>'+esc(item.answer)+'</pre>':''}<p>Compare the names and the number of decisions. Which version would make a later change easier?</p></details>
   ${practice?'<button class="primary" id="improve16">Try a code review</button>':''}
   <button class="subtle" id="remind8">Practice again later</button>`)
  if(practice)$('improve16').onclick=practice
  $('remind8').onclick=()=>{fail(key);$('remind8').textContent='Added to island review'}
 }
 function desk(name,action){
  return `<div class="wDesk"><section class="card"><div class="bar"><span class="tab">${icon('code-2')} ${esc(name)}</span><div class="stretch"></div><button id="again8" class="link">${icon('rotate-ccw')}Reset</button></div>
   <div id="workCode"></div><div class="row deskFoot"><span id="line8">Ln 1</span><div class="stretch"></div><button id="exec8" class="primary">${icon('play')}${action}</button></div></section>
   <div class="card out8"><div id="demo8"></div><div id="feedback8" aria-live="polite">Use Ctrl or Command + Enter to check your code.</div></div></div>`
 }
 function edit(lang,key,initial,fn,to=0,len=0,reset){
  let val=v.drafts[key]??initial
  function execute(){
   if($('modal').open||$('exec8').disabled)return
   fn(ed.state.doc.toString())
  }
  ed=editor(lang,val,x=>{
   reset?.();if(x.length<=16000)v.drafts[key]=x
   $('feedback8').textContent=x.length>16000?'Draft too long. Keep it below 16,000 characters to save.':'Draft updated. Run it to check the result.'
   $('feedback8').className=''
   if(job){token++;job.cancel();job=null;$('exec8').disabled=false;$('demo8').replaceChildren()}
   if(x.length<=16000)saveDraft()
  },execute,$('workCode'),$('line8'))
  const focus=()=>{
   const start=Math.min(to,ed.state.doc.length)
   ed.dispatch({selection:{anchor:start,head:Math.min(start+len,ed.state.doc.length)},scrollIntoView:innerWidth>840})
   if(innerWidth>840)ed.focus()
  }
  if(val===initial)focus()
  $('exec8').onclick=execute
  $('again8').onclick=()=>{ed.dispatch({changes:{from:0,to:ed.state.doc.length,insert:initial}});focus()}
  window.scrollTo(0,0)
  return ed
 }
 function downloadKit(i){
  const k=tours[i]
  const current=v.drafts['p'+i]??v.deployed['p'+i]??k.script
  exportFiles(kitFiles(i,current))
 }
 function trace(){
  const k=tours[v.kit],u=k.units[v.unit]||k.units[0]
  open(`<div class="overline">${icon('wrench')} Repair lab</div><h2>${esc(u.topic)}</h2><p>${esc(u.lesson)}</p><pre>${esc(damaged(u,k).split('\n')[u.line-1])}</pre><p>${esc(u.err)}</p><details class="review"><summary>Show corrected line</summary><pre>${esc(k.script.split('\n')[u.line-1])}</pre><p>Look for <code>${esc(u.good)}</code>. Check why this prevents the failure.</p></details>`)
 }
 function kit(){
  const i=v.kit,k=tours[i],j=v.unit=Math.min(k.units.length,v.unit),u=k.units[j],key=u?'r'+i+'_'+j:'p'+i
  const starter=u?damaged(u,k):k.units.reduceRight((s,m)=>s.slice(0,m.offset)+m.bad+s.slice(m.offset+m.good.length),k.script)
  const choices=u?(i+j)%2?[u.bad,u.good]:[u.good,u.bad]:[]
  enter(menu('Project studio','studio')+`<div class="wWorkbench"><section class="wBrief">
   <div class="overline">${icon(symbols[k.loc])} ${names[k.loc]} · ${tiers[k.tier]}</div><h1>${esc(k.name)}</h1><p>${esc(k.goal)}</p>
   ${btn('track26:'+i,'100 activities · Course map','route','link')}
   <div class="steps8">${[...k.units,0].map((m,b)=>btn('unit:'+b,m?b+1:'Build',(m?unitDone(i,b):wins['p'+i])?'check':null,b===j?'primary':'subtle')).join('')}</div>
   <h2>${u?esc(u.topic):'Apply the repairs'}</h2>
   ${u?`<p>${esc(u.lesson)}</p><div class="wQuiz"><b>Predict · Which fragment belongs on line ${u.line}?</b><div class="wTools">${choices.map((s,n)=>'<button class="subtle" data-q="'+n+'"><code>'+esc(s)+'</code></button>').join('')}</div><span id="qNote">Try either answer, then repair the source in the editor.</span></div>
   <h3>Debug line ${u.line}</h3><p>${esc(u.err)} Replace the faulty fragment. The rest of the file is supplied.</p>${btn('trace','Inspect the change','lightbulb','link')}`:`<p>Use the repair log to resolve ${k.units.length} problems in the program. Each repair tab explains a failure. Return here to continue from your saved draft.</p><p>${esc(k.extra)}</p>`}
   <details class="review"><summary>What gets checked?</summary><p>${i===0?'The game runs this file and calls can_board with different group sizes. Keep the three assertion examples for the rebuild. Different valid functions are welcome.':'This guided repair checks the structure of the supplied file. Keep its names and fix the listed faults. The file is not compiled. Try the district challenges or Cargo Yard for open-ended coding.'}</p><p>${esc(k.setup)}</p><pre>${esc(k.command)}</pre></details>
   ${btn('showCode:'+i,'Export project kit','download','link')}</section>${desk(k.file,u?'Check repair':'Check build')}</div>`)
  actions()
  all('.steps8 button[data-act]',(el,a)=>{el.title=k.units[a]?.topic||'Apply the repairs';el.setAttribute('aria-label',(a<k.units.length?'Repair '+(a+1)+' · ':'')+el.title);if(a===j)el.setAttribute('aria-current','step')})
  all('[data-q]',b=>b.onclick=()=>{
   const correct=choices[Number(b.dataset.q)]===u.good
   $('qNote').textContent=correct?'Correct. Now apply this change in the file.':u.err+' Try the other fragment.'
   if(correct)award('q'+i+'_'+j);else fail(key)
  })
  edit(langFile(k.file),key,starter,async src=>{
   let mismatch=i===0?0:audit(src,k)
   let gateResult=''
   if(i===0){
    const ticket=++token
    $('exec8').disabled=true
    $('feedback8').textContent='Running Python and checking the gate…'
    const rows=[[[5,3,8],true],[[4,5,8],false],[[2,0,8],false],[[0,-1,3],false],[[0,1,1],true],[[7,1,7],false],[[1,1,12],true],[[2,2,3],false]]
    const report=await runJob({lang:'Python'},src,{expr:'can_board',rows,observe:true})
    if(ticket!==token||report.canceled)return
    $('exec8').disabled=false
    const required=u?(j===4?[0]:j===5?[1]:[]):[0,1,2]
    const missing=required.find(a=>!src.split('\n').some(s=>s.trim().startsWith('assert ')&&s.split('#')[0].replace(/\s/g,'').includes('can_board('+rows[a][0].join(',')+')')))
    if(report.error||missing!==undefined||report.evidence?.length!==rows.length){
     if(u)fail(key)
     $('feedback8').className='bad8'
     $('feedback8').textContent=(report.error?report.error+(report.error.includes('AssertionError')?'\nAn assertion failed. Compare the total with the capacity before you decide which side is wrong.':''):missing!==undefined?'Keep a test that calls can_board('+rows[missing][0].join(', ')+') in an assert statement.':'Each call must return a Boolean.')+'\n'+(report.output||'')
     return
    }
    gateResult='<details><summary>8 live gate checks passed</summary><pre>'+esc(report.output)+'</pre></details>'
   }
   if(mismatch){
    if(u)fail(key)
    $('feedback8').className='bad8'
    $('feedback8').textContent='Line '+mismatch+' still differs from the brief. '+(mismatch===u?.line?u.err:k.units.find(m=>m.line===mismatch)?.lesson||'Keep the supplied lines unchanged. Undo or reset this exercise if needed.')
    return
   }
   if(!u)v.deployed[key]=src
   delete v.miss[key];award(key)
   $('feedback8').className='ok8'
   $('feedback8').innerHTML=`<b>${u?'Repair complete':'Build matches the requirements.'}</b>${gateResult}<p>${esc(u?u.lesson:k.extra)}</p><div class="wTools">${u?btn('unit:'+(j+1),'Continue','arrow-right','primary'):btn('showCode:'+i,'Export project','download','primary')}<button id="reflect8" class="subtle">Code review</button></div>`
   $('reflect8').onclick=()=>review(src,langFile(k.file),'r'+i+'_'+Math.min(j,k.units.length-1),{goal:k.goal,answer:k.script})
   actions()
  },u?u.offset:k.units[0].offset,u?u.bad.length:k.units[0].bad.length)
 }
 async function runJob(lesson,code,spec,host=$('demo8')){
  job?.cancel()
  job=executeLesson(host,lesson,code,spec)
  return await job.result
 }
 const display=r=>(r.output||'')+(r.grid?'\n'+[r.grid.columns,...r.grid.values].map(a=>a.join('   ')).join('\n'):'')
 async function checkBoss(i,src,host=$('demo8')){
  const b=bosses[i],seq=serial
  if(i===2){
   let log=[]
   for(const [rows,expected] of b.cases){
    const r=await runJob(b,schema(rows)+src,null,host)
    if(r.error||seq!==serial)return r
    log.push('Bookings '+JSON.stringify(rows)+' → '+JSON.stringify(r.grid?.values))
    if(JSON.stringify(r.grid?.values)!==JSON.stringify([[expected]]))return {output:log.join('\n'),error:'Expected '+expected+' confirmed passengers.'}
   }
   return {output:log.join('\n')}
  }
  return await runJob(b,(b.prefix||'')+src,b.test,host)
 }
 function boss(){
  const i=v.district
  if(!i)return show('ferry')
  const b=bosses[i],key='b'+i
  enter(menu('Island')+`<div class="wWorkbench"><section class="wBrief">
   <div class="overline">${icon(symbols[i])} ${names[i]} · District challenge</div><h1>${b.name}</h1><p>${b.goal}</p>
   <div class="wReward">${icon('zap')} ${b.tool} · 100 XP</div>
   <h3>Acceptance tests</h3><pre>${esc(b.test?.rows?.map(([a,x])=>b.test.expr+'('+a.map(y=>JSON.stringify(y)).join(', ')+') → '+JSON.stringify(x)).join('\n')||(i===1?'Board twice · 2 → 1 → 0 · disabled':i===2?'confirmed + cancelled → count confirmed only\nNo confirmed rows → 0':'One turquoise roof centered at height 3'))}</pre>
   <details class="review" id="bossHint"><summary>Get a hint</summary><p>${b.tip}</p><details class="review"><summary>Reference solution</summary><pre>${esc(b.answer)}</pre></details></details>
   <h3>Prepare here</h3><div class="leaf8">${tree[i].slice(0,5).map(ci=>btn('read:'+ci,esc(courses[ci].name))).join('')}</div>${btn('group:'+i,'Related projects','hammer','link')}
   </section>${desk(b.tool,'Run tests')}</div>`)
  actions()
  $('bossHint').ontoggle=()=>{if($('bossHint')?.open){v.notes[key]=true;refresh()}}
  edit(b.lang,key,b.start,async src=>{
   const id=++token
   $('exec8').disabled=true;$('feedback8').textContent=b.science?'Loading offline Python libraries…':'Checking…'
   let r
   try{r=await checkBoss(i,src)}catch(e){r={error:String(e)}}
   if(id!==token)return
   $('exec8').disabled=false
   const fb=$('feedback8')
   fb.innerHTML=display(r)?'<pre>'+esc(display(r))+'</pre>':''
   if(r.error){
    fb.className='bad8';fb.innerHTML+='<b>'+esc(r.error)+'</b><p>'+b.tip+'</p>';fail(key);return
   }
   const improved=v.best[key]&&src.length<v.best[key]
   v.best[key]=Math.min(v.best[key]||Infinity,src.length)
   v.deployed[key]=src;delete v.miss[key];award(key)
   fb.className='ok8'
   fb.innerHTML+=`<b>${b.name} restored!</b><p>${impacts[i]}</p><div class="wTools">${btn('town','See island','map','primary')}${btn('shift','Dispatch','gauge')}<button class="subtle" id="review8">Review</button></div><details class="review"><summary>Optional · Simplify your code</summary><p>${improved?'You reduced your source length. ':''}Shortest passing version here · ${v.best[key]} characters. Remove repetition if you can keep the code clear. Shorter code is not necessarily faster.</p></details>`
   actions();$('review8').onclick=()=>review(src,b.lang,key,b)
  })
 }
 function sandbox(){
  const id=v.language,[name,initial,ext]=labs[id]
  const lang=id===5?'JavaScript':id>5&&id<9?'Python':name
  const s={lang,science:['science','ml','solar'][id-6],model:id===5,view:[3,4,5].includes(id)}
  enter(menu('Island')+`<div class="wWorkbench"><section class="wBrief"><div class="overline">${icon('terminal')} Free play</div><h1>Sandbox</h1><p>Experiment without scoring. Each language remembers its last draft. Your projects stay unchanged.</p>
  <div class="leaf8">${labs.map(([n],i)=>btn('laboratory:'+i,n,null,i===id?'primary':'subtle')).join('')}</div>
  <p>${['Use print to display a result. This lightweight Python lab uses Skulpt.','Print values with console.log. This lab runs in a worker.','SQLite starts fresh with bases, pilots and flights.','This preview renders markup with scripts removed.','Define App. React, useState and useEffect are supplied.','Create scene with the supported Three.js primitives. Drag the resulting model to orbit.','Offline CPython includes NumPy, pandas and SciPy.','Train a small scikit-learn model offline.','Try the pvlib examples. Use local data.','Rust practice subset. Write statements inside main. Export adds the entry point.','Go practice subset. Write statements inside main. Export adds main and imports fmt.','Lua 5.3 via Fengari. Try a local function or a table.','Ruby 3.3 with core methods. Try puts and a block.','PHP 8.3 supplies the opening tag. Use echo to display a value.'][id]}</p>
  <button class="subtle" id="snippet">${icon('download')} Export file</button></section>${desk('play.'+ext,'Run code')}</div>`)
  actions()
  edit(lang,'lab'+id,initial,async src=>{
   const seq=++token
   $('exec8').disabled=true;$('feedback8').textContent=s.science?'Starting local Python…':'Running…'
   let r
   try{r=await runJob(s,src)}catch(err){r={error:String(err)}}
   if(seq!==token)return
   $('exec8').disabled=false
   $('feedback8').className=r.error?'bad8':'ok8'
   $('feedback8').textContent=[display(r),r.error].filter(Boolean).join('\n')||'Run complete.'
  })
  $('snippet').onclick=()=>exportFiles({['play.'+ext]:extension[name]?programText(name,ed.state.doc.toString()):ed.state.doc.toString()})
 }


 function bag(){
  const n=completed()
  const keys=Object.keys(v.deployed).filter(k=>/^b[0-7]$/.test(k)||/^p\d+$/.test(k)&&tours[+k.slice(1)])
  const shipments=cargoCount(v,0)+cargoCount(v,1)
  const earned=Object.keys(wins).filter(k=>k.startsWith('r')).length
  const missions=entries.filter(([,i,k])=>save.academy.marks[k]&4&&save.academy.drafts[k+'-2'])
  enter(menu('Island')+`<div class="cityHead"><div><div class="overline">${icon('backpack')} My workshop</div><h1>Portfolio</h1></div><button class="primary" id="export8">${icon('download')} Export portfolio</button></div>
   <section class="card gear8"><h2>Byte’s equipment</h2><p>${n} districts restored · ${shipments} cargo programs · ${earned} repairs · ${missions.length} academy mission drafts</p>
   <div class="leaf8">${outfits.map((name,i)=>canEquip(v,xp(),i)?btn('outfit:'+i,name,v.gear===i?'check':null,v.gear===i?'primary':'subtle'):'<button class="subtle" disabled>'+icon('lock-keyhole')+name+' · Level '+outfitLevels[i]+' or '+i*2+' districts</button>').join('')}</div>
   <div class="capBanner clientEntry">${btn('clients','Course capstones','hammer','primary')}<span>${clients.filter(p=>delivered(v,p)).length} of ${clients.length} delivered · Your accepted versions and handover notes are included in the portfolio.</span></div><div class="capBanner">${btn('caps','Field capstones','hammer')}<span>${contracts.filter((_,i)=>wins['delivery18_'+i]).length} of 10 delivered · Your ZIP includes each accepted version with tests and handover notes.</span></div><h3>Project archive</h3><p>Save a ZIP with your completed builds, the latest passing district programs, successful Cargo Yard solutions, academy mission drafts and sandbox files. The kits include reference files, dependencies and instructions. On Windows, use Save and exit and keep a copy of Adventure.sav. Other editions have a backup option in Settings.</p></section>
   <div class="studioCards">${keys.map(k=>{const i=+k.slice(1),b=k.startsWith('b'),t=b?bosses[i]:tours[i];return `<button class="studioCard" data-act="${b?'challenge':'course'}:${i}"><div class="overline">${b?'District restored':'Build complete'}</div><h3>${esc(t.name)}</h3><p>${esc(v.deployed[k].split('\n')[0]).slice(0,70)}</p></button>`}).join('')||'<p>Complete a challenge or project build to see it here.</p>'}</div>`)
  actions()
  $('export8').onclick=()=>{
   const out={'README.md':'# My ByteQuest portfolio\n\nThe academy folder contains exercise fragments that may depend on the in-game runner. Projects contain a README with local instructions. Check your own code before running it. The included React and Three.js fragments expect the corresponding game libraries. Use SQLite for the manifest.\n'}
   Object.assign(out,portfolioCaps(v),clientPortfolio(v),bayFiles(v))
   for(const course of library)for(const item of course.lessons){
    const src=v.deployed['chapter_'+item.key]
    if(src && item.foundation?.mode==='Mini-project')out['Chapters/'+course.id+'/'+pad(item.j)+'.'+(item.foundation.task?.spec?.ext||fieldExtension(item.foundation.task?.spec?.fieldLab)||extensions[item.foundation.task?.spec?.ops?.mode]||(course.id==='gitops101'?'txt':course.id==='linux'?'sh':course.id))]=src
   }
   for(const k of keys){
    const i=+k.slice(1)
    if(k[0]==='b'){
     const name=['gate.py','App.jsx','manifest.sql','solar.py','forecast.py','cargo.cpp','roof.js','dispatch.js'][i]
     out['City/'+name]=(bosses[i].prefix||'')+v.deployed[k]
     out['City/'+name+'.md']=bosses[i].goal+'\n'+(bosses[i].tip||'')+'\n'+JSON.stringify(bosses[i].test||bosses[i].cases||{},null,2)
    }else for(const [f,s] of Object.entries(kitFiles(i,v.deployed[k])))out['Projects/'+pad(i)+'/'+f]=s
   }
   for(const [c,i,k] of missions){const src=save.academy.drafts[k+'-2'];out['Academy/'+c.id+'/'+pad(i)+'.'+(extension[c.name]||'txt')]=extension[c.name]?programText(c.name,src):src}
   for(const [i,l] of labs.entries())if(v.drafts['lab'+i])out['Sandbox/'+pad(i)+'.'+l[2]]=extension[l[0]]?programText(l[0],v.drafts['lab'+i]):v.drafts['lab'+i]
   cargoFiles(v,out)
   exportFiles(out)
  }
 }
 function shift(){
  enter(menu('Island')+`<div class="cityHead"><div><div class="overline">${icon('gauge')} City simulation</div><h1>Dispatch a ferry</h1></div></div>
   <div class="wWorkbench"><section class="wBrief"><h2>Port conditions</h2><p>Choose a sailing. The city uses your deployed programs where available. Starter rules cover unfinished districts.</p>
   ${[['load','Passengers aboard',8,1],['party','Arriving group · 0 uses forecast',9,1],['weather','Irradiance · W/m²',1000,25]].map(([id,label,max,step])=>`<label class="slider8">${label}<output id="out${id}">${v[id]}</output><input id="slider${id}" type="range" min="0" max="${max}" step="${step}" value="${v[id]}"></label>`).join('')}
   <button id="simulate8" class="primary">${icon('play')} Run shift</button><div class="wRule"></div><p>Try 5 aboard, a group of 3 and 400 W/m². Lower sunlight by one step. What changed?</p>
   <div class="leaf8">${names.map((s,i)=>btn('challenge:'+i,s,won(i)?'check':symbols[i])).join('')}</div></section>
   <section class="card gear8"><h2 id="outcome8">Ready at the pier</h2><p id="status8" role="status">The log will show which programs made each decision.</p><div id="events8"></div><div id="shiftDemo"></div></section></div>`)
  actions()
  for(let name of ['weather','party','load'])$('slider'+name).oninput=e=>{v[name]=+e.target.value;$('out'+name).textContent=v[name];saveDraft()}
  $('simulate8').onclick=async()=>{
   const seq=++token
   const {weather:g,party:manual,load}=v
   const log=$('events8'),screen=$('shiftDemo')
   const uses=i=>!!v.deployed['b'+i]
   function logLine(i,s){
    if(seq!==token)return
    log.insertAdjacentHTML('beforeend','<div class="event8">'+icon(symbols[i],palette[i])+'<div><b>'+names[i]+'</b> · '+(uses(i)?'your project':'starter')+'<br>'+esc(s)+'</div></div>')
   }
   async function calc(i,call,base,js=false){
    if(!uses(i))return base
    const code=v.deployed['b'+i]+'\n'+(js?'console.log':'print')+'('+call+')'
    const r=await runJob(i?bosses[i]:{lang:'Python'},code,undefined,screen)
    if(seq!==token||r.error)throw Error(r.error||'Stopped')
    return r.output.trim().split('\n').at(-1)
   }
   $('simulate8').disabled=true;log.replaceChildren();$('outcome8').textContent='Running the city…'
   $('status8').textContent='Scientific packages may take a moment on first load.'
   try{
    let aboard=load
    if(uses(2)){
     const r=await runJob(bosses[2],schema([[load,'confirmed'],[2,'cancelled']])+v.deployed.b2,null,screen)
     if(r.error||!r.grid||seq!==token)throw Error(r.error||'No manifest returned')
     aboard=Number(r.grid.values[0][0])
    }
    if(!Number.isInteger(aboard)||aboard<0||aboard>8)throw Error('The manifest count is out of bounds.')
    logLine(2,aboard+' confirmed on an eight-seat ferry.')
    const forecast=Number(await calc(4,'forecast([1, 2, 3])',4))
    if(!Number.isInteger(forecast)||forecast<1||forecast>100)throw Error('Unexpected demand forecast.')
    const party=manual||forecast
    logLine(4,'Hourly series [1, 2, 3] → '+forecast+' predicted. Selected group · '+party)
    const fits=(await calc(0,'can_board('+[aboard,party,8].join(', ')+')',aboard+party<=8?'True':'False'))==='True'
    logLine(0,fits?'Group fits.':'Group must wait for another ferry.')
    const watts=Number(await calc(3,'solar('+g+')',g*.4))
    if(!Number.isFinite(watts))throw Error('Solar output must be a number.')
    logLine(3,g+' W/m² → '+watts.toFixed(1)+' W DC')
    const power=Math.floor(watts/20)
    if(uses(5)){
     const test={expr:'crates',rows:[[[power],Math.floor(power/3)]]}
     const r=await runJob(bosses[5],v.deployed.b5,test,screen)
     if(r.error||seq!==token)throw Error(r.error||'Stopped')
    }
    logLine(5,Math.floor(power/3)+' crates can move on the available energy budget.')
    const result=await calc(7,'dispatch('+fits+', '+watts+')',!fits?'wait':watts<160?'charge':'sail',true)
    if(seq!==token)return
    const left=8-aboard-(result==='sail'?party:0)
    logLine(7,'Decision · '+result)
    logLine(1,left+' places left on the ticket board.')
    $('outcome8').textContent=result==='sail'?'Ferry underway':result==='charge'?'Waiting for sunlight':'Group held at the pier'
    $('status8').textContent='Change a condition and try again. This practice run does not modify your saved bookings.'
    if(uses(1))await runJob(bosses[1],'const free = '+Number(left)+';\n'+v.deployed.b1,undefined,screen)
    v.notes.lastSail=result==='sail'?1:2;refresh()
   }catch(e){if(seq===token)$('status8').textContent=e.message}
   finally{if(seq===token)$('simulate8').disabled=false}
  }
 }
 async function nativeTest(){
  if(!window.QUEST_NATIVE)return
  show('bay');await wait(1400);send('shot',{index:25});await wait(700)
  if(document.querySelectorAll('[data-pin]').length!==11||!document.querySelector('#land10 canvas')?.width)throw Error('Sunrise Bay failed')
  document.querySelector('[data-bay="build"]')?.click()
  document.querySelector('[data-bay="lab:0"]').click()
  await wait(450)
  if(!$('trace10'))throw Error('Missing workshop')
  console.log('Sunrise Bay scene, build and workshop opened')
  show('town');await wait(1500);send('shot',{index:20});await wait(600)
  if(document.querySelectorAll('[data-port20]').length!==8)throw Error('Missing ports')
  v.notes.route20=0;show('rally')
  for(const n of solve(chart(0)))document.querySelector('[data-move20="'+n+'"]').click()
  document.querySelector('[data-answer20="0"]').click()
  if(v.best.tide20_0!==7)throw Error('Route stars')
  console.log('Reef Rally docked at par and decoded Python')
  show('city');await wait(700)
  show('ferry');await wait(1600);send('shot',{index:21});await wait(600)
  show('studio');await wait(700);send('shot',{index:22});await wait(500)
  show('clients')
  if(document.querySelectorAll('[data-client19]').length!==147)throw Error('Course clients')
  console.log('Course capstones '+clients.length)
  show('caps')
  if(document.querySelectorAll('.capTile').length!==contracts.length)throw Error('Capstone hub')
  for(const p of contracts){
   const step=p.steps[4],r=await runJob({lang:p.lang},p.steps.map(s=>s.answer).join('\n\n'),{expr:step.name,rows:step.rows},document.createElement('div'))
   if(r.error)throw Error(p.title+' '+r.error)
  }
  console.log('Capstone integration passed '+contracts.length)
  show('cargo');await wait(950);send('shot',{index:23});await wait(650)
  $('trace10').click();await wait(1250)
  console.log('Trace steps '+$('tCounter')?.textContent);send('shot',{index:24});await wait(500);$('modal').close()
  console.log('Island screens ready '+tours.length)
 }
 return {show,clear,review,inspect,nativeTest,reflow(){if($('city8'))drawWorld()}}
}

