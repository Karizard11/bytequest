import {logEvent} from "../../playtest-log"
import {mountRewards} from './rewards'
import {gates,stageNames,projectFor} from '../../project-briefs'
import {phases as seas,lights} from '../../tides'
import {catalogue as library,learnPaths as academyPaths,earned} from '../curriculum/catalogue'
import {courses} from '../../catalog'
import {tours} from '../../voyage'
import {fleet,langName} from '../../cargo-lessons'
import {names,bosses} from '../../missions'
const $=id=>document.getElementById(id)
const pad=n=>String(n+1).padStart(2,'0')
import {esc} from '../play/text'
const labs=['Python','JavaScript','SQL','HTML','React','Three.js','Scientific Python','Machine learning','Solar · pvlib','Rust','Go','Lua','Ruby','PHP']
import {clients} from '../../clients'
import {contracts} from '../../contracts'
const phases=['Learn','Practice','Mission']
import {searchText as clean} from '../../course-search'
export function navigation({save,v,state,xp,refresh,tools14,game15,practice16,lab17,icon,open,levels,move,outline,paths,study}){
 const modal=$('modal'),back=$('navBack'),bar=$('findAll')
 const catalog=[],byID=new Map(),stack=[]
 let current,bouncing=false,revision=0
 const add=(id,title,where,glyph,group,tag='',rank=0,go)=>{
  const item={id,title,where,glyph,group,rank,go,tag,query:null,name:null,score:0}
  catalog.push(item);byID.set(id,item)
 }
 add('bay','Sunrise Bay','Build a town · ten chapters','store','Places','island city home career campaign simulation creative')
 add('bayGames','Challenge room','12 games · 36 medals','gamepad-2','Games','robot factory circuit startup cloud bug algorithm')
 add('bayLearn','Try the rule','Explore workshop inputs and predictions','play','Places','learn practice island')
 add('bayBug','Find the bug','Create a test for the selected workshop','flask-conical','Games','debug testing island')
 add('bayLab','Workshop','Program your settlement','code-2','Places','deploy review town rules')
 add('bayJobs','Community board','Pair two workshops and deliver a job','clipboard-list','Games','npc contracts settlement')
 add('bayDegree','Graduation projects','Combine two services','graduation-cap','Places','integration capstone portfolio')
 add('town','Sailing','Captain’s chart · 49 course beacons','map','Places','home map world sea sailing shipyard race buoy sprint')
 add('city','3D city','Original island and challenges','box','Places','island orbit unreal district')
 courses.forEach(c=>seas.forEach((name,k)=>add('rally/'+(c.ci*3+k),'Reef Rally · '+c.name,name+' · Route '+(k+1),'ship','Games','island sail game '+c.id,0)))
 add('adventure','Adventure','Sunrise Bay trail','compass','Places')
 add('home','Library','Browse '+library.length+' courses','graduation-cap','Places','academy library courses learn')
 add('clients','Course capstones',clients.length+' briefs · 3 per original course','hammer','Projects','real world projects portfolio')
 clients.forEach((p,i)=>add('client/'+i,p.title,p.course+' · Project '+(p.number+1),'hammer','Projects','capstone '+p.id+' '+p.lang+' '+p.brief,1))
 add('caps','Field capstones','10 client briefs','hammer','Projects','portfolio projects field trial')
 contracts.forEach((p,i)=>[...p.steps,null].forEach((s,j)=>add('contract/'+i+'/'+j,j===0?p.title:s?.label||'Field trial',p.title+' · '+p.lang+' · '+(s?.name||'Delivery'),'hammer','Projects','capstone '+p.links.join(' ')+' '+p.client,j?0:1)))
 add('studio','Projects','Browse '+tours.length+' project tracks and '+(clients.length+contracts.length)+' capstones','hammer','Places','project studio workshops')
 add('ferry','The last ferry','Harbor · First steps in Python','ship','Places','beginner start gate')
 add('cargo','Cargo Yard','Python and JavaScript · 20 missions','boxes','Places','debugger code steps mystery shipments',0,()=>move('cargo/'+v.cargo+'/'+v.track))
 add('shift','Dispatch','Run your ferry service','gauge','Places','simulation')
 add('sandbox','Sandbox','Try code in '+labs.length+' labs','terminal','Places','practice playground',0,()=>move('sandbox/'+v.language))
 add('bag','Portfolio','Export your code and choose equipment','backpack','Places','download gear')
 add('paths','Learning paths','Pick a guided sequence','route','Places','where to start',0,paths)
 add('arcade','Arcade',levels.length+' coding levels','gamepad-2','Places','game',0,()=>move('arcade/'+save.idx))
 add('settings','Settings','Editor, sound, motion and saves','settings','Places','backup preferences import export font',0,()=>$('settings').click())
 add('progress','My progress','Activity and milestones','star','Places','xp stars saved recent',0,progress)
 library.forEach((c,i)=>{
  const project=c.visual?null:c.kit&&c.first?{title:c.first.project,sprints:c.first.sprints}:projectFor(c)
  if(!c.visual)gates.forEach((g,n)=>add('project11/'+i+'/'+n,project.title+' · '+stageNames[n],c.name+' · Capstone '+(n+1)+' after lesson '+(g+1),'hammer','Projects',c.name+' capstone '+project.sprints[n][0]))
  add('outline/'+i,c.name,'Course · '+c.mainCount+' course lessons',c.icon,'Courses',c.id+' '+c.desc+' '+c.project,2,()=>outline(c))

 })
 tours.forEach((k,i)=>{
  add('project/'+i,k.name,(i<14?'Project':'Workshop')+' · '+names[k.loc],'hammer','Projects',k.file+' '+k.goal,1,()=>{
   const j=k.units.findIndex((u,n)=>!v.wins['r'+i+'_'+n])
   move('kit/'+i+'/'+(j<0?k.units.length:j))
  })
  ;[...k.units,null].forEach((u,j)=>add('kit/'+i+'/'+j,u?.topic||'Rebuild the program',k.name+' · '+(u?'Repair '+pad(j):'Final build'),'wrench','Projects',k.file))
 })
 fleet.forEach((m,i)=>[0,1].forEach(l=>add('cargo/'+i+'/'+l,m.title,'Cargo Yard · '+pad(i)+' · '+langName(l),'boxes','Games','debugger '+m.names.join(' '))))
 levels.forEach((a,i)=>add('arcade/'+i,a.title,'Arcade · Level '+pad(i),'gamepad-2','Games',a.lang||''))
 names.forEach((name,i)=>{
  add('city/'+i,'3D city · '+name,'City district '+pad(i),'box','Places','city')
  add('town/'+i,name,'Island · District '+pad(i),'map-pin','Places','island')
  if(i)add('boss/'+i,bosses[i].name,name+' · District challenge','flag','Games',bosses[i].tool)
 })
 labs.forEach((s,i)=>add('sandbox/'+i,s,'Sandbox · Free practice','terminal','Places','lab'))
 tools14.register(add)
 practice16.register(add)
 lab17.register(add)
 add('levelstudio','Level Studio','Game Design · Build and play a puzzle','gamepad-2','Games','game design level editor playtest crystals',0,()=>game15())
 let indexed=false
 function indexLessons(){
  if(indexed)return
  indexed=true
  library.forEach((c,i)=>{c.lessons.forEach((t,j)=>add(t.kind==='Existing'?'study/'+i+'/'+t.old:'study26/'+i+'/'+j,t.title,c.name+(t.optional?' · Practice '+pad(j-c.mainCount):' · Lesson '+pad(j)),c.icon,'Lessons',c.id+' '+t.group,0,t.kind==='Existing'?()=>study(c.base,t.old):undefined))})
 }
 function item(id){
  if(!indexed&&/^(lesson|study|study26)\//.test(id)){
   const [kind,ci,j,step]=id.split('/'), c=library[ci]
   const t=kind==='study26'?c?.lessons[j]:c?.lessons.find(x=>x.kind==='Existing'&&x.old===+j)
   if(t)return {id,title:t.title,where:c.name+' · Lesson '+pad(t.p)+(phases[step]?' · '+phases[step]:''),glyph:c.icon,go:kind==='study'?()=>study(c.base,t.old):null}
  }
  if(byID.has(id))return byID.get(id)
  const [type,a,b,p]=id.split('/')
  if(type==='lesson'&&byID.has('study/'+a+'/'+b)&&phases[p]){
   const ref=byID.get('study/'+a+'/'+b)
   return {...ref,id,go:null,where:ref.where+' · '+phases[p]}
  }
 }
 const recent=()=>v.links.map(item).filter(Boolean)
 const enter=id=>{
  const record=item(id)
  if(!record)return
  if(modal.open)modal.close()
  if(record.go)record.go()
  else move(id)
 }
 const rows=(list,action='go11')=>list.map(r=>`<button class="navRow" data-${action}="${esc(r.id)}"><i>${icon(r.glyph)}</i><span><b>${esc(r.title)}</b><small>${esc(r.where)}</small></span>${icon('chevron-right')}</button>`).join('')
 function bind(host){
  host.querySelectorAll('[data-go11]').forEach(el=>el.onclick=()=>enter(el.dataset.go11))
 }
 function find(){
  indexLessons()
  if(modal.open)return
  const groups=['All','Courses','Lessons','Projects','Games','Places']
  let group='All',selected=0,max=30,results=[]
  open(`<div class="find11"><h2>Find anything</h2>
   <label class="search11">${icon('search')}<input type="search" autocomplete="off" placeholder="Course, lesson, project or activity" aria-label="Search all of ByteQuest" id="query11" aria-controls="results11"></label>
   <div class="types11">${groups.map(s=>'<button data-type11="'+s+'">'+s+'</button>').join('')}</div>
   <div id="status11" role="status"></div><div id="results11"></div><div class="key11">↑ ↓ to choose &nbsp; · &nbsp; Enter to open &nbsp; · &nbsp; Esc to close</div></div>`)
  const q=$('query11'),host=$('results11')
  function mark(){
   host.querySelectorAll('[data-go11]').forEach((b,j)=>{b.classList.toggle('navChosen',j===selected);b.id='found11_'+j})
   if(results.length)q.setAttribute('aria-activedescendant','found11_'+selected)
   else q.removeAttribute('aria-activedescendant')
  }
  function draw(extend=false){
   const search=clean(q.value),terms=search.split(/\s+/)
   if(!extend){selected=0;max=30}
   document.querySelectorAll('[data-type11]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type11===group))
   const landing=!search&&group==='All'
   const shortlist=recent().filter(r=>r.id!==current?.id).slice(0,4)
   if(search&&catalog[0].query===null){
    for(const entry of catalog){
     entry.name=clean(entry.title)
     entry.query=clean(entry.title+' '+entry.where+' '+entry.tag)
     entry.tag=null
    }
   }
   results=landing?[...shortlist,...catalog.slice(0,12)].filter((r,i,all)=>all.findIndex(a=>a.id===r.id)===i):
    catalog.filter(a=>(group==='All'||a.group===group)&&(!search||terms.every(t=>a.query.includes(t))))
   if(search){
    const score=r=>r.rank+(r.name===search?60:r.name.startsWith(search)?34:r.name.includes(search)?22:r.query.includes(search)?8:0)
    for(const result of results)result.score=score(result)
    results.sort((a,b)=>b.score-a.score)
   }
   $('status11').textContent=landing?(shortlist.length?'Recently opened':'Quick links'):results.length+' result'+(results.length===1?'':'s')
   const scroll=extend?host.scrollTop:0
   host.innerHTML=landing&&shortlist.length?rows(shortlist)+'<h3>Quick links</h3>'+rows(results.slice(shortlist.length)):
    rows(results.slice(0,max))||'<div class="empty11">No matches here. Try a shorter search or another section.<br><button class="subtle" id="clear11">Clear search and filters</button></div>'
   if(results.length>max)host.insertAdjacentHTML('beforeend','<button class="subtle" id="more11">Show more results</button>')
   if($('clear11'))$('clear11').onclick=()=>{q.value='';group='All';draw();q.focus()}
   if($('more11'))$('more11').onclick=()=>{max+=30;draw(true);q.focus()}
   bind(host);mark();host.scrollTop=scroll
  }
  document.querySelectorAll('[data-type11]').forEach(b=>b.onclick=()=>{group=b.dataset.type11;draw();q.focus()})
  q.oninput=()=>draw()
  q.onkeydown=e=>{
   if(e.isComposing||!results.length)return
   if(e.key==='Enter'){e.preventDefault();enter(results[selected].id);return}
   if(!['ArrowUp','ArrowDown'].includes(e.key))return
   e.preventDefault()
   selected=Math.max(0,Math.min(results.length-1,selected+(e.key==='ArrowDown'?1:-1)))
   if(selected>=max){max+=30;draw(true)}
   mark();$('found11_'+selected)?.scrollIntoView({block:'nearest'})
  }
  draw();q.focus()
 }
 function progress(){
  const completed=academyPaths.reduce((n,c)=>n+earned(state,v,c),0)
  const count=p=>Object.keys(v.wins).filter(k=>p.test(k)&&v.wins[k]).length
  const metrics=[['Campaign',count(/^sunrise_chapter/),10,'bay'],['Challenge medals',count(/^sunrise_game/),36,'bayGames'],['Graduation',count(/^sunrise_degree/),6,'bayDegree'],['Course beacons',courses.filter(c=>lights(v,save,c).active).length,49,'town'],['Reef Rally',count(/^tide20_/),147,'town'],['Sea chests',count(/^cache20_/),8,'town'],['Tool decisions',tools14.progress(),tools14.total,'decide'],['Code practice',practice16.progress(),practice16.total,'practice16'],['Signal Lab',lab17.count(),lab17.total,'signal17'],['Academy lessons',completed,academyPaths.reduce((n,c)=>n+c.mainCount,0),'home'],['Studio activities',library.filter(c=>c.kit).reduce((n,c)=>n+earned(state,v,c),0),tours.length*100,'studio'],['Course capstones',count(/^finished19_/),clients.length,'clients'],['Field capstones',count(/^delivery18_\d+$/),contracts.length,'caps'],['Projects built',count(/^p\d+$/),45,'studio'],['Districts',count(/^b[0-7]$/),8,'town'],['Arcade levels',save.done.length,levels.length,'arcade'],['Cargo missions',count(/^cargo/),40,'cargo'],['Mystery stars',count(/^bonus_cargo/),40,'cargo']]
  open(`<section class="activity11"><div class="overline">${icon('star')} ${esc($('xp').textContent)}</div><h2>My progress</h2>
   <section data-rewards="full" aria-label="Goals and rewards"></section>
   <div class="stats11">${metrics.map(([label,n,t,id])=>`<button data-go11="${id}"><span>${label}</span><b>${n} / ${t}</b><div class="meter"><i style="width:${100*n/t}%"></i></div></button>`).join('')}</div>
   <h3>Pick up where you left off</h3>${rows(recent())||'<p>Open a lesson or game to start your history.</p>'+rows([item('ferry'),item('outline/0')])}</section>`)
  mountRewards($('content'),v,xp,refresh)
  bind($('content'))
 }
 function help(){
  open(`<div class="activity11"><div class="overline">${icon('compass')} Getting started</div><h2>Choose your first activity</h2><p>Open any activity. Your progress and code save on this device.</p>
   ${rows([{...item('ferry'),title:'Play a five-stop story',where:'First Python puzzles · The last ferry'},{...item('study/0/0'),title:'Learn from the beginning',where:'Python · Your first program'},{...item('cargo/0/0'),title:'See how code runs',where:'Cargo Yard · Watch each step'},{...item('paths'),title:'Follow a learning path',where:'Choose a goal and see the courses in order'}])}
   <p>Use Find or Ctrl / ⌘ + K to jump anywhere. Open your XP to see progress and recent work.</p></div>`)
  bind($('content'))
 }
 function homeBar(){
  const slot=$('return11')
  if(!slot)return
  const last=recent()[0]
  slot.innerHTML=last?`<button class="resume11" data-go11="${esc(last.id)}">${icon('play-circle')}<span>Resume <b>${esc(last.title)}</b></span>${icon('arrow-right')}</button>`:`<button class="link" id="start11">${icon('compass')} Where should I start?</button>`
  bind(slot)
  if($('start11'))$('start11').onclick=help
 }
 if(/Mac|iPad|iPhone/.test(navigator.platform))bar.querySelector('kbd').textContent='⌘ K'
 function jumps(kind){
  const strip=$('jumps11')
  const anchors={
   arcade:['#arcade .mission','#arcade .editor','#arcade .console'],
   study26:['.brief26','.task26','#feedback26'],lesson:['.reader','.workbench','.results'],
   client:['.wBrief','.wDesk','.out8'],contract:['.wBrief','.wDesk','.out8'],cargo:['.yLeft','.wDesk','.out8'],ferry:['.story','.studio','.output'],
   kit:['.wBrief','.wDesk','.out8'],boss:['.wBrief','.wDesk','.out8'],sandbox:['.wBrief','.wDesk','.out8']
  }[kind]
  if(kind==='arcade')$('arcade').dataset.panel="0"
  strip.hidden=!anchors
  strip.replaceChildren()
  if(!anchors)return
  strip.innerHTML=['Task','Code','Output'].map((s,i)=>`<button data-jump11="${i}">${icon(['book-open','code-2','terminal'][i])}${s}</button>`).join('')
  strip.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
   if(kind==='ferry'){
    const f=$('boat8')
    f?.contentWindow?.postMessage({jump11:i},'*')
   }else{
    if(kind==='arcade'){
     $('arcade').dataset.panel=i
     if(i<2){window.scrollTo(0,0);return}
    }
    const target=document.querySelector(anchors[i])
    if(!target)return
    target.tabIndex=-1
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'start',behavior:'instant'})
   }
  })
 }


 function commit(id){
  const ref=item(id)
  if(!ref)return
  const parts=id.split('/')
  if(current&&!bouncing&&current.id!==id){
   stack.push(current);if(stack.length>50)stack.shift()
  }
  const old=bouncing?stack.pop():null
  bouncing=false
  current={id,y:old?.y||0}
  // Keep shared links current when navigating away from their destination.
  if(window.location.hash&&!window.QUEST_NATIVE){
   const [kind,ci,p]=parts,c=library[ci]
   const pos=kind==='lesson'?c?.lessons.findIndex(r=>r.old===+p&&r.kind==='Existing'):+p
   const hash=kind==='adventure'?'trail/'+library[v.notes.active26-1]?.id:
    ['lesson','study26'].includes(kind)&&c&&pos>=0?'play/'+c.id+'/'+(pos+1):
    ({arcade:'arcade',home:'library',bay:'island',studio:'projects'})[kind]
   if(hash)history.replaceState(history.state,'','#'+hash)
  }
  const number=++revision
  if(!['town','studio','home','adventure','bag'].includes(parts[0])){
   const base=parts[0]==='lesson'?id.split('/').slice(0,3).join('/')+'/':id
   const next=[id,...v.links.filter(x=>parts[0]==='lesson'?!x.startsWith(base):x!==base)].slice(0,8)
   // The caller commits recent links together with the page state.
   v.links=next
  }
  const dest=['study26','project11'].includes(parts[0])?(library[+parts[1]]?.kit?'studio':'courses'):['arcade','rally','cargo','ferry'].includes(parts[0])?'map':['studio','kit','caps','contract','clients','client'].includes(parts[0])?'studio':parts[0]==='adventure'?'adventure134':['lesson','home'].includes(parts[0])?'courses':'town'
  for(const k of ['adventure134','town','courses','studio','map']){
   $(k).classList.toggle('on',dest===k)
   if(dest===k)$(k).setAttribute('aria-current','page');else $(k).removeAttribute('aria-current')
  }
  const label=stack.length?item(stack[stack.length-1].id)?.title:id==='bay'?null:'Island'
  back.disabled=!label;back.title=back.ariaLabel=label?'Back to '+label:'Back'
  $('map').title=dest==='map'?'Choose an Arcade level':'Arcade'
  document.title=(id.startsWith('town/')?'Island':ref.title)+' · ByteQuest'
  homeBar();jumps(parts[0])
  $('announce11').textContent=ref.title+' · '+ref.where
  logEvent('view',$('announce11').textContent)
  if(old?.y)requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(number!==revision)return
   window.scrollTo({top:old.y,behavior:'instant'})
  }))
 }
 function prior(){
  if(modal.open)return modal.close()
  if(!stack.length){if(!back.disabled)move('bay');return}
  bouncing=true
  move(stack[stack.length-1].id)
 }
 back.onclick=prior;bar.onclick=find;$('progress11').onclick=progress
 $('adventure134').onclick=$('brand11').onclick=()=>move('adventure')
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||modal.open)return
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='k'){e.preventDefault();find()}
  if(e.altKey&&e.key==='ArrowLeft'&&!back.disabled){e.preventDefault();prior()}
 },true)
 return {commit,capture(){if(current)current.y=window.scrollY},find,prior}
}

