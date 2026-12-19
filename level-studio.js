import {executeLesson} from './runner'
const initial={map:'..*..#E'+'.##....'+'...#.*.'+'.#...#.'+'S..*...',goal:3,limit:22}
const names={'S':'Start','E':'Portal','*':'Crystal','#':'Wall','.':'Path'}
const keys=['up','left','down','right'],delta=[-7,-1,7,1]
const count=(map,t)=>map.split(t).length-1
function neighbor(p,d){
 const x=p+delta[d]
 return x>=0&&x<35&&(d!==1||p%7!==0)&&(d!==3||p%7!==6)?x:-1
}
function valid(b){
 return b&&typeof b.map==='string'&&/^[SE.#*]{35}$/.test(b.map)&&count(b.map,'S')===1&&count(b.map,'E')===1&&count(b.map,'*')<=6&&Number.isInteger(b.goal)&&b.goal>=1&&b.goal<=6&&Number.isInteger(b.limit)&&b.limit>=1&&b.limit<=80
}
function readDraft(raw){
 try{
  const b=JSON.parse(raw)
  if(valid(b))return {map:b.map,goal:b.goal,limit:b.limit}
 }catch{}
 return {...initial}
}
// Uniform-cost grid. A node includes a bit for each crystal, so backtracking with a new pickup is legal.
export function route15(b,start=b.map.indexOf('S'),taken=[]){
 const bits={}
 let n=0
 for(let i=0;i<35;i++)if(b.map[i]==='*')bits[i]=1<<n++
 const mask=taken.reduce((m,i)=>m|bits[i],0)
 const queue=[[start,mask,taken.length,0,-1]],seen=new Set([start*64+mask])
 for(let h=0;h<queue.length;h++){
  const [p,m,g,c,first]=queue[h]
  if(b.map[p]==='E'&&g>=b.goal)return {cost:c,first}
  for(let d=0;d<4;d++){
   const x=neighbor(p,d)
   if(x===-1||b.map[x]==='#')continue
   const next=m|bits[x],hash=x*64+next
   if(seen.has(hash))continue
   seen.add(hash)
   queue.push([x,next,g+Number(next!==m),c+1,c?first:d])
  }
 }
 return null
}
const sprite=(body)=>'<svg class="sprite15" aria-hidden="true" viewBox="0 0 64 64">'+body+'</svg>'
const icons={
 '*':sprite('<ellipse cx="32" cy="54" rx="14" ry="4" fill="#03273b" opacity=".56"/><path fill="#ffdb64" stroke="#fff4c1" stroke-width="2" d="M32 6 49 26 32 51 15 26Z"/><path fill="#ff952b" d="M15 26H49L32 51Z"/><path fill="#fffbae" d="M32 6 27 26H15Z"/><path fill="#ffce40" d="M27 26H41L32 51Z"/><path fill="white" d="M50 5l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>'),
 '#':sprite('<path fill="#252446" d="m4 15 9-10h38l9 10v34l-8 9H12l-8-9Z"/><path fill="#686598" d="m4 15 9-10h38l9 10v22l-8 9H12l-8-9Z"/><path fill="#9388bb" d="m4 15 9-10h38l9 10-10-4H14Z"/><path fill="#4c507e" d="M9 26h16l6-8h24v17l-7 6H16l-7-6Z"/><path stroke="#383c69" stroke-width="3" fill="none" d="m19 6 9 11-5 8H5M59 31H45l-7 13v13"/>'),
 'E':sprite('<path d="M5 56V29a27 27 0 0 1 54 0v27Z" fill="#1c1540" stroke="currentColor" stroke-width="3"/><path d="M13 53V29a19 19 0 1 1 38 0v24" stroke="currentColor" fill="none" stroke-width="3"/><path d="M32 18 43 32 32 46 21 32Z" fill="currentColor"/><path d="M6 56h52" stroke="#efe6ff" stroke-width="4"/>'),
 S:sprite('<path d="M17 53V10" stroke="#efffff" stroke-width="4"/><path fill="#63f1c2" d="M19 9h32l-9 11 9 10H19Z"/><ellipse cx="18" cy="54" rx="11" ry="3" fill="#86f8df"/>'),
 '.':sprite('<path d="M8 36 29 22 56 30 36 45Z" fill="#427481"/><path d="m16 36 13-7 16 3" fill="none" stroke="#9cdacf" stroke-width="3"/>'),
 hero:sprite('<ellipse cx="32" cy="58" rx="21" ry="5" fill="#0c1835" opacity=".65"/><path d="M21 46v12m21-12v12" stroke="#151e37" stroke-width="10"/><rect x="17" y="32" width="30" height="21" rx="7" fill="#d5f8ff" stroke="#131c39" stroke-width="3"/><path d="m12 34 16 5 21-5-2 9-19 3-15-3Z" fill="#ff775e"/><path d="M32 14V5" stroke="#c3fff5" stroke-width="3"/><circle cx="32" cy="5" r="4" fill="#ffc74d"/><rect x="7" y="11" width="50" height="27" rx="10" fill="#fff" stroke="#132041" stroke-width="3"/><rect x="12" y="16" width="40" height="18" rx="8" fill="#132447"/><path stroke="#52f7dc" stroke-linecap="round" stroke-width="5" d="M24 23v4m16-4v4"/>')
}
const making=[
 ['Start with the feeling','What should the player feel after a mistake? In ByteQuest a guess leads to an explanation and another try. A harsh penalty would discourage experiments. Sketch the action, the response and the next decision before making art.',0],
 ['Prototype the rules','This board stores 35 symbols. A move checks the edge and walls, updates the hero and pickups, then decides whether play ends. Only then do we redraw. That order protects a last-step win. The course models those rules in JavaScript.',29],
 ['Build the scene','The Windows edition puts a web-based editor beside an Unreal Engine scene. On portable editions the scene runs in the web interface. This workshop draws small vector pictures over a grid. Each version separates what the player sees from the rules that decide a win.',20],
 ['Teach through the interface','The lesson text, example program, editable part and test cases are stored together. The same reader can step through a rule, let you predict the result and then check a new function. Giving a hint after a miss keeps the first screen lighter.',15],
 ['Store the right things','A passed lesson stage sets a flag. XP comes from completed stages, so replaying one cannot pay twice. Code drafts and this layout survive a restart. A test run begins from the flag each time so every player gets the same starting conditions.',19],
 ['Test two different things','Automated checks run each example, edit and reference answer. They also check that unfinished code fails the mission. A separate playtest asks whether a person understands the goal. Watch their first move before you explain anything.',25]
]
export function levelStudio({v,icon,open,tone,refresh,course,outline,study}){
 // WebKit may move focus to the document after a pointer click on a button.
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||!document.getElementById('modal').open)return
  document.getElementById('labRoot15')?.handleKeys(e)
 })
 return function launch(lessonIndex,draft){
  let b=readDraft(v.drafts.grid15),tool='#',run=null,undo=[],last='',focusIndex=0
  const $=id=>document.getElementById(id)
  const put=()=>{v.drafts.grid15=JSON.stringify(b);refresh()}
  const custom=()=>b.map!==initial.map||b.limit!==initial.limit||b.goal!==initial.goal
  const stats=()=>`Wins ${v.best.won15||0} · Attempts ${v.best.tries15||0} · Best ${v.best.steps15||'–'}`
  function change(next){
   if(JSON.stringify(b)===JSON.stringify(next))return
   undo.push(b);if(undo.length>60)undo.shift()
   set(next)
  }
  function set(next){
   if(v.best.tries15)last=`Previous · ${stats()} · Limit ${b.limit}`
   b=next;v.best.won15=v.best.tries15=v.best.steps15=0;put();paint()
  }
  function edit(p){
   if(run)return
   const a=b.map.split(''),old=a[p]
   focusIndex=p
   if(old===tool)return
   if(old==='S'||old==='E')return say('Choose Start or Portal, then click a free path to move it.')
   if(tool==='*'&&count(b.map,'*')>=6)return say('Six crystals fit in this workshop. Paint Path over one to move it.')
   if(tool==='S'||tool==='E')a[a.indexOf(tool)]='.'
   a[p]=tool
   change({...b,map:a.join('')})
  }
  function say(msg){$('status15').textContent=msg}
  function start(){
   run={pos:b.map.indexOf('S'),taken:[],used:0,done:false,rows:[]}
   paint('Step onto a crystal to collect it. Use the arrows or WASD.')
   $('board15').focus({preventScroll:true})
  }
  function move(d){
   if(!run||run.done)return
   const p=neighbor(run.pos,d)
   if(p<0||b.map[p]==='#'){say((p<0?'Map edge':'Wall')+' · No move spent. Try another direction.');tone(145,.06);return}
   if(!run.used){v.best.tries15=(v.best.tries15||0)+1;put()}
   run.pos=p;run.used++
   let msg=''
   if(b.map[p]==='*'&&!run.taken.includes(p)){
    run.taken.push(p);tone(730);tone(985,.1,.06)
    msg=run.taken.length===b.goal?'Goal met! Head to the open portal.':'Crystal collected! Keep exploring.'
   }
   const need=b.goal-run.taken.length
   if(b.map[p]==='E'&&need>0)msg=`Portal locked. Find ${need} more crystal${need===1?'':'s'}.`
   if(b.map[p]==='E'&&need<=0){
    run.done='win'
    const award=custom()&&!v.wins.design15
    if(award)v.wins.design15=true
    v.best.won15=(v.best.won15||0)+1;v.best.steps15=Math.min(v.best.steps15||Infinity,run.used)
    msg=`Cleared in ${run.used} moves! ${run.used===opt.cost?'Shortest route.':(run.used-opt.cost)+' extra moves.'} ${award?'+10 XP for your first design!':''}`
    tone(540);tone(720,.13,.09);tone(1080,.15,.16);put()
   }else if(run.used>=b.limit){
    run.done='retry';msg='Out of moves. Try a shorter path or edit the move limit.';tone(155,.2)
   }
   if(run.done)run.message=msg
   run.rows.push([[b.map[p]==='E',run.taken.length,b.goal,b.limit-run.used],run.done||'play'])
   paint(msg)
  }
  async function testRun(){
   const button=$('replay15'),target=run,n=target.rows.length
   const note=$('check15')
   button.disabled=true
   note.textContent='Checking your Mission function…'
   const job=executeLesson(document.createElement('div'),course.lessons[29],draft,{expr:'outcome',rows:target.rows})
   const res=await job.result
   job.cancel()
   button.disabled=false
   if(run===target&&run.rows.length===n)note.textContent=res.error?'Your rule needs another look. '+res.error:`Your rule matched all ${n} moves, including the final “${run.done}”.`
  }
  function hint(){
   const r=route15(b,run.pos,run.taken)
   const gap=r.cost-(b.limit-run.used)
   say(gap>0?`You need ${gap} more move${gap===1?'':'s'} than remain. Restart or adjust the limit.`:`Try moving ${keys[r.first]}. A shortest finish from here takes ${r.cost} moves.`)
  }
  let opt
  function paint(msg){
   const available=count(b.map,'*'),found=run?.taken.length||0
   if(!run)opt=route15(b)
   const slack=opt?b.limit-opt.cost:0,ok=opt&&slack>=0
   const advice=available<b.goal?'Place more crystals or lower the goal.':!opt?'No route. Clear walls so the hero can reach enough crystals and the portal.':slack<0?`Add ${-slack} moves or shorten the path.`:slack===0?'Exact finish. Every move counts.':slack<2?'One spare move. A wrong turn can cost two.':`${slack} spare moves allow ${Math.floor(slack/2)} out-and-back mistakes.`
   $('report15').classList.toggle('warning15',!ok)
   $('short15').textContent=opt?'Shortest route · '+opt.cost+' moves':'No winning route'
   $('tip15').textContent=advice
   $('score15').textContent=run?`${found} / ${b.goal} collected`:`${available} crystals on map`
   $('moves15').textContent=run?`${b.limit-run.used} moves left`:'7 × 5 tiles'
   $('portal15').textContent=run?(found>=b.goal?'Open':'Locked'):'Portal'
   $('board15').classList.toggle('live15',!!run)
   $('board15').classList.toggle('unlocked15',found>=b.goal)
   $('edit15').hidden=!!run;$('play15').hidden=!run
   $('start15').disabled=!ok;$('undo15').disabled=!undo.length
   $('reset15').disabled=!custom()
   $('goal15').value=b.goal;$('limit15').value=b.limit
   $('replay15').hidden=!run?.done||draft===undefined
   $('check15').textContent=''
   $('pad15').hidden=$('hint15').hidden=!!run?.done
   $('mode15').textContent=run?(run.done==='win'?'Level complete':run.done?'Try again':'Playtest'):'Build mode'
   $('award15').textContent=v.wins.design15?'First design cleared  ✓':'Edit a level and beat it for 10 XP.'
   $('stats15').textContent=stats();$('last15').textContent=last
   for(const t of $('palette15').children)t.setAttribute('aria-pressed',t.dataset.tool===tool)
   for(let i=0;i<35;i++){
    const el=$('board15').children[i],k=run?.taken.includes(i)?'.':b.map[i]
    el.dataset.tile=k;el.tabIndex=!run&&i===focusIndex?0:-1
    el.setAttribute('aria-label',`Row ${1+Math.floor(i/7)}, column ${1+i%7}, ${names[k]}${run?.pos===i?', hero':''}`)
    el.innerHTML=(k==='.'?'':icons[k])+(run?.pos===i?icons.hero:'')
   }
   const p=run?.pos
   say(msg||run?.message||(run?`Row ${Math.floor(p/7)+1}, column ${p%7+1}. ${found} crystals, ${b.limit-run.used} moves left.`:'Choose a tile type, then select a square. Your layout saves automatically.'))
  }
  function inside(){
   open(`<div class="overline">${icon('gamepad-2')} Behind the scenes</div><h2>How ByteQuest works</h2>${making.map(([title,text,i],n)=>`<details class="review" ${!n?'open':''}><summary>${n+1} · ${title}</summary><p>${text}</p><button class="link" data-case15="${i}">Lesson ${i+1} · ${course.lessons[i].title} ${icon('arrow-right')}</button></details>`).join('')}<div class="row"><button class="primary" id="return15">Back to studio</button></div>`)
   $('return15').onclick=show
   document.querySelectorAll('[data-case15]').forEach(e=>e.onclick=()=>study(course,+e.dataset.case15))
  }
  function show(){
   const lesson=course.lessons[lessonIndex]
   const stepper=(title,key)=>`<label>${title}<span><button aria-label="Lower ${title}" data-rule="${key}" data-dir="-1">−</button><output id="${key}15"></output><button aria-label="Raise ${title}" data-rule="${key}" data-dir="1">+</button></span></label>`
   open(`<section class="studio15" id="labRoot15"><div class="overline">${icon('gamepad-2')} Game Design &nbsp; / &nbsp; Level Studio</div>
    <div class="heading15"><h2>Crystal Crossing</h2><button id="inside15" class="link">${icon('layers')} Inside ByteQuest</button><button class="subtle" id="course15">${icon('book-open')} 30 lessons</button></div>
    <p class="intro15">${lesson?'<b>Lesson '+(lessonIndex+1)+' · </b>'+lesson.studio:'Collect enough gold crystals and reach the portal before your moves run out. Each step costs one move.'}</p>
    <div class="columns15"><div><div class="sea15">
     <div class="hud15">${icons['*']}<span id="score15"></span>${icons.E}<span id="portal15"></span><strong id="moves15"></strong></div>
     <div id="board15" tabindex="-1" role="group" aria-label="Crystal Crossing level">${'<button></button>'.repeat(35)}</div></div>
     <div id="status15" role="status"></div></div>
     <div class="controls15"><div class="overline" id="mode15"></div><div id="edit15">
     <div id="palette15">${['#','*','.','S','E'].map(k=>`<button data-tool="${k}">${icons[k]}${names[k]}</button>`).join('')}</div>
     <div class="tune15">${stepper('Crystal goal','goal')}${stepper('Move limit','limit')}</div>
     <div class="tools15"><button class="link" id="undo15">${icon('rotate-ccw')} Undo</button><button class="link" id="reset15">Restore original</button></div>
     <button class="primary" id="start15">${icon('play')} Playtest level</button></div>
     <div id="play15"><div id="pad15">${keys.map((k,i)=>`<button aria-label="Move ${k}" data-move="${i}">${['↑','←','↓','→'][i]}</button>`).join('')}</div>
     <button id="hint15" class="link">${icon('lightbulb')} Hint for next step</button>
     <div class="tools15"><button class="primary" id="restart15">Restart</button><button class="subtle" id="build15">Edit level</button></div></div>
     <button class="subtle" id="replay15">${icon('code-2')} Check my rule against this run</button><div id="check15" role="status"></div>
     <div id="report15"><b id="short15"></b><p id="tip15"></p></div>
     <div id="stats15"></div><div id="last15"></div><div id="award15"></div>
     </div></div></section>`)
   $('inside15').onclick=inside;$('course15').onclick=()=>outline(course)
   $('start15').onclick=$('restart15').onclick=start
   $('build15').onclick=()=>{run=null;paint();$('start15').focus({preventScroll:true})}
   $('hint15').onclick=hint;$('replay15').onclick=testRun
   $('undo15').onclick=()=>{if(undo.length)set(undo.pop())}
   $('reset15').onclick=()=>change({...initial})
   for(const el of $('palette15').children)el.onclick=()=>{tool=el.dataset.tool;paint(names[tool]+' selected. Choose a square on the map.')}
   for(const el of $('pad15').children)el.onclick=()=>move(+el.dataset.move)
   for(const el of document.querySelectorAll('[data-rule]'))el.onclick=()=>{
    const k=el.dataset.rule,next={...b,[k]:b[k]+Number(el.dataset.dir)}
    if(valid(next))change(next)
    else say('Choose a goal from 1 to 6 and a limit from 1 to 80.')
   }
   Array.from($('board15').children).forEach((el,i)=>el.onclick=()=>{
    if(!run)return edit(i)
    const d=delta.indexOf(i-run.pos)
    if(d!==-1&&neighbor(run.pos,d)===i)move(d)
    else if(!run.done)say('Tap a neighboring tile or use the arrows to take one step.')
   })
   $('labRoot15').handleKeys=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    const d=['arrowup','arrowleft','arrowdown','arrowright','w','a','s','d'].indexOf(e.key.toLowerCase())%4
    if(d<0)return
    if(run){e.preventDefault();if(!e.repeat)move(d)}
    else if($('board15').contains(e.target)){
     e.preventDefault()
     const to=neighbor(Array.from($('board15').children).indexOf(e.target),d)
     if(to>=0){focusIndex=to;paint();$('board15').children[to].focus()}
    }
   }
   paint()
   if(run)$('board15').focus({preventScroll:true})
  }
  show()
 }
}

