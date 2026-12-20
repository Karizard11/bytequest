import {visibleFrames} from './src/feedback/frames'

import {homes,lights,sails,points,stars,medals,phases,keyFor} from './tides'
import {MW,MH,islands,docks,treasure,circuit,surface} from './sea-art'
import {names} from './missions'
import {palette} from './island'

const $=id=>document.getElementById(id)
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const inside=([x,y],w=95,h=57)=>islands.findIndex(([a,b])=>((x-a)/w)**2+((y-b)/h)**2<1)
const water=p=>p[0]>=17&&p[0]<=MW-17&&p[1]>=31&&p[1]<=MH-20&&inside(p)<0
function clear(a,b){
 if(!water(b))return false
 const dx=(b[0]-a[0])/95,dy=(b[1]-a[1])/57
 return islands.every(([x,y])=>{
  const u=(a[0]-x)/95,w=(a[1]-y)/57
  const k=Math.max(0,Math.min(1,-(u*dx+w*dy)/(dx*dx+dy*dy||1)))
  return (u+k*dx)**2+(w+k*dy)**2>=1
 })
}
// Route around the coast while leaving manual steering available at any time.
export function plot(a,b){
 if(clear(a,b))return [b]
 if(!water(b))return []
 const cell=p=>p.map(n=>Math.round(n/20)*20),first=cell(a)
 const q=[],seen=new Set()
 for(let dx=-20;dx<=20;dx+=20)for(let dy=-20;dy<=20;dy+=20){
  const p=[first[0]+dx,first[1]+dy]
  if(clear(a,p)){q.push([p,[p]]);seen.add(p.join())}
 }
 for(let i=0;i<q.length;i++){
  const [p,path]=q[i]
  if(clear(p,b)){
   const result=[...path,b],route=[]
   let pos=a
   for(let j=0;j<result.length;){
    let k=result.length-1
    while(k>j&&!clear(pos,result[k]))k--
    pos=result[k];route.push(pos);j=k+1
   }
   return route
  }
  for(const [dx,dy] of [[20,0],[-20,0],[0,20],[0,-20]]){
   const next=[p[0]+dx,p[1]+dy],key=next.join()
   if(!seen.has(key)&&clear(p,next)){seen.add(key);q.push([next,[...path,next]])}
  }
 }
 return []
}
export function sea(ctx){
 const {v,save,esc,icon,courses,show,enter,actions,btn,open,tone,lesson,outline,refresh,award}=ctx
 const ci=()=>v.notes.seaCourse
 if(!homes[v.district].includes(ci()))v.notes.seaCourse=homes[v.district][0]
 const stats=courses.map(c=>lights(v,save,c)),counts=homes.map(g=>[g.filter(i=>stats[i].active).length,g.length])
 const level=stats.filter(s=>s.active).length
 const port=v.district
 const cursor=()=>v.notes.sail20||0
 let pos=[...docks[port]],route=[],face=1,elapsed=0,wake=[],targetPort=-1,burst=[],last=-200,race=null
 const keys=new Set()
 const pin=(i)=>`<button class="port20 ${i===port?'selected':''}" data-port20="${i}" style="left:${islands[i][0]*100/MW}%;top:${(islands[i][1]+71)*100/MH}%;--beacon:${palette[i]}" aria-label="Sail to ${names[i]}, ${counts[i][0]} of ${counts[i][1]} lights"><i></i>${names[i]}<small>${counts[i][0]}/${counts[i][1]}</small></button>`
 enter(`<div class="cityHead seaHead"><div><div class="overline">${icon('compass')} Byte Islands · ${level} / 49 beacons lit</div><h1>Captain’s chart</h1></div>
 <div class="wTools">${btn('bay','Sunrise Bay','store')}<button class="subtle" id="guide20">${icon('circle-help')} How to play</button><button class="subtle" id="sails20">${icon('ship')} Shipyard <b id="score20">★ ${points(v)}</b></button>${btn('city','3D city','box')}</div></div>
 <div class="seaGrid"><div class="seaLeft"><div id="sea20" class="canvas20">
 <canvas id="atlas20" tabindex="0" aria-label="Sail with WASD or arrow keys. Click a port to plot a course. Collect floating chests."></canvas>
 <div id="ports20">${islands.map((_,i)=>pin(i)).join('')}</div>
 <div class="seaTools"><button class="subtle" id="light20">${icon(v.night?'sun':'moon')} ${v.night?'Day':'Night'}</button><button class="subtle" id="sprint20">${icon('flag')} Buoy sprint</button></div>
 <div class="race20" id="race20" hidden></div>
 <div id="banner20" role="status" hidden></div>
 <div id="steer20">Click the sea to sail · WASD / arrows</div></div>
 <div class="seaUnder"><div><b id="chests20"></b><span id="best20"></span></div><button class="link" id="resetShip20">${icon('anchor')} Return to port</button></div>
 <div class="wTools seaLinks">${btn('cargo','Cargo Yard','boxes','link')}${btn('shift','Dispatch','gauge','link')}${btn('sandbox','Sandbox','terminal','link')}${btn('bag','Portfolio','backpack','link')}</div></div>
 <section id="port20" class="citySide"></section></div><div id="return11"></div>`)
 const host=$('sea20'),canvas=$('atlas20')
 const scene=surface(canvas,MW,MH,a=>a.atlas(v.night,counts))
 const {draw:a,c}=scene
 actions()
 let bannerTimer
 function message(text,ms=2300){
  clearTimeout(bannerTimer);$('banner20').hidden=false;$('banner20').textContent=text
  bannerTimer=setTimeout(()=>{if(host.isConnected)$('banner20').hidden=true},ms)
 }
 function scores(){
  $('score20').textContent='★ '+points(v)
  $('chests20').textContent=treasure.filter((_,i)=>v.wins['cache20_'+i]).length+' / 8 chests'
  $('best20').textContent=v.best.sprint20?'Fastest sprint · '+(v.best.sprint20/1000).toFixed(2)+'s':'Collect chests to unlock sails'
 }
 function sidebar(){
  const d=v.district,g=homes[d],i=ci(),course=courses[i],s=stats[i]
  const n=course.lessons.findIndex(l=>save.academy.marks[l.key]!==7),next=Math.max(n,0)
  const stage=[0,1,2].find(k=>!v.wins[keyFor(i*3+k)])??0
  const el=$('port20')
  el.style.setProperty('--accent',palette[d])
  el.innerHTML=`<div class="overline">${icon('anchor')} ${names[d]} · ${counts[d][0]} / ${g.length} lit</div>
  <div class="courseGrid20">${g.map(k=>`<button class="subtle ${i===k?'on':''}" data-select20="${k}" aria-pressed="${i===k}" title="${esc(courses[k].name)}">${icon(stats[k].active?'circle-check':courses[k].icon,stats[k].active?'#ffdb73':courses[k].color)}${esc(courses[k].name.replace(' · Object design',' objects').replace('Object-Oriented Programming','OOP').replace('Networking · Network+','Network+').replace('JavaScript Libraries','JS libraries').replace('Regular Expressions','Regex').replace('Functional Programming','Functional').replace('Solar Energy · pvlib','Solar · pvlib'))}</button>`).join('')}</div>
  <div class="seaRule"></div><div class="overline">${icon(s.active?'sun':'sparkles')} ${s.complete?'Mastered':s.active?'Beacon lit':'Light the beacon'}</div><h2>${esc(course.name)}</h2>
  <div class="courseStats20"><span>${s.lessons}/${course.lessons.length} lessons</span><span>${s.projects}/3 projects</span><span>★ ${s.stars}/9</span></div>
  <p>${s.complete?'All three routes, lessons and client projects complete.':s.active?'Complete all three routes, lessons and projects for mastery.':s.routes?'Finish one lesson or deliver a project to light this beacon.':(s.lessons||s.projects)?'Win a sailing route to light this beacon.':'Win a route and finish one lesson or project to light this beacon.'}</p>
  <button class="primary" id="play20">${icon('play')} ${s.routes===3?'Replay':s.routes?'Continue':'Play'} Reef Rally ${icon('arrow-right')}</button>
  <div class="routeTabs20">${phases.map((name,j)=>`<button class="subtle" data-stage20="${j}" title="${name}" aria-label="${name}, ${stars(v,i*3+j)} of 3 stars">${j+1} <span>${'★'.repeat(stars(v,i*3+j))+'☆'.repeat(3-stars(v,i*3+j))}</span></button>`).join('')}</div>
  <button class="subtle" id="lesson20">${icon('book-open')} ${n<0?'Review lesson 1':'Lesson '+(next+1)} · ${esc(course.lessons[next].title)}</button>
  <div class="seaUnder"><button class="link" id="projects20">3 capstones</button><button class="link" id="outline20">Course outline</button></div>
  <button id="boss20" class="link">${icon('trophy')} ${v.wins['b'+d]?'Replay':'Play'} ${names[d]} challenge</button>`
  el.querySelectorAll('[data-select20]').forEach(b=>b.onclick=()=>{v.notes.seaCourse=+b.dataset.select20;sidebar();refresh();tone(480,.06)})
  const play=k=>{v.notes.route20=i*3+k;show('rally')}
  el.querySelectorAll('[data-stage20]').forEach(b=>b.onclick=()=>play(+b.dataset.stage20))
  $('play20').onclick=()=>play(stage)
  $('outline20').onclick=()=>outline(course)
  $('lesson20').onclick=()=>lesson(course,next)
  $('projects20').onclick=()=>{v.course19=i;show('clients')}
  $('boss20').onclick=()=>show(d?'boss':'ferry')
  document.querySelectorAll('[data-port20]').forEach(b=>{b.classList.toggle('selected',+b.dataset.port20===d);b.setAttribute('aria-pressed',+b.dataset.port20===d)})
 }
 function choose(i){
  if(v.district===i)return
  v.district=i;v.notes.seaCourse=homes[i][0];sidebar();ctx.visitPort(i);refresh();tone(392,.08)
 }
 function sail(i){
  if(race)return
  choose(i);targetPort=i;route=plot(pos,docks[i])
  if(save.reduce){pos=[...docks[i]];route=[]}
 }
 $('resetShip20').onclick=()=>{endRace();sail(v.district)}
 document.querySelectorAll('[data-port20]').forEach(b=>b.onclick=()=>sail(+b.dataset.port20))
 $('light20').onclick=()=>{v.night=!v.night;scene.paint();$('light20').innerHTML=icon(v.night?'sun':'moon')+(v.night?' Day':' Night');refresh()}
 $('guide20').onclick=()=>open(`<h2>Captain’s guide</h2><h3>Explore eight ports</h3><p>Choose a port on the map, click open water or steer with WASD or arrows. Sail close to a floating chest to collect it. Your ship returns to the selected port when you leave the chart.</p>
 <h3>Light all 49 beacons</h3><p>Choose a course at a port. Complete a Reef Rally route and finish one lesson or deliver one course capstone there. The port gains a golden light. Your previous lessons and projects already count.</p>
 <h3>Earn sails</h3><p>Each course has three routes. Each route offers three stars. Replay to get a different lesson signal. Chests add one shipyard point each. Finish an eleven-buoy sprint in 30 seconds for three more points. New sails unlock permanently. Your best race time is saved.</p>
 <h3>Return to the city</h3><p>Open 3D city for the original districts and ferry. Restoring a district and lighting course beacons are separate goals.</p>`)
 $('sails20').onclick=()=>{
  open(`<h2>Shipyard</h2><p>${medals(v)} route stars · ${points(v)} total points. Earn points from stars, floating treasure and the sprint. Choosing a sail is free.</p><div class="sailGrid20">${sails.map(([title,col,trim,price],i)=>`<button class="subtle" data-sail20="${i}" ${price>points(v)?'disabled':''}><canvas width="150" height="120"></canvas><b>${title}</b>${i===cursor()?'Equipped':price>points(v)?'Unlock at '+price:'Equip'}</button>`).join('')}</div>`)
  document.querySelectorAll('[data-sail20]').forEach(b=>{
   const i=+b.dataset.sail20
   const {draw}=surface(b.querySelector('canvas'),110,91,()=>{})
   draw.boat(55,72,1,i,0)
   b.onclick=()=>{v.notes.sail20=i;refresh();$('modal').close();tone(660,.14);message(sails[i][0]+' equipped')}
  })
 }
 function endRace(){
  race=null;route=[];keys.clear()
  $('race20').hidden=true;$('ports20').hidden=false;$('sprint20').innerHTML=icon('flag')+' Buoy sprint'
  $('steer20').textContent='Click the sea to sail · WASD / arrows'
 }
 $('sprint20').onclick=()=>{
  if(race){endRace();message('Sprint stopped');return}
  route=[];pos=[...docks[0]];targetPort=-1;wake=[]
  race={time:0,index:0,started:false}
  $('ports20').hidden=true;$('race20').hidden=false;$('sprint20').textContent='End sprint'
  $('steer20').textContent='Touch the numbered buoys in order · 30 seconds'
  message('Move to start · Sail through 11 buoys')
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0)return
  const rect=canvas.getBoundingClientRect(),p=[(e.clientX-rect.x)*MW/rect.width,(e.clientY-rect.y)*MH/rect.height]
  const hit=treasure.findIndex((point,i)=>!v.wins['cache20_'+i]&&dist(point,p)<27)
  if(hit>=0&&!race){targetPort=-1;route=plot(pos,treasure[hit]);return}
  const port=inside([p[0],p[1]+26],107,76)
  if(!race&&port>=0)return sail(port)
  if(!water(p))return
  targetPort=-1;route=plot(pos,p)
 }
 function keyboard(e){
  if($('modal').open||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
  const key=e.key.toLowerCase()
  if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key))return
  e.preventDefault();keys.add(key);route=[];targetPort=-1
 }
 const up=e=>keys.delete(e.key.toLowerCase()),blur=()=>keys.clear()
 window.addEventListener('keydown',keyboard);window.addEventListener('keyup',up);window.addEventListener('blur',blur)
 const held=(k,dir)=>+(keys.has(k)||keys.has('arrow'+dir))
 function splash(){
  if(!save.reduce)for(let i=0;i<14;i++)burst.push({p:[...pos],age:0,angle:i*6.28/14})
  tone(685,.09);tone(910,.1,.09)
 }
 function motion(dt){
  const dx=held('d','right')-held('a','left'),dy=held('s','down')-held('w','up')
  const target=route[0]||[pos[0]+dx*100,pos[1]+dy*100],length=dist(pos,target)
  if(length){
   const k=Math.min(1,dt*(race?211:245)/length)
   const next=pos.map((v,j)=>v+(target[j]-v)*k)
   const prev=[...pos]
   if(water(next))pos=next
   else if(water([next[0],pos[1]])&&next[0]!==pos[0])pos[0]=next[0]
   else if(water([pos[0],next[1]]))pos[1]=next[1]
   if(Math.abs(pos[0]-prev[0])>.25)face=pos[0]>prev[0]?1:-1
   if(!save.reduce&&dist(prev,pos)>1)wake.push({p:prev,age:0})
   if(race)race.started=true
  }
  if(route.length&&dist(pos,target)<1)route.shift()
  if(!route.length&&targetPort!==-1){targetPort=-1;splash()}
  if(race){
   if(race.started)race.time+=dt
   if(race.time>=30){endRace();message('Time up · Try a tighter line!',3400);return}
   if(dist(pos,circuit[race.index])<28){
    race.index++;splash()
    if(race.index===circuit.length){
     const time=Math.round(race.time*1000),best=!v.best.sprint20||time<v.best.sprint20
     if(best)v.best.sprint20=time
     const sparkAward=award('sprint20');endRace();scores();message((best?'New record! ':'Finished! ')+(time/1000).toFixed(2)+'s'+(sparkAward?' · +1 Spark':''),4000);return
    }
   }
   $('race20').textContent=(30-race.time).toFixed(1)+' s · '+race.index+' / 11'
  }else{
   treasure.forEach((p,i)=>{
    if(v.wins['cache20_'+i]||dist(pos,p)>32)return
    const sparkAward=award('cache20_'+i);scores();splash();message('Treasure found · +1 shipyard point'+(sparkAward?' · +1 Spark':' · Daily Spark limit'))
   })
   if(!route.length){
    const i=docks.findIndex(p=>dist(pos,p)<32)
    if(i>=0)choose(i)
   }
  }
 }
 function render(ms){
  if(!host.isConnected||(!save.reduce&&ms-last<24))return
  const dt=last?Math.min(.066,(ms-last)/1000):0;last=ms
  if($('modal').open||document.hidden){keys.clear();return}
  elapsed+=dt
  const t=save.reduce?0:elapsed
  motion(dt)
  scene.reset();a.sparkle(MW,MH,t)
  if(!race){
   a.birds(t)
   treasure.forEach(([x,y],i)=>{if(!v.wins['cache20_'+i])a.chest(x,y,1.09,t)})
  }else{
   c.setLineDash([6,10]);a.line([pos,...circuit.slice(race.index,race.index+3)],'#fffbe1aa',3);c.setLineDash([])
   for(let i=race.index;i<Math.min(circuit.length,race.index+3);i++){
    const [x,y]=circuit[i],current=i===race.index
    if(current)a.glow(x,y,47,'#fff5acbb')
    a.oval(x,y,current?25:16,current?25:16,current?'#ffcc56':'#225781','#fff9dd',3)
    a.label(i+1,x,y+1,current?24:16,current?'#1d3654':'#bcebff')
   }
  }
  if(route.length){c.setLineDash([5,8]);a.line([pos,...route],'#fff6b7',3);c.setLineDash([]);a.oval(...route.at(-1),7,7,'#ffdc5b','#fff')}
  for(const w of wake){w.age+=dt;c.globalAlpha=Math.max(0,.62-w.age);a.oval(...w.p,10+w.age*16,4+w.age*8,'#baffff55','#dbffff')}
  c.globalAlpha=1;wake=wake.filter(w=>w.age<.62)
  a.boat(...pos,.94,cursor(),t,face)
  for(const b of burst){b.age+=dt;a.oval(b.p[0]+Math.cos(b.angle)*b.age*125,b.p[1]+Math.sin(b.angle)*b.age*125,3,3,'#fff08c')}
  burst=burst.filter(b=>b.age<.42)
 }
 const frames=visibleFrames(canvas,render,()=>!save.reduce||keys.size||route.length||race||burst.length||wake.length)
 const wakeMap=()=>frames.wake()
 for(const type of ["keydown","click","pointerup"])window.addEventListener(type,wakeMap)
 scores();sidebar();render(0)
 return ()=>{frames.stop();for(const type of ["keydown","click","pointerup"])window.removeEventListener(type,wakeMap);clearTimeout(bannerTimer);window.removeEventListener('keydown',keyboard);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur)}
}

