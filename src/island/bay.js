import {waterfront,mast,projectDesk} from "./projects"
import {request,deliver,sites,degrees,careers,shifts,skies,restore,storeBay,weather,enabled,phase,output,tick,eventNames,signature,key,correct,rowsFor} from './simulation'
import {scene as picture} from '../../lesson-scene'
import {learn,hunt,concepts,inputs,explain,ruleTip,coaching} from '../../fieldwork'
import {recordShift,impact,guideFor,islandLesson,shiftReceipt,courseTitle} from './guide'
import {crew} from '../adventure/crew'
import {games,puzzle} from './games'
import {drawBay} from './renderer'
import {clients,clientPortfolio,delivered} from '../../client-files'
import {lights} from '../../tides'
const $=id=>document.getElementById(id)
const labels={credits:'Cargo',materials:'Timber',energy:'Power',compute:'Compute',research:'Research',people:'People',joy:'Mood',rep:'Renown'}
const glyphs=['star','boxes','zap','server','flask-conical','store','sun','medal']
const decor=['Sawmill','Solar roof','Server','Shop','Garden','Cottage']
const bonus=['timber','2 power','compute','cargo','mood','resident when happy']
const audit=['Readability · I chose clear names and consistent indentation.','Performance · I avoid unnecessary work and repeated calls.','Architecture · The function depends only on its inputs.','Error handling · I checked zero and unusually uneven inputs.','Documentation · I explained the rule and its limits in a comment.']
const weights=[10,10,15,10,5]
const count=b=>b.toString(2).split('1').length-1
const result=(s,p)=>s.runs[p.i]?.every((x,j)=>x===rowsFor(s,p)[j][1])
const pairOk=(s,p)=>correct(s.runs[p.a],p.a)&&correct(s.runs[p.b],p.b)
const deliveredClient=(v,p)=>clients.find(c=>c.ci===p.ci&&delivered(v,c))
function report(s,p){
 let total=0
 const checks=rowsFor(s,p).map(([args,want],i)=>{
  const got=s.runs[p.i]?.[i],ok=want===got
  if(ok)total++
  return {args,want,got,ok,predicted:!!(s.tests[p.i]&(1<<i))}
 })
 let self=weights.reduce((n,x,i)=>n+((s.reviews[p.i]>>i)&1)*x,0)
 return {checks,functionality:Math.round(35*total/8),testing:Math.min(6,count(s.tests[p.i])*2)+s.probes[p.i].length*3,playerTests:s.probes[p.i],self,criteria:audit.filter((t,i)=>s.reviews[p.i]&(1<<i))}
}
export function bayFiles(v,s,one){
 let files={}
 for(let state of s?[s]:[restore(v,false),restore(v,true)]){
  let dir=state.free?'Creative/':'Sunrise-Bay/'
  files[dir+'town.json']=JSON.stringify(state,null,2)
  for(let p of one?[sites[one.a],sites[one.b],one]:[...sites,...degrees]){
   let k=key(state,p.i),src=v.deployed[k]
   if(!src||!state.runs[p.i])continue
   const prefix=dir+(p.i<10?p.fn:'degree-'+p.i)
   files[prefix+(v.notes[k]?'.js':'.py')]=src
   files[prefix+'.json']=JSON.stringify({name:p.name,rule:p.goal,...report(state,p)},null,2)
  }
  if(one){
   const c=deliveredClient(v,one)
   if(c)Object.assign(files,clientPortfolio(v,c))
   files[dir+'README.md']='# '+one.name+'\n\n'+one.goal+'\n\nInputs are '+sites[one.a].name+' and '+sites[one.b].name+' in that order. See each JSON file for eight recorded input and output examples. The degree file is the integration function. Run each function in its indicated language with the arguments in checks. The review criteria are self-reported. The client project is an independent prerequisite.\n\n'+(v.drafts[key(state,one.i)+'note']||'')
  }
 }
 return files
}
export function bayView({v,save,studyProgram,icon,enter,esc,refresh,show,open,edit,desk,runJob,award,exportFiles,outline,courses,lesson,tone,tools,cam}){
 const n=v.notes,s=restore(v,!!n.free10),i=n.site10<10?n.site10:Math.min(s.chapter,9),p=sites[i]
 const saveNow=()=>{storeBay(v,s);refresh()}
 const win=k=>!s.free && award('sunrise_'+k)
 const go=(name='bay')=>{storeBay(v,s);show(name)}
 const btn=(a,label,ic,style='subtle',disabled=false)=>`<button data-bay="${a}" class="${style}" ${disabled?'disabled':''}>${ic?icon(ic):''}${label}</button>`
 const primary=(a,label,ic,disabled)=>btn(a,label,ic,'primary',disabled)
 const link=(a,label,ic)=>btn(a,label,ic,'link')
 const over=(name,ic='compass')=>'<div class="overline">'+icon(ic)+' '+name+'</div>'
 const top=(title,sub,ic='compass')=>`<div class="wMenu">${link('back','Sunrise Bay','arrow-left')}<div class="stretch"></div>${link('games','Challenges','gamepad-2')}${link('degree','Graduation','graduation-cap')}${link('export','Export','download')}</div><div class="cityHead head10"><div>${over(sub,ic)}<h1>${title}</h1></div>${btn('mode',s.free?'Return to story':'Creative mode','box')}</div>`
 const gotoSite=j=>{n.site10=j;n.lab10=j;n.panel10=0;go()}
 const lab=(j,visual=false,pair=null)=>{n.lab10=j;cam.testPair=pair;if(j<10){n.site10=j;n.panel10=0}go(visual?'bayLearn':'bayLab')}
 const beacons=courses.map(c=>!!lights(v,save,c).active)
 const lightCount=beacons.filter(Boolean).length
 const hero=n.panel10===1
 const lit=ch=>v.rewards.collection.chapters.some(key=>key==="0_"+ch||key==="1_"+ch)
 const programs=waterfront(v),masts=programs.map((p,j)=>Math.max(mast(p),lit(j)?3:Number(j<v.rewards.collection.chapters.length)))
 let closeDesk
 const showcase=()=>{closeDesk?.();closeDesk=projectDesk(programs,i,v,open,esc,studyProgram)}
 const select=a=>{
  let [k,b,c]=a.split(':'),j=+b
  if(k==='programs')showcase()
  if(k==='back')go()
  if(k==='site'||k==='chapter')gotoSite(j)
  if(k==='bug'){n.site10=j;go('bayBug')}
  if(k==='home'){n.panel10=hero?0:1;go()}
  if(k==='lesson')outline(courses[j])
  if(k==='start')lesson(courses[j],c===undefined?0:+c,0)
  if(k==='visit')go(b)
  if(k==='tool')tools(b)
  if(k==='projects'){v.course19=j;go('clients')}
  if(k==='games'){n.game10=i;go('bayGames')}
  if(k==='play'){n.game10=j;go('bayGames')}
  if(k==='degree')go('bayDegree')
  if(k==='learn')lab(j,true)
  if(k==='lab')lab(j)
  if(k==='mode'){
   n[s.free?'freeSite10':'storySite10']=i
   n.free10=+!s.free;n.panel10=0;n.site10=n[s.free?'storySite10':'freeSite10']??0
   cam.report='';cam.mode=0;cam.zoom=1;cam.angle=.28;go()
  }
  if(k==='export')exportFiles(bayFiles(v,s))
  if(k==='skill'){s.career=j;go()}
  if(k==='style'){
   const limit=b==='pet'?3:4,owned=s.free?limit:Math.min(limit,1+Math.floor(s.solved.reduce((u,t)=>u+t,0)/2))
   s[b]=(s[b]+1)%owned;go()
  }
  if(k==='build'&&s.levels[i]<3){
   s.levels[i]++;s.wear[i]=0;cam.build=i;tone(349,.13);tone(523,.15,.12);go()
  }
  if(k==='repair'&&s.wear[i]){s.wear[i]=0;go()}
  if(k==='next'&&ready&&n[key(s,i)+'paid']&&i===s.chapter){s.chapter++;s.rep+=10;s.credits+=20;s.research+=3;win('chapter'+i);gotoSite(Math.min(9,s.chapter))}
  if(k==='turn'){
   n.light10=0
   for(const t of sites)if(enabled(s,t.i))recordShift(s,t.i,lightCount,n,key(s,t.i))
   cam.receipt=enabled(s,i)?shiftReceipt(i,labels,n,key(s,i)):''
   const r=tick(s,lightCount)
   cam.report=r.short?'The crew is sharing power. Check the forecast.':'Shift complete! '+s.people+' neighbours · '+s.joy+'% happy'
   tone(440);go()
  }
  if(k==='details')ledger()
  if(k==='jobs')go('bayJobs')
  if(k==='rush')dispatch(j)
  if(k==='fulfill'&&deliver(s,j)){
   cam.report=request(s).name+' completed · +'+(j?50:20)+' cargo · +'+(j?10:4)+' mood and renown'
   win('request'+request(s).idx+'_'+j)
   tone(570);tone(850,.2,.09);go()
  }
  if(k==='music'){v.rewards.collection.music=!v.rewards.collection.music;go()}
  if(k==='guide')open('<h2>How your code runs the island</h2><p>Each building needs one small program. You can click its pin without walking there. Follow the highlighted button for your next step.</p><p><b>At the Harbor</b>, a ferry arrives with two cargo counts. Your function adds them. If it returns 5, the level 1 Harbor earns 5 cargo on a normal shift. The rest of the town earns its own income too.</p><p><b>Run checks</b> tests eight sets of inputs. <b>Send to Harbor</b> saves your results. <b>Next shift</b> uses the current result, pays the town and changes the inputs. You can edit the code and send it again.</p><p><b>Courses</b> teach concepts step by step. Use them whenever you want practice. Try it lets you change two inputs and predict the output. Challenges are optional games that earn medals. An existing medal also counts for the practice step.</p><h3>Moving around</h3><p>Click the ground to walk or use WASD or arrows. Drag to orbit. E opens a nearby workshop. Open the house for careers and outfits.</p><p>Advance shifts when you want. Each shift feeds new inputs into your deployed rules. Your town stays put while you study. Every active course beacon adds a coin before shortages. Visit Sailing to earn beacons.</p><p>Creative mode has its own town. Build for free, place new structures and try different policies. It awards no campaign progress for town challenges.</p>')
 }
 const bind=(root,fn=select)=>root.querySelectorAll('[data-bay]').forEach(el=>el.onclick=()=>fn(el.dataset.bay))
 const practiced=!!(n[key(s,i)+'try']===3||s.solved[i])
 const ready=!!(s.levels[i]&&practiced&&correct(s.runs[i],i))
 const stats=()=>Object.entries(labels).map(([k,label],a)=>`<div>${icon(glyphs[a])}<span>${label}</span><b>${s[k]}${k==='joy'?'%':''}</b></div>`).join('')
 function ledger(){
  const preview=tick(JSON.parse(JSON.stringify(s)),beacons.filter(Boolean).length)
  open(`<h2>Shift ${s.turn+1} forecast</h2><div class="stats10">${stats()}</div><p>${eventNames[s.turn%8]} · ${preview.cost} power and ${preview.demand} compute required. ${preview.short?'Supply falls short. Production is halved.':'Supply covers demand.'}</p><div class="ledger10">${sites.map(({name,res},j)=>`<div>${name} <b>${s.wear[j]>=5?'Needs repair':enabled(s,j)?'+'+preview.raw[j]+' '+labels[res]:'Idle'}</b></div>`).join('')}</div><p>Projected change including upkeep, trade, buildings and ${beacons.filter(Boolean).length} course beacons</p><p>${Object.entries(preview.changes).map(([k,x])=>labels[k]+' '+(x>0?'+':'')+x).join(' · ')}</p><p>Each shift supplies at least 8 cargo, 3 timber, 6 power, 1 compute and 1 research. Mood of 60% or better attracts new residents. Wear at 5 pauses a site. The repair crew visits every eighth shift.</p>`)
 }
 if(v.view==='bayJobs')return dispatch()
 if(v.view==='bayGames')return challenges()
 if(v.view==='bayLab')return workshop()
 if(v.view==='bayLearn'||v.view==='bayBug')return (v.view==='bayBug'?hunt:learn)({s,id:i,n,enter,btn,link,primary,over,bind,select,saveNow,tone,win,lab})
 if(v.view==='bayDegree')return graduation()
 function dispatch(rush=0){
  const d=request(s,rush),complete=s.lastJob===s.turn+1
  enter(top('Community board','Shift '+(s.turn+1)+' · '+s.orders+' completed jobs','clipboard-list')+`<div class="grid10" id="dispatch10"><article class="panel10">
   ${over(d.name,'flag')}<h2>${sites[d.pair[0]].npc} &amp; ${sites[d.pair[1]].npc}</h2>
   <div class="quote10">${d.ask}</div>
   ${complete?'<p>Delivered. Come back next shift for a new request.</p>':`
   <div class="wTools">${btn('rush:0','Standard','ship',rush?'subtle':'primary')}${btn('rush:1','Double order','zap',rush?'primary':'subtle')}</div>
   <p>Both workshops need power, a full set of passing checks and enough output this shift. Increase production by upgrading a workshop. Each shift brings a different pair.</p>
   ${d.pair.map((j,t)=>`<div class="live10">${icon(d.ready[t]?'circle-check':'circle-dot')}${sites[j].name} · ${output(s,j)} / ${d.need[t]} ${sites[j].unit}</div>${btn('site:'+j,d.ready[t]?'Visit '+sites[j].name:!s.levels[j]?'Build '+sites[j].name:!correct(s.runs[j],j)?'Program '+sites[j].name:s.wear[j]===5?'Repair '+sites[j].name:'Upgrade '+sites[j].name,'arrow-right')}`).join('')}
   <p>Spend ${d.expense} ${labels[d.resource].toLowerCase()} · ${s[d.resource]} available</p>
   ${primary('fulfill:'+rush,'Deliver for '+(rush?50:20)+' cargo','ship',!d.ok)}`}
   ${btn('back','Back to the island','arrow-left')}</article><aside class="panel10"><h2>Why take a job?</h2><p>Trade resources for cargo, raise morale and earn renown. Double orders pay more and need twice the normal production.</p><p>Standard · +4 mood and renown</p><p>Double · +10 mood and renown</p>${btn('details','Forecast shift','gauge')}${btn('turn','Advance to next job','sunset')}</aside></div>`)
  bind($('v8'))
 }
 const current=Math.min(9,s.chapter),done=s.chapter===10
 const title=s.free?'Creative coast':done?'Future City':sites[current].chapter
 let near=-1,placing=-1,night=n.light10===1||(!n.light10&&s.turn%4===3),activeGame=s.solved[i]
 function house(){
  const medals=s.solved.reduce((u,t)=>u+t,0)
  return `${over('My cottage' ,'store')}<h2>Meet your crew</h2><p>🏡 ${v.rewards.collection.chapters.length} chapter beacons · Finish a chapter to hang a new lantern at home.</p><p>Choose a career perk. You can change it at home between shifts.</p>${careers.map((x,j)=>btn('skill:'+j,x+' · '+['+2 timber','+1 research','slower wear'][j],s.career===j?'check':null)).join('')}<h3>Appearance</h3><p>${s.free||medals>=6?'All colors unlocked.':'A new palette unlocks every two challenge medals. Next at '+(2+2*Math.floor(medals/2))+'.'}</p>${btn('style:coat','Jacket · '+['Tangerine','Ocean','Lemon','Lilac'][s.coat],'star','subtle',!s.free&&medals<2)}${btn('style:pet','Drone · '+['Gold','Plum','Mint'][s.pet],'orbit','subtle',!s.free&&medals<2)}${btn('style:roof','Roof · '+['Poppy','Blue','Sun','Orchid'][s.roof],'store','subtle',!s.free&&medals<2)}<p>${s.solved.reduce((a,b)=>a+b,0)}/36 challenge medals · ${s.rep} renown</p>${primary('home','Back to work','arrow-left')}`
 }
 function task(){
  const ok=correct(s.runs[i],i),lv=s.levels[i],story=!s.free&&i===current&&!done
  const build=lv===3?'':btn('build',(lv?'Upgrade':'Build '+p.name)+' · free','hammer',!lv?'primary':'subtle')
  const active=enabled(s,i),info=impact(s,i,lightCount),paid=ready&&!!n[key(s,i)+'paid']
  const puzzleBtn=btn('play:'+i,(activeGame?'Replay ':'Play ')+games[i][0]+(activeGame?' · '+activeGame+'/3':''),activeGame?'circle-check':'gamepad-2','subtle')
  const codeBtn=btn('lab:'+i,ok?'Edit your code':s.runs[i]?'Fix your code':'Write '+p.name+' code',ok?'circle-check':'code-2',lv&&practiced&&!ok?'primary':'subtle')
  const needsRepair=s.wear[i]===5
  return `${over(p.name+' · '+(lv?'Level '+lv:'Chapter '+(i+1)),p.ic)}<h2>${courseTitle(p)}</h2>${crew(i)}
  ${!story&&!s.free&&!done?btn('site:'+current,'Resume '+sites[current].name,'arrow-left'):''}
  ${islandLesson({s,i,beacons:lightCount,icon,labels,paid,solved:practiced,scene:picture,receipt:paid?shiftReceipt(i,labels,n,key(s,i)):''})}
  <div class="steps10">
  ${!lv?build:!practiced?primary('learn:'+i,n[key(s,i)+'try']?'Continue practice':'Try it with '+p.npc,'play'):!ok?codeBtn:''}
  ${needsRepair?primary('repair','Repair workshop','wrench'):''}
  ${lv&&practiced&&ok&&active?btn('turn','Next shift · +'+info.delta+' '+labels[p.res].toLowerCase(),'sunset',paid&&story?'subtle':'primary'):''}
  ${story&&ready&&paid?btn('next',i===9?'Complete the story':'Next chapter · '+sites[i+1].name,'arrow-right',paid?'primary':'subtle'):''}
  </div>
  ${active?`<div class="live10">${icon('circle-check')} +${info.delta} ${labels[p.res]} this shift<span>Wear ${s.wear[i]}/5</span></div>`:''}
  <div class="skip23">${practiced?link('learn:'+i,'Practice','play'):''}${!practiced||ok?link('lab:'+i,ok?'Edit your code':'Go straight to code','code-2'):''}${lv?link('play:'+i,'Side game','gamepad-2'):''}${lv&&practiced?link('bug:'+i,n[key(s,i)+'bug']?'Bug caught':'Find the bug','flask-conical'):''}</div>
  <details class="courses10"><summary>Learn the skills · ${p.classes.length} courses</summary><p>These courses are optional. They teach the ideas behind this workshop. Open one to study, then use Island to return here.</p>${link('start:0:14','Python · Functions and return','code-2')}${link('start:1:10','JavaScript · Functions and return','code-2')}${p.classes.map(j=>link('lesson:'+j,courses[j].name,beacons[j]?'circle-check':'book-open')).join('')}</details>
  <details class="courses10 extra23"><summary>Workshop options</summary><div class="steps10">${puzzleBtn}${lv?build:''}${s.wear[i]&&!needsRepair?btn('repair','Repair · free','wrench'):''}</div><p>${p.story}</p></details>
  ${s.free?`<h3>Place a building</h3><select id="pieces10"><option value="-1">Walk</option>${decor.map((x,j)=>'<option value="'+j+'">'+x+' · +'+(j===1?'':'1 ')+bonus[j]+'</option>').join('')}<option value="6">Remove nearest</option></select><p id="placement10">Pick a design, then tap open ground. ${s.plots.length}/36 placed.</p>`:''}`
 }
 enter(`<section id="bay10"><div class="cityHead head10"><div>${over(s.free?'Creative · separate save':'Campaign · chapter '+(current+1)+' / 10','flag')}<h1>Sunrise Bay</h1></div>
 <div class="wTools"><details class="atlas24"><summary>${icon('map')} Chapters ${icon('chevron-down')}</summary><div>${sites.map((t,j)=>btn('chapter:'+j,'<b>'+(j<s.chapter?'✓':j+1)+' · '+t.name+'</b><span>'+concepts[j]+'</span>',t.ic,i===j?'primary':'subtle')).join('')}</div></details>${link('guide','How to play','circle-help')}${btn('visit:town','Sailing','ship')}${btn('games','Challenges','gamepad-2')}${btn('degree','Graduation','graduation-cap')}${btn('mode',s.free?'Story':'Creative','box')}</div></div>
 <div class="header23"><span>${icon('flag')} ${s.free?'Experiment freely in your own town.':done?'All chapters complete. Try a community job.':'Choose a workshop, try its rule, then write the code that runs it.'}</span><div>${icon('star')} ${v.rewards.sparks} Sparks · ${v.rewards.collection.chapters.length} beacons ${link('details','Town stats','gauge')}</div></div><div class="grid10"><div>
 ${[0,1].map(ch=>lit(ch)?
   `<div class="baySign">${ch?"Ticket kiosk · Beacon online":"Welcome board"}　${esc(v.deployed["pier"+ch]||(ch?"Now boarding":"Ahoy!"))}</div>`:"").join("")}
 <div id="land10"><canvas aria-label="Sunrise Bay in 3D. Click to walk, drag to rotate. Choose a workshop pin to visit it."></canvas>
 ${[...sites,{name:'Home',ic:'store'}].map(({name,ic},j)=>`<button class="pin10 ${masts[j]?'mast'+masts[j]:''} ${s.levels[j]?'built24':''} ${(hero?j===10:i===j)?'selected':''} ${j<10&&enabled(s,j)?'lit':''}" data-pin="${j}" data-bay="${j===10?'home':'site:'+j}" title="${j===10?name:concepts[j]}" aria-label="${j===10?name:name+' · '+concepts[j]+(masts[j]?' · '+programs[j].count+' programs':'')}">${j===10?icon('store'):j+1}<span>${name}</span></button>`).join('')}
 ${cam.receipt&&!hero?`<div class="earned24">${icon('star')} ${p.name} · +${n[key(s,i)+'gain']} ${labels[p.res]}</div>`:''}
 <div class="glass10">${icon(night?'moon':'sun')} Shift ${s.turn+1} · ${shifts[s.turn%4]} · ${skies[weather(s)]}</div>
 <div id="camera10"><button id="orbit10" title="Turn camera">${icon('rotate-ccw')}</button><button id="zoomOut10" aria-label="Zoom out">−</button><button id="zoomIn10" aria-label="Zoom in">+</button><button id="cam10">${['Orbit','High','Follow'][cam.mode]}</button><button id="light10" title="Light · auto, night, day">${icon(night?'sun':'moon')}</button></div>
 <button class="primary" id="near10" hidden></button></div>
 <div class="under10">${btn('programs',p.name+' programs · '+programs[i].count+' / '+programs[i].rows.length,'code-2',programs[i].count?'primary':'subtle')}${link('details',eventNames[s.turn%8],'gauge')}${btn('jobs',s.lastJob===s.turn+1?'Delivered':'Community job',s.lastJob===s.turn+1?'circle-check':'clipboard-list')}<div class="stretch"></div>${!hero&&ready&&enabled(s,i)?'':btn('turn','Next shift','sunset')}</div>
 <div id="log10" role="status">${hero&&cam.receipt?'<div class="receipt23">'+icon('circle-check')+esc(cam.receipt)+'</div>':''}${esc(cam.report||'Click to walk · Drag to orbit · WASD or arrow keys to move · E to visit')}</div></div>
 <aside class="panel10 guide23">${hero?house():task()}</aside></div>
 <div class="under10">${over(done&&!s.free?'Story complete':title,'flag')}${!s.free?sites.map((x,j)=>`<button class="dot10 ${j<s.chapter?'passed':current===j&&!done?'here':''}" data-bay="site:${j}" title="${x.chapter}">${j+1}</button>`).join(''):btn('export','Export town','download')}<div class="stretch"></div>${link('home','Home','store')}${link('music',v.rewards.collection.music?'Music on':'Music off','volume-2')}${link('visit:bag','Portfolio','backpack')}</div></section>`)
 bind($('bay10'))
 const atlas=$('bay10').querySelector('.atlas24')
 $('bay10').addEventListener('click',ev=>{if(!atlas.contains(ev.target))atlas.open=false})
 atlas.onkeydown=e=>{if(e.key==='Escape'){atlas.open=false;atlas.querySelector('summary').focus()}}
 const visit=()=>near===10?select('home'):near>=0&&gotoSite(near)
 $('near10').onclick=visit
 if($('pieces10')){$('pieces10').value=String(cam.piece??-1);placing=+$('pieces10').value;$('pieces10').onchange=e=>{cam.piece=placing=+e.target.value}}
 const scene=drawBay({root:$('land10'),masts,cam,s,save,night,changed:saveNow,build:cam.build??-1,onSelect:visit,
  onPlace:point=>{
   if(!s.free||placing<0)return false
   const [x,y]=point.map(t=>Math.round(t*2)/2),d=([a,b])=>Math.hypot(x-a,y-b)
   if(placing===6){
    const j=s.plots.findIndex(z=>d(z)<1)
    if(j>=0)s.plots.splice(j,1)
   }else if(Math.abs(x)>7.5||Math.abs(y)>5.5||s.plots.length>=36||sites.some(t=>d(t.pos)<1.8)||d([0,0])<1.7||s.plots.some(t=>d(t)<1)){
    $('placement10').textContent='Find open land away from a workshop or remove a building at the limit.';return true
   }else s.plots.push([x,y,placing])
   saveNow();scene.update();tone(660);$('placement10').textContent=s.plots.length+'/36 placed · select Walk to finish.';return true
  },
  active:j=>{if(j===near)return;near=j;$('near10').hidden=j<0;$('near10').textContent='E · Visit '+(sites[j]?.name||'Home')}
 })
 cam.build=-1;cam.report='';cam.receipt=''
 $('cam10').onclick=()=>{cam.mode=(cam.mode+1)%3;$('cam10').textContent=['Orbit','High','Follow'][cam.mode];scene.update()}
 $('orbit10').onclick=()=>{cam.angle+=Math.PI/4;scene.update()}
 $('light10').onclick=()=>{n.light10=night?2:1;go()}
 $('light10').title='Preview lighting until next shift'
 $('zoomOut10').onclick=()=>{cam.zoom=Math.max(.74,cam.zoom-.16);scene.update()}
 $('zoomIn10').onclick=()=>{cam.zoom=Math.min(2,cam.zoom+.16);scene.update()}
 return ()=>{closeDesk?.();scene.stop();storeBay(v,s)}

 function challenges(){
  const id=n.game10<12?n.game10:0,game=games[id]
  let level=Math.min(2,s.solved[id]),a=[0,0,0,0,0]
  enter(top('Challenge room','Twelve games · '+s.solved.reduce((a,b)=>a+b,0)+' of 36 medals','gamepad-2')+`<section id="games10" class="grid10 reverse10"><aside class="panel10">${games.map(([name],j)=>btn('play:'+j,name+' · '+s.solved[j]+'/3',sites[j]?.ic||'puzzle',id===j?'primary':'subtle')).join('')}</aside><section class="panel10"><div class="wTools" id="round10"></div><h2>${game[0]}</h2>${id<10?'<div class="context23">'+sites[id].name+' · Optional side game · Earn medals and cargo.</div>':''}<p>${game[1]}</p><div id="play10"></div><div class="wTools">${primary('verify',id===2?'Run':'Check','play')}${btn('reset','Reset','rotate-ccw')}</div><p id="answer10" role="status"></p><div class="quote10">${game[2]}</div><div class="wTools">${id<10?btn('lab:'+id,'Code '+sites[id].name,'code-2',s.solved[id]?'primary':'subtle'):btn('lesson:'+(id===10?18:43),'Open course','book-open')}${btn('site:'+Math.min(9,id),'Return to site','arrow-left')}</div><h3>Open a larger simulation</h3><div class="wTools">${btn('visit:cargo','Cargo Yard','boxes')}${btn('tool:game','Level Studio','gamepad-2')}${btn('tool:signal','Signal Lab','circuit-board')}${btn('visit:sandbox','Code sandbox','terminal')}</div></section></section>`)
  function update(){
   const r=puzzle(id,level,a)
   if(id<10){
    const action=$('games10').querySelector('[data-bay="lab:'+id+'"]')
    action.className=s.solved[id]?'primary':'subtle'
    $('games10').querySelector('[data-bay="verify"]').className=s.solved[id]>level?'subtle':'primary'
   }
   $('round10').innerHTML=[0,1,2].map(j=>btn('round:'+j,'Round '+(j+1),s.solved[id]>j?'check':null,j===level?'primary':'subtle',j>s.solved[id])).join('')
   $('play10').innerHTML=r.html
   $('play10').dataset.game=id
   const slider=$('play10').querySelector('input')
   if(slider)slider.oninput=()=>{
    r.change(+slider.value)
    const preview=document.createElement('div')
    preview.innerHTML=puzzle(id,level,a).html
    $('play10').querySelector('.flight').replaceWith(preview.querySelector('.flight'))
    slider.nextElementSibling.textContent=slider.value
   }
   if(slider)slider.onchange=()=>{update();$('play10').querySelector('input').focus({preventScroll:true})}
   $('answer10').textContent='Try a move. Check whenever you are ready.'+r.score
   $('play10').onkeydown=e=>{
    if(e.target.matches('g[data-pick]')&&['Enter',' '].includes(e.key)){
     e.preventDefault();e.target.onclick()
    }
   }
   $('play10').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
    const move=+b.dataset.pick
    r.change(move);tone(330+(move%10)*32,.09);update()
    if(puzzle(id,level,a).ok)tone(740,.14,.08)
    $('play10').querySelector('[data-pick="'+b.dataset.pick+'"]')?.focus({preventScroll:true})})
   bind($('v8'),action=>{
    if(action==='verify'){
     if(!r.ok){$('answer10').textContent=r.hint;tone(180);return}
     const first=level>=s.solved[id]
     let sparkAward=0
     if(first){s.solved[id]++;s.credits+=8;s.rep+=2;sparkAward=win('game'+id+'_'+level);saveNow()}
     update()
     $('answer10').textContent=(first?'Medal earned! ':'Solved. ')+(level<2?'Try the next round or write your rule.':'All three rounds complete.')+r.score
     if(id<10)$('answer10').textContent=(first?'Medal earned! ':'Solved. ')+guideFor(id).after+' Choose Code '+sites[id].name+' below.'
     if(sparkAward)$('answer10').textContent+=' · +1 Spark'
     tone(800)
    }else if(action==='reset'||action.startsWith('round:')){
     if(action!=='reset')level=+action.split(':')[1]
     a=[0,0,0,0,0];update()
    }else select(action)
   })
  }
  update()
 }
 function graduation(){
  enter(top('Graduation projects','Six multidisciplinary builds','graduation-cap')+`<section class="degrees10" id="degrees10">${degrees.map(d=>{
   let c=deliveredClient(v,d),valid=pairOk(s,d),ok=result(s,d)&&valid,passed=ok&&c&&v.wins['sunrise_degree'+d.i]&&!s.free
   return `<article class="panel10">${over(passed?'Graduated':(Number(!!c)+Number(correct(s.runs[d.a],d.a))+Number(correct(s.runs[d.b],d.b))+Number(!!ok))+' / 4 milestones','medal')}<h2>${d.name}</h2><p>Deliver a ${courses[d.ci].name} client project. Write both component functions and test their combined behavior.</p>
    ${btn('projects:'+d.ci,c?esc(c.title):courses[d.ci].name+' · choose a client',c?'circle-check':'hammer')}
    ${[d.a,d.b].map((j,k)=>btn('lab:'+j,(k?'B':'A')+' · '+sites[j].name,correct(s.runs[j],j)?'circle-check':'code-2')).join('')}
    <div class="quote10"><b>Change request</b>${d.goal}</div>${primary('lab:'+d.i,ok?'Inspect demo and handover':'Build integration',ok?'circle-check':'workflow',!valid)}
    ${valid?'':'<small>Deploy both components with 8 passing checks each.</small>'}</article>`
  }).join('')}</section>`)
  bind($('v8'))
 }
 function workshop(){
  let id=n.lab10<16?n.lab10:i,part=[...sites,...degrees][id],final=id>=10
  if(final&&!pairOk(s,part))return graduation()
  const js=!!n.js10,lang=js?'JavaScript':'Python',k=key(s,id),draft=k+(js?'js':'py'),rows=rowsFor(s,part),initial=signature(part,js),example=signature(part,js,js?part.js:part.py)
  const [a,b]=part.args.split(', '),flow=final?sites[part.a].name+' + '+sites[part.b].name+' → '+part.name:'Step 3 of 4 · Code earns '+labels[part.res].toLowerCase()
  const goal=part.goal,valid=deliveredClient(v,part)
  let pending=null,lastCode,ed,step=final?0:phase(s,id),instance
  const line=(args)=>part.fn+'('+args.join(', ')+')'
  const bar=final?top(part.name,flow,part.ic):`<div class="bar24">${link('site:'+id,'Sunrise Bay','arrow-left')}${over(part.name+' · Step 3 of 4',part.ic)}<div class="wTools">${btn('lang:0','Python',null,js?'subtle':'primary')}${btn('lang:1','JavaScript',null,js?'primary':'subtle')}</div></div>`
  enter(bar+`<div class="wWorkbench ${final?'':'work24'}" id="lab10"><section class="wBrief">
  ${final?`<div class="wTools">${btn('lang:0','Python',null,js?'subtle':'primary')}${btn('lang:1','JavaScript',null,js?'primary':'subtle')}${link('degree','Projects','arrow-left')}</div><h2>Integrate both services</h2><div class="purpose23">${goal}</div><p>${part.teach}</p>`:`<div class="bar24"><h2>${concepts[id]}</h2>${link('learn:'+id,'Try it','play')}</div>
  <p>${guideFor(id).meaning}</p><div id="live24"></div>`}
  <div class="trace10" id="trace10"></div>
  <div class="wTools">${final?'':btn('jump','Write code','code-2','jump24 primary')}${btn('prev','Previous','chevron-left')}${btn('forward','Next input','chevron-right')}</div>
  ${final?'':'<details id="predict24"><summary>Predict the return value</summary>'}
  <div class="wTools"><input type="number" id="guess10" aria-label="Predicted return value" placeholder="Predict output">${btn('guess','Predict','lightbulb')}</div><p id="predict10" role="status"></p>${final?'':'</details>'}
  <details><summary>Walk me through it</summary>${final?'':`<p>${js?'function':'def'} introduces the job named <code>${part.fn}</code>. The names inside parentheses hold the two inputs in order. Each time the workshop calls it, those names get new values.</p><p>${js?'Keep the calculation inside the braces. End the return line with a semicolon.':'Keep four spaces before return so Python knows this line belongs to the function.'}</p>`}<p>${part.example||'Apply the change request to both inputs. Read the recorded outputs for A and B.'} The first line names the function. Return sends one value back to the caller. Type the calculation in place of 0.</p><pre>${esc(example)}</pre></details>
  <details id="try10"><summary>Write your own test</summary><p>Choose two whole numbers between 0 and 9. Predict what your rule should return. A passing case outside the eight examples counts towards testing. Your latest three custom tests are saved with this workshop.</p>
  <div class="wTools">${[a,b,'Expected'].map((x,i)=>'<label>'+x+'<input id="custom10_'+i+'" type="number" min="0" max="'+(i===2?100:9)+'"></label>').join('')}</div>${btn('custom','Test current code','flask-conical')}<p id="case10" role="status"></p><div id="saved10"></div></details>
  <details><summary>Real-world trade-offs</summary><p>${js?'JavaScript fits interactive dashboards and server handlers. Validate values from forms because + can join text instead of adding numbers.':'Python fits reporting and data pipelines. Compact formulas can hide assumptions. Name intermediate results and test limits before using them on a live feed.'} This simulator accepts whole numbers from 0 to 30. It stores eight outputs at deployment and reuses them on each cycle.</p></details>
  ${final?'':`<div class="wTools">${link('start:'+(js?1:0),'Start with the basics','book-open')}${link(js?'start:1:10':'start:0:14','Learn how return works','code-2')}</div>`}
  </section><div>${final?'':`<div class="goal24"><b>${part.name} · Write a rule</b><span>${id===0?'A function is a named job. <code>return</code> sends its answer back to the crew. ':''}In the starter code, replace <code>0</code> after <code>return</code> with a calculation using <code>${a}</code> and <code>${b}</code>. Run checks to try eight inputs.</span><details><summary>Show a coding hint</summary><p>${ruleTip(id,js)}</p></details></div>`}${desk(part.fn+(js?'.js':'.py'),'Run checks')}<div id="send23" aria-live="polite"></div><div class="panel10" id="report10"></div></div></div>`)
  instance=$('lab10')
  function trace(){
   let [args,want]=rows[step]
   $('trace10').innerHTML=over((!final&&step===phase(s,id)?'This shift':'Test '+(step+1)+' of 8')+' · '+line(args),'workflow')+`<div><b>${a}<strong>${args[0]}</strong></b><span>,</span><b>${b}<strong>${args[1]}</strong></b>→<b>${part.fn}<strong>${pending?pending[step]:s.runs[id]?.[step]??'?'}</strong></b></div><small>${pending?'Last run':s.runs[id]?'Deployed':'Inputs → function → return value'} · ${part.unit}</small>`
   if(!final){
    $('live24').innerHTML=picture(part,args)+inputs(part,args)
    const [math,reason]=explain(part,args)
    $('trace10').innerHTML=`<strong>${step===phase(s,id)?'This shift':'Test '+(step+1)} · ${line(args)}</strong><div class="math24"><span>${math}</span><b>Goal ${want}</b></div><small>${reason} ${pending?'Last run returned '+pending[step]+'.':s.runs[id]?'Sent version returns '+s.runs[id][step]+'.':''}</small>`
   }
   $('guess10').value=''
   $('predict10').textContent=(s.tests[id]&(1<<step))?'Predicted correctly · '+want:'What number should come back?'
  }
  function reportAction(){
   const host=$('send23')
   if(final){host.innerHTML='';return}
   $('exec8').className=pending&&pending.every((x,j)=>x===rows[j][1])?'subtle':'primary'
   const valid=pending&&pending.every((x,j)=>x===rows[j][1])
   const values=pending||s.runs[id]
   if(!values){host.innerHTML='';return}
   if(!pending&&ed&&v.deployed[k]!==ed.state.doc.toString()){host.innerHTML='<small>The island still uses your last sent version. Run checks on this draft to preview a change.</small>';return}
   const predicted=impact(s,id,lightCount,values),at=predicted.at
   const note=predicted.running?'Your rule '+(pending?'would add ':'will add ')+predicted.delta+' '+labels[part.res].toLowerCase()+' this shift.':s.levels[id]?'Repair this workshop before collecting rewards.':'Build this workshop before collecting rewards.'
   const call=line(rows[at][0])
   host.innerHTML=`<div class="result23"><div><b>${pending?'Preview':'On the island'} · ${part.name}</b><code>${call} → ${values[at]} ${part.unit}</code>${note}</div>${pending?valid?primary('deploy','Send to '+part.name,'rocket'):btn('deploy','Use as a trial','rocket'):btn('site:'+id,'See it on the island','arrow-right',v.deployed[k]===ed?.state.doc.toString()?'primary':'subtle')}</div>`
   bind(host,action)
  }
  function review(){
   reportAction()
   const panel=$('report10'),r=report(s,part),shipped=s.runs[id],ok=result(s,part)
   const cases=pending||shipped
   panel.hidden=!cases&&!final
   panel.innerHTML=`${cases?`<small>${pending?'Last run':'Sent version'} · Select an input pair to inspect the result.</small><div class="rows10">${rows.map(([[x,y],want],j)=>`<button data-bay="row:${j}" class="${cases[j]===want?'positive10':'negative10'}">${x}, ${y} → ${cases[j]} ${cases[j]===want?'✓':'≠ '+want}</button>`).join('')}</div>`:''}
    ${pending&&final?primary('deploy',pending.every((x,j)=>x===rows[j][1])?'Deploy passing rule':'Deploy trial · partial results','rocket',final&&!pending.every((x,j)=>x===rows[j][1])):''}
    ${shipped?`<h3>Deployed review · ${r.functionality+r.testing+r.self}/100</h3><p>Functionality ${r.functionality}/35 · testing ${r.testing}/15 · self-review ${r.self}/50</p>
    <details><summary>Review and refactor</summary><p>Earn 2 points per distinct prediction and 3 per custom test, up to three of each. Rate the deployed code yourself. The game checks outputs, predictions and your test expectations.</p><pre>${esc(v.deployed[k])}</pre>
    ${audit.map((x,j)=>`<label><input type="checkbox" data-review="${j}" ${s.reviews[id]&(1<<j)?'checked':''}>${x} (+${weights[j]})</label>`).join('')}</details>`:'<small>Passing checks lets you send a rule. A trial can earn resources but only a fully correct rule completes the coding step.</small>'}
    ${final&&ok?`<h3>Integration demo</h3><p>Advance through eight recorded shifts to inspect the two live inputs and your result.</p><div id="demo10"></div>${btn('sample','Next shift','step-forward')}<label>Handover · explain your rule and one limitation<textarea id="note10" maxlength="2000">${esc(v.drafts[k+'note']||'')}</textarea></label>${primary('submit','Graduate','graduation-cap',!valid||s.free)}${btn('package','Export bundle','download')}<p id="status10">${s.free?'Return to Story for graduation.':!valid?'Deliver a '+courses[part.ci].name+' client project first.':v.wins['sunrise_degree'+id]?'Graduated':'Your handover is self-assessed.'}</p>`:''}
    `
   bind(panel,action)
   panel.querySelectorAll('input[data-review]').forEach(el=>el.onchange=()=>{s.reviews[id]^=1<<+el.dataset.review;saveNow();review();panel.querySelector('details').open=true})
   if($('note10')){$('note10').oninput=e=>{v.drafts[k+'note']=e.target.value;saveNow()};demo()}
  }
  function demo(){
   if(!$('demo10'))return
   $('demo10').innerHTML=[...rows[step][0],s.runs[id][step]].map((x,j)=>`<div class="scale10">${[sites[part.a].name,sites[part.b].name,'Result'][j]} · ${x}<i style="width:${x*5}%"></i></div>`).join('')
  }
  function savedTests(){
   $('saved10').innerHTML=s.probes[id].map(([a,b,y])=>'<p>'+line([a,b])+' → '+y+'</p>').join('')
  }
  savedTests()
  async function action(a){
   let [op,arg]=a.split(':')
   if(op==='jump'){$('workCode').scrollIntoView({block:'center'});ed.focus();return}
   if(op==='custom'){
    const fields=[0,1,2].map(t=>$('custom10_'+t)),[x,y,want]=fields.map(el=>el.valueAsNumber)
    const out=$('case10')
    if(fields.some(el=>!el.value||!el.checkValidity())){out.textContent='Enter two whole numbers from 0 to 9 and an expected result from 0 to 100.';return}
    const src=ed.state.doc.toString(),target=part.rule(x,y)
    if(src.length>16000||$('exec8').disabled)return
    $('exec8').disabled=true;out.textContent='Running your example…'
    const response=await runJob({lang},src,{expr:part.fn,rows:[[[x,y],target]],observe:true},document.createElement('div'))
    if(!instance.isConnected||ed.state.doc.toString()!==src)return
    $('exec8').disabled=false
    const value=response.evidence?.[0]
    if(!value){out.textContent=response.error||'No result. Check your syntax.';return}
    out.textContent=line([x,y])+' returned '+value.got+'. You expected '+want+'. The rule requires '+target+'.'
    if(value.pass&&want===target){
     if(pending){pending=null;review();trace();$('feedback8').textContent='Run all checks again to include this new test.'}
     if(rows.some(([[u,v]])=>x===u&&y===v)){out.textContent+=' Pick new inputs for testing credit.';return}
     s.probes[id]=[[x,y,target],...s.probes[id].filter(([u,v])=>x!==u||y!==v)].slice(0,3)
     saveNow();savedTests();review();tone(690);out.textContent+=' Saved.'
    }
    return
   }
   if(op==='lang'){n.js10=+arg;go('bayLab')}
   else if(['prev','forward','sample','row'].includes(op)){step=op==='row'?+arg:(step+(op==='prev'?7:1))%8;trace();demo();if(op==='row'&&!final)$('live24').scrollIntoView({block:'nearest'})}
   else if(op==='guess'){
    if($('guess10').value===''||Number($('guess10').value)!==rows[step][1])$('predict10').textContent='Try again. '+goal
    else{s.tests[id]|=1<<step;saveNow();trace();review();tone(740)}
   }else if(op==='deploy'&&pending&&lastCode===ed.state.doc.toString()){
    s.runs[id]=pending;pending=null;n[k+'paid']=0
    if(v.deployed[k]!==lastCode)s.reviews[id]=0
    v.deployed[k]=lastCode;v.notes[k]=+js
    if(result(s,part))win('code'+id)
    $('feedback8').textContent=final?'Integration saved. Inspect the demo below.':!s.levels[id]?'Rule saved. Build the site to put it to work.':result(s,part)?'All checks passed. The next shift will use this rule.':'Trial running. Compare the highlighted cases and refine the rule for chapter credit.'
    tone(720);saveNow();review();trace()
    if(!final)$('send23').scrollIntoView({block:'nearest'})
   }else if(op==='package')exportFiles(bayFiles(v,s,part))
   else if(op==='submit'&&valid&&result(s,part)&&!s.free){
    if($('note10').value.trim().length<30){$('status10').textContent='Write at least 30 characters about your rule and a limitation.';return}
    win('degree'+id);saveNow();$('status10').textContent='Graduated · '+part.name+'. Your export includes both components, the client project and handover.'
   }else select(a)
  }
  bind($('v8'),action)
  trace();review()
  ed=edit(lang,draft,initial,async src=>{
   if(src.length>16000)return
   const el=$('exec8'),out=$('feedback8')
   pending=null;review();trace()
   el.disabled=true;out.textContent='Testing all eight calls…'
   const full=[...rows,...s.probes[id].map(([x,y,w])=>[[x,y],w])]
   const r=await runJob({lang},src,{expr:part.fn,rows:full,observe:true},document.createElement('div'))
   if(!instance.isConnected||ed.state.doc.toString()!==src)return
   el.disabled=false
   const failed=r.evidence?.slice(8).find(item=>!item.pass)
   if(failed){
    const [args,want]=full[failed.index]
    pending=null;review();trace();out.textContent='Your saved test '+line(args)+' returned '+failed.got+'. Expected '+want+'. Fix this case before deploying.';return
   }
   const values=r.evidence?.slice(0,8).map(x=>{try{return JSON.parse(x.got)}catch{return null}})
   if(r.evidence?.length!==full.length||values?.length!==8||values.some(x=>!Number.isInteger(x)||x<0||x>30)){
    out.textContent=(final?'':coaching(part,js,src)+' ')+(r.error||'Check your result.')+' Return one whole number between 0 and 30 for each call.';return
   }
   pending=values;lastCode=src
   const miss=rows.findIndex((row,j)=>values[j]!==row[1])
   if(miss>=0)step=miss;else if(!final)step=phase(s,id)
   out.textContent=miss<0?(final?'8 / 8 passed. Deploy below to save this rule.':'8 / 8 passed. Send your code to '+part.name+' to use it on the island.'):line(rows[miss][0])+' returned '+values[miss]+'. Expected '+rows[miss][1]+'. '+(final?goal:coaching(part,js,src,rows[miss][0]))
   trace();review()
   if(!final&&miss<0)$('send23').scrollIntoView({block:'nearest'})
  },initial.lastIndexOf('0'),1,()=>{$('case10').textContent='';if(pending||s.runs[id]){pending=null;trace();review()}})
  reportAction()
  if(cam.testPair&&!final){
   const [u,v]=cam.testPair
   cam.testPair=null
   $('try10').open=true
   $('custom10_0').value=u;$('custom10_1').value=v
   $('case10').textContent='Your bug hunt inputs are ready. Predict the correct result, then run your own code.'
   $('try10').scrollIntoView({block:'nearest'});$('custom10_2').focus({preventScroll:true})
  }
 }
}

