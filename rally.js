import {visibleFrames} from './src/feedback/frames'

import {autopilot} from './autopilot'
import {chart,solve,step,initial,keyFor,homeOf,phases,bits,W,H,chars,moveNames,patrol,stars,lights} from './tides'
import {surface} from './sea-art'
const $=id=>document.getElementById(id)
const xy=p=>[(p%W+.5)*90,(Math.floor(p/W)+.5)*90]
const arrows=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft',' ']
export function rally(ctx){
 const {v,save,courses,enter,esc,show,actions,icon,menu,refresh,tone,lesson,open,award}=ctx
 const id=v.notes.route20||0,i=Math.floor(id/3),tier=id%3,course=courses[i],map=chart(id)
 const key=keyFor(id),draft='path20_'+id,plan='plan20_'+id
 const best='best20_'+id,tries='try20_'+id
 v.notes.seaCourse=i;v.district=homeOf(i)
 const testAt=()=>tier*10+(v.best[tries]||0)%10
 const currentLesson=testAt(),l=course.lessons[currentLesson]
 const title=phases[tier]
 let hist=[initial(map)],path='',queued=/^[0-4]{0,64}$/.test(v.drafts[plan])?v.drafts[plan]:''
 let programming=!!queued,playing=false,miss=!!v.notes[key],frames,interval,tip=null,animation=null,won=false
 const current=()=>hist.at(-1)
 const stored=v.drafts[draft]
 if(typeof stored==='string'&&/^[0-4]{0,250}$/.test(stored))for(const d of stored){
  const r=step(map,current(),+d)
  if(r.error)break
  path+=d;hist.push(r);if(r.win)break
 }
 const bestText=()=>v.best[best]?v.best[best]+' moves':'—'
 const controls=()=>[0,3,4,1,2].map(n=>`<button class="subtle dir20 d${n}" data-move20="${n}" aria-label="${moveNames[n]}" title="${moveNames[n]}">${n===4?'Wait':chars[n]}</button>`).join('')
 enter(menu('Sea chart','town')+`<div class="cityHead rallyHead"><div><div class="overline">${icon('compass')} Reef Rally · ${esc(course.name)}</div><h1>${title}</h1></div>
 <div class="wTools">${phases.map((s,k)=>`<button class="subtle ${tier===k?'on':''}" data-run20="${k}">${k+1} · ${s} <b>${stars(v,i*3+k)}/3</b></button>`).join('')}</div></div>
 <div class="seaGrid rallyGrid"><div class="seaLeft">
 <div id="board20" class="canvas20"><canvas width="900" height="630" aria-label="Ten by seven sailing board. Move with arrow keys or direction controls." tabindex="0"></canvas></div>
 <div class="seaUnder"><span id="log20" role="status"></span><button class="link" id="how20">${icon('circle-help')} Rules</button></div></div>
 <div class="citySide" id="helm20"><div class="overline">Route ${tier+1} / 3 · ${stars(v,id)} stars earned</div>
 <h2>Deliver the crystals</h2><p id="goal20">Collect all three gold crystals, then reach the red flag. Solve the ${esc(course.name)} signal at the dock.</p>
 <div class="hud20"><div>Crystals<b id="gems20"></b></div><div>Moves<b id="moves20"></b></div><div>Best<b>${bestText()}</b></div></div>
 <div id="modes20"><button class="subtle" id="manual20">Steer</button><button class="subtle" id="program20">Program route</button></div>
 <div id="instructions20"></div><div class="pad20">${controls()}</div>
 <div id="queue20" hidden><div id="commands20"></div><div class="wTools"><button class="primary" id="run20">Run</button><button class="subtle" id="step20">Step</button><button class="subtle" id="twice20">×2</button><button class="subtle" id="clear20">Clear</button></div></div>
 <button class="link" id="pilotOpen20">${icon("code-2")} Code autopilot · Python / JS</button><div class="wTools tools20"><button class="subtle" id="undo20">${icon('rotate-ccw')} Undo</button><button class="subtle" id="restart20">Restart</button><button class="subtle" id="hint20">${icon('lightbulb')} Hint</button></div>
 <p class="stars20">★ Finish · ★ Match par · ★ First guess</p></div></div>
 <section id="signal20" hidden></section>`)
 actions()
 const host=$('board20'),canvas=host.querySelector('canvas'),log=$('log20'),signal=$('signal20')
 const scene=surface(canvas,900,630,(a,c)=>{
  a.water(900,630,v.night)
  for(let j=0;j<W*H;j++){
   const [x,y]=xy(j)
   a.box(x-44,y-44,88,88,(j+Math.floor(j/W))%2?'#cffcff0b':'#08345211','#acffff22',10)
   if(map.land.has(j)){
    if((j+id)%3===0){a.rock(x-5,y+8,1.4);a.rock(x+19,y+17,.6)}
    else{a.coast(x,y+8,33,23,j,'#72d57b');(j%2?a.fir:a.palm)(x-2,y+6,1.1)}
   }
   if(map.flow[j]!=null){
    a.oval(x,y,33,33,'#64ffc544','#7af2e4',2)
    a.label(chars[map.flow[j]],x,y,47,'#c5fff2')
   }
   if(map.gates[j]!=null){
    for(let k=0;k<3;k++)a.oval(x,y,32-8*k,24-6*k,['#8860ef','#492d8f','#25215a'][k],'#edacff',3)
   }
  }
  const [x,y]=xy(map.end)
  a.oval(x,y+6,39,28,'#0d567acc','#b2f2fb')
  for(let j=0;j<6;j++)a.box(x-34+j*11,y-8,12,32,'#e69a53','#703b3c',2)
  a.flag(x-9,y-4,1.65,'#ff5c72')
  for(const track of map.patrols){c.setLineDash([6,7]);a.line(track.map(xy),'#f5a4ff',4);c.setLineDash([])}
 })
 const {draw:a,c}=scene
 const pilot=autopilot({v,id,open,refresh,map,current,load:q=>{programming=true;queued=q;update();say('Program loaded. Step through the moves or press Run.')}})
 $('pilotOpen20').onclick=()=>{stop();update();pilot.start()}
 const route=k=>{v.notes.route20=3*i+k;show('rally')}
 document.querySelectorAll('[data-run20]').forEach(b=>b.onclick=()=>route(+b.dataset.run20))
 $('how20').onclick=()=>open(`<h2>Reef Rally</h2><p>Steer with arrow keys, WASD or the pad. Tap the board in the direction you want to move. Each action advances one beat. Wait with Space. There is no timer.</p>
 <p>Collect all three crystals and finish at the flag. The first star is for delivery, the second for matching the shortest route and the third for answering the course question on your first try. Stars accumulate across attempts.</p>
 <p>On later routes, turquoise arrows push one extra square. Violet rings teleport you to the other ring. Storms move along dotted lines. The pink target shows each storm’s next position. You cannot swap places with a storm.</p>
 <p>Program route stacks instructions. Use ×2 to repeat the entire queue. Step runs one command. Run plays the queue until a move is blocked. The dotted preview ends at the first unsafe move. Undo removes the last queued instruction or rewinds your last move.</p>`)
 const explain=()=>tier===0?'Move with arrows or WASD. Tap a direction to sail.':tier===1?'Arrows push you. Avoid pink storm targets. Wait to change the timing.':'Violet rings teleport. Avoid the next storm positions marked in pink.'
 const say=(s,bad=false)=>{log.textContent=s;log.className=bad?'bad20':''}
 function update(){
  frames?.wake()
  $('gems20').textContent=bits(current().mask)+' / 3'
  $('moves20').textContent=path.length+' / '+map.par
  $('moves20').title='Your moves / shortest route'
  $('queue20').hidden=!programming
  $('manual20').classList.toggle('on',!programming);$('program20').classList.toggle('on',programming)
  $('instructions20').textContent=programming?'Queue moves with the pad. Step once or run the whole route.':explain()
  $('commands20').textContent=queued?queued.split('').map(n=>chars[n]).join(' '):'Empty queue · 64 slots'
  $('run20').textContent=playing?'Pause':'Run'
  $('step20').disabled=!queued||playing
  $('run20').disabled=!queued&&!playing
  $('twice20').disabled=!queued||queued.length>32||playing
  $('undo20').disabled=!path&&!(programming&&queued)
  $('goal20').textContent=current().mask===7?'All three crystals aboard. Head to the red flag to decode the signal.':'Collect all three gold crystals, then reach the red flag. Solve the '+course.name+' signal at the dock.'
  v.drafts[draft]=path;v.drafts[plan]=queued;v.notes[key]=+miss
  refresh()
 }
 function stop(){clearInterval(interval);playing=false}
 function chartOnly(){
  signal.hidden=true;host.parentElement.parentElement.hidden=false
 }
 function prompt(){
  stop();queued='';update()
  host.parentElement.parentElement.hidden=true;signal.hidden=false
  const idx=(currentLesson*7+i*11+1+(v.best[tries]||0))%3
  const order=[0,1,2].map(k=>(k+idx)%3)
  signal.innerHTML=`<div class="wWorkbench"><section class="card wBrief"><div class="overline">${icon('zap')} Dock signal · Lesson ${currentLesson+1}</div>
  <h2>${esc(l.title)}</h2><p>${esc(l.why)}</p>${l.fixture?'<details><summary>Supplied page</summary><pre>'+esc(l.fixture)+'</pre></details>':''}
  <pre>${esc(l.example)}</pre></section><section class="citySide"><div class="overline">${path.length} moves · Par ${map.par} · 3 crystals</div>
  <h2>Decode the signal</h2><p>What will this example ${l.view?'show or do':'display'}?</p>
  ${order.map(k=>`<button class="subtle answer20" data-answer20="${k}">${esc(l.options[k])}</button>`).join('')}
  <div id="reply20" role="status"></div><button id="back20" class="link">Back to the boat</button></section></div>`
  window.scrollTo(0,0)
  $('back20').onclick=()=>{hist.pop();path=path.slice(0,-1);chartOnly();update()}
  signal.querySelectorAll('[data-answer20]').forEach(b=>b.onclick=()=>{
   if(won)return
   if(+b.dataset.answer20!==0){
    miss=true;v.notes[key]=1;b.disabled=true
    $('reply20').textContent='Try again. '+l.because;refresh();tone(195,.12);return
   }
   won=true
   const earned=1+(path.length<=map.par?2:0)+(!miss?4:0)
   const old=v.best[key]||0
   const before=lights(v,save,course).active,first=!v.wins[key]
   v.best[key]=old|earned;v.best[best]=Math.min(v.best[best]||999,path.length)
   v.best[tries]=((v.best[tries]||0)+1)%10
   delete v.drafts[draft];delete v.drafts[plan];delete v.notes[key]
   const crystal=award(key)
   const lit=lights(v,save,course).active
   const next=[1,2,3].map(n=>(tier+n)%3).find(k=>!v.wins[keyFor(i*3+k)])
   ;[523,659,784,1046].forEach((f,k)=>tone(f,.18,.09*k))
   signal.innerHTML=`<div class="win20 card"><div class="overline">${esc(course.name)} · ${title} · ${first?(crystal?'+1 Spark':'Daily Spark limit'):'Replay'}</div>
    <div class="winStars20">${[1,2,4].map(m=>`<span class="${earned&m?'lit20':''}">★</span>`).join('')}</div>
    <h2>${lit&&!before?'Beacon lit!':next==null?'All three routes cleared!':'Cargo delivered!'}</h2>
    <p>${path.length} moves · Par ${map.par} · ${bits(v.best[key])} of 3 stars banked</p>
    <div class="explain20"><strong>${esc(l.options[0])}</strong><p>${esc(l.because)}</p></div>
    <p>${lit?'Your port has a golden course light.':'Finish one lesson or a capstone to light this course’s beacon.'}</p>
    <div class="wTools"><button class="primary" id="study20">${icon('code-2')} Code this lesson</button>
    <button class="subtle" id="more20">${next==null?'Replay route':'Next · '+phases[next]}</button><button class="subtle" id="home20">Sea chart</button></div></div>`
   $('study20').onclick=()=>lesson(course,currentLesson)
   $('more20').onclick=()=>route(next??tier)
   $('home20').onclick=()=>show('town')
   window.scrollTo(0,0)
  })
 }
 function move(d){
  if(current().win||won)return false
  const prev=current(),r=step(map,prev,d)
  tip=null
  if(r.error||path.length>=250){
   stop();say(r.error||'Route log full. Undo a step or restart.',true);tone(177,.09);update();return false
  }
  animation={start:performance.now(),from:prev.pos,to:r.pos,gem:prev.mask!==r.mask}
  hist.push(r);path+=d
  if(r.mask!==prev.mask){tone(785,.12);tone(1050,.12,.08);say(bits(r.mask)===3?'All aboard! Sail to the red flag.':'Crystal collected · '+bits(r.mask)+' / 3')}
  else if(r.pos===map.end)say('The dock needs all three crystals.',true)
  else{say(moveNames[d]+(r.path.length>1?' · '+(map.flow[r.path[0]]!=null?'Current carried you':'Portal crossed'):'')+' · Move '+path.length);tone(315+d*21,.045)}
  if(r.win){prompt();return true}
  update();return true
 }
 function action(d){
  if(playing)return
  if(programming){
   if(queued.length===64)return say('Queue full. Run or remove commands first.',true)
   queued+=d;tone(525,.045);say('Queued '+moveNames[d]+' · '+queued.length+' / 64');update()
  }else move(d)
 }
 const consume=()=>{
  if(!queued){stop();update();return}
  const d=+queued[0];queued=queued.slice(1)
  if(!move(d)){queued=d+queued;stop();update()}
  if(!queued&&!current().win){stop();update()}
 }
 $('step20').onclick=consume
 $('run20').onclick=()=>{
  if(playing){stop();update();return}
  if(!queued)return
  playing=true
  interval=setInterval(()=>{if(!$('modal').open&&!document.hidden)consume()},save.reduce?180:320)
  consume()
 }
 $('manual20').onclick=()=>{stop();programming=false;update()}
 $('program20').onclick=()=>{stop();programming=true;update()}
 $('twice20').onclick=()=>{queued+=queued;update()}
 $('clear20').onclick=()=>{stop();queued='';update()}
 $('undo20').onclick=()=>{
  stop();tip=null;animation=null
  if(programming&&queued)queued=queued.slice(0,-1)
  else if(path){hist.pop();path=path.slice(0,-1)}
  say('Rewound · Choose another move');update()
 }
 $('restart20').onclick=()=>{stop();animation=null;tip=null;hist=[initial(map)];path='';queued='';say('Back at launch.');update()}
 $('hint20').onclick=()=>{
  stop();update()
  const plan=solve(map,current())
  if(!plan)return say('No safe path from here. Undo the last turn.',true)
  tip=+plan[0];say('A shortest route starts with '+moveNames[tip]+'. '+plan.length+' moves to the flag.')
 }
 document.querySelectorAll('[data-move20]').forEach(b=>b.onclick=()=>action(+b.dataset.move20))
 canvas.onpointerdown=e=>{
  if(e.button!==0)return
  const rect=canvas.getBoundingClientRect(),[x,y]=xy(current().pos),dx=(e.clientX-rect.x)*900/rect.width-x,dy=(e.clientY-rect.y)*630/rect.height-y
  action(Math.max(Math.abs(dx),Math.abs(dy))<44?4:Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0)
 }
 const keydown=e=>{
  if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||$('modal').open||!signal.hidden||e.key===' '&&e.target.tagName==='BUTTON')return
  const d=arrows.includes(e.key)?arrows.indexOf(e.key):['w','d','s','a'].indexOf(e.key.toLowerCase())
  if(d>=0){e.preventDefault();if(!e.repeat)action(d)}
 }
 window.addEventListener('keydown',keydown)
 let last=-999
 function draw(ms){
  if((!save.reduce&&ms-last<34)||document.hidden||!signal.hidden||$('modal').open)return
  last=ms;scene.reset()
  const t=save.reduce?0:ms/1000,s=current()
  a.sparkle(900,630,t)
  map.gems.forEach((p,k)=>{if(!(s.mask&(1<<k)))a.gem(...xy(p),1.27,t)})
  for(const track of map.patrols){
   const [x,y]=xy(patrol(track,s.beat+1))
   a.oval(x,y,32,32,'#ff74b74d','#ff9fbf',3);a.label('×',x,y,38,'#ffccde')
   a.cloud(...xy(patrol(track,s.beat)),1.24,t)
  }
  if(programming&&queued){
   let src=s
   for(const d of queued){
    const r=step(map,src,+d)
    if(r.error){a.label('!',...xy(src.pos),44,'#ff9079');break}
    c.setLineDash([6,6]);a.line([src.pos,...r.path].map(xy),'#fff4b5',4);c.setLineDash([])
    a.oval(...xy(r.pos),5,5,'#fee474')
    if(r.win)break
    src=r
   }
  }
  let [x,y]=xy(s.pos)
  if(animation&&!save.reduce){
   const f=Math.min(1,(ms-animation.start)/170),[x0,y0]=xy(animation.from)
   if(f>=0&&Math.hypot(x-x0,y-y0)<190){x=x0+(x-x0)*f;y=y0+(y-y0)*f}
   if(animation.gem&&f<1)a.oval(x,y,18+f*29,18+f*29,'#ffe47855','#fff6a4',4)
  }
  a.oval(x,y,39,39,'#5cebc333','#b5ffe4',2);a.boat(x,y+18,1, v.notes.sail20||0,t,path.at(-1)==='3'?-1:1)
  if(tip!=null)a.label(chars[tip],x,y,47,'#ffec66')
 }
 say('Par '+map.par+' moves · '+(tier?'Watch the storm tracks.':'No time limit. Undo any move.'))
 update();if(current().win)prompt()
 frames=visibleFrames(canvas,draw,()=>!save.reduce&&signal.hidden)
 return ()=>{stop();pilot.clean();frames.stop();window.removeEventListener('keydown',keydown)}
}

