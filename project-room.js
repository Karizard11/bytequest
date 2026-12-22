import {askQuest} from "./src/play/picker";
import {logEvent} from "./playtest-log"
import {hasInputs,inputPanel} from './workshop-view'
import {fieldPanel,fieldResult} from './field-view'
import {operationsPanel,operationsResult} from './ops-view'
import {gitTerminal,gitResult} from './git-view'
import {terminal,shellResult} from './shell-view'
import {cssDocument} from './css-checks'
import {gem} from './html-asset'
import {gates,projectFor,stageNames,projectKey,projectScore} from './project-briefs'
import {projectChecks,trialResult,snapshot} from './project-checks'
import {editor} from './editor'
import {executeLesson} from './runner'
import {archive} from './voyage'
import {sqlSeed,sqlTables,sqlResult} from './sql-grid'
import {esc} from './src/play/text'
const words=x=>esc(x).replace(/~([^~\n]+)~/g,'$1')
const el=id=>document.getElementById(id)
const reward=(n)=>[30,45,60,80,120][n]
export function ribbon(c,v){
 const p=projectFor(c)
 return '<section class="road11"><div><b>Capstones · '+projectScore(c,v)+'/5</b> '+esc(p.title)+'</div><small>Open a project after each lesson shown below.</small><div>'+gates.map((g,i)=>'<button class="subtle" data-build11="'+i+'" aria-label="'+stageNames[i]+' after lesson '+(g+1)+'">'+(v.wins[projectKey(c,i)]?'✓ ':'')+(g+1)+'</button>').join('')+'</div></section>'
}
export function milestone(c,v,pos){
 const n=gates.indexOf(pos)
 if(n<0)return ''
 return '<button data-gate11="'+pos+'" data-build11="'+n+'" class="gate11"><b>'+(v.wins[projectKey(c,n)]?'✓ ':'')+'Capstone '+(n+1)+' · '+stageNames[n]+'</b><span>'+esc(projectFor(c).title)+' →</span></button>'
}
const support=[
 'Start small. Build one working piece, then change one thing and see if the result makes sense.',
 'Reuse your first design. Decide which piece should change and which behaviour must stay the same.',
 'Choose a test before building. A boundary is a value just where the rule changes, such as the last available seat.',
 'Break your design on purpose in the simulator or on paper. Describe how it recovers without undoing earlier work.',
 'Integrate the earlier work into one release. Someone else should be able to use it, reproduce your checks and understand its limits.'
]
const evidence=[
 ['Test record','What did you try, and what happened?'],
 ['Regression check','Which earlier behaviour did you check again? What did you see?'],
 ['Boundary check','Which input was right at the limit? What happened?'],
 ['Recovery record','Which failure did you introduce and how did the system recover?'],
 ['Handover','How should another person use this? Record one limitation and how to handle it.']
]
function exportProject(c,v,until,send,open){
 const files={}
 const extensions={'C++':'cpp','C#':'cs',Java:'java',Python:'py',JavaScript:'js','Node.js':'js',TypeScript:'ts',HTML:'html',CSS:'css',React:'jsx',SQL:'sql',Ruby:'rb',PHP:'php',Rust:'rs',Lua:'lua',Go:'go'}
 for(let i=0;i<=until;i++){
  const root='Build-'+(i+1)+'/',key=projectKey(c,i)
  const text=snapshot(c,i,v)
  if(!text)continue
  files[root+'Delivery.txt']=text+'\n'+(v.notes[key+'_guided']?'Used coaching':'No project coaching opened')
  projectChecks(c,i).forEach((t,j)=>{
   const src=v.deployed[key+'_'+j]
   if(src==null)return
   const path=root+'Check-'+(j+1)+'/'
   if(t.type==='patch')for(const [name,content] of Object.entries(c.kit.files||{}))files[path+name]=content
   if(t.spec?.workshop && t.l?.lang==="SQL")files[path+"Starting-data.sql"]=sqlSeed(t.spec)
   if(t.spec?.css)files[path+"index.html"]=cssDocument(t.l.fixture,"Solution.css")
   if(t.l?.lang==='HTML' && src.includes('gem.svg'))files[path+'gem.svg']=gem
   if(t.files)for(const [name,content] of Object.entries(t.files(src)))files[path+name]=content
   if(t.spec?.stdin)files[path+'Sample-input.txt']=t.spec.stdin[0][0].join('\n')+'\n'
   files[path+'Readme.txt']=[t.caption,t.source,t.l?.fixture,t.l?.lang==='SQL'?sqlSeed(t.spec):''].filter(Boolean).join('\n')
   if(t.type==='patch')files[path+c.kit.file]=t.script(src)
   else if(t.rows)files[path+'Plan.txt']=t.rows.map(([good,,,name])=>name+' — '+good).join('\n')
   else files[path+(t.file||'Solution.'+(extensions[t.l?.lang]||'txt'))]=(t.spec?.inputs?.[0]?.[0]?t.spec.inputs[0][0]+'\n':'')+src
  })
 }
 archive(files,send,(title,body)=>open('<h2>'+esc(title)+'</h2><p>'+esc(body)+'</p>'))
}
function exampleFor(task){
 const spec=task.spec||{}
 if(spec.stdin?.length){
  const [lines,value]=spec.stdin[0]
  return 'Sample input\n'+lines.join('\n')+'\nExpected output\n'+value
 }
 if(spec.rows?.length&&spec.expr){
  const [args,value]=spec.rows[0]
  return 'Sample input\n'+spec.expr+'('+args.map(x=>JSON.stringify(x)).join(', ')+')\nExpected output\n'+JSON.stringify(value)
 }
 if(spec.output!=null)return 'Expected output\n'+spec.output
 return task.source||task.topic||task.l?.fixture||''
}
export function projectRequirements(n,brief,trial,tasks,verified,previous){
 const checks=tasks.map((t,i)=>{
  const sample=exampleFor(t)
  return '<li><details '+(tasks.length===1?'open':'')+'><summary>'+(verified(i)?'✓ ':'')+esc(t.title)+'</summary><p>'+words(t.caption)+'</p>'+
   (sample&&sample!==t.caption?'<pre>'+esc(sample)+'</pre>':'')+'</details></li>'
 }).join('')
 return '<h3>Stage '+(n+1)+' requirements</h3><p>'+(n?'Extend your project and retest the earlier features.':'Start your project from scratch.')+'</p>'+
  '<ol class="requirements11"><li>'+esc(brief)+'</li>'+checks+
  '<li class="trial11"><b>Test your version</b><p>'+esc(trial)+'</p></li><li>Record what you expected, what happened and any changes you made. Confirm your self-review.</li></ol>'+
  (previous?'<details class="previous11" open><summary>Previous stage code</summary><pre>'+esc(previous)+'</pre><button class="subtle" id="carry11">Load previous code</button></details>':'')
}
export function projectRoom({c,n,v,replay=false,mount,go,outline,show,refresh,saveDraft,tone,send,open}){
 const p=projectFor(c),[brief,trial]=p.sprints[n],id=projectKey(c,n)
 const tasks=projectChecks(c,n)
 const field=name=>id+'_'+name
 const get=(key,initial='')=>v.drafts[field(key)]??initial
 const store=(key,value)=>{v.drafts[field(key)]=value;saveDraft()}
 const src=i=>get(i,tasks[i].start)
 const verified=i=>v.deployed[field('pass'+i)]===src(i)
 const todo=()=>tasks.findIndex((_,i)=>!verified(i))
 const next=()=>todo()<0?tasks.length:todo()
 const previous=n?v.deployed[projectKey(c,n-1)+'_work']||v.drafts[projectKey(c,n-1)+'_work']:''
 const requirements=()=>projectRequirements(n,brief,trial,tasks,verified,previous)
 const earlier=gates.slice(0,n).map((_,i)=>snapshot(c,i,v))
 const won=()=>!!v.wins[id]
 let edit,job,practice,token=0,busy=false
 function dispose(){
  practice?.cancel();practice=null
  token++;busy=false;job?.cancel();job=null;edit?.destroy();edit=null
 }
 mount('<div class="build11" style="--accent:'+c.color+'">'+
  '<div class="projectTop"><button class="subtle" id="outline">‹ '+esc(c.name)+'</button><span id="projectCount"></span></div>'+
  '<section class="card release11"><div class="overline">Island Emergency · Capstone '+(n+1)+' of 5 · After lesson '+(gates[n]+1)+'</div><h1>'+esc(p.title)+'</h1>'+
  '<div class="buildSteps">'+gates.map((g,i)=>'<button data-stage11="'+i+'" class="subtle" aria-label="'+stageNames[i]+'" '+(i===n?'aria-current="step"':'')+'><b>'+(v.wins[projectKey(c,i)]?'✓':i+1)+'</b><span>'+stageNames[i]+'</span></button>').join('')+'</div>'+
  '<div id="projectPage"></div></section></div>')
 el('outline').onclick=()=>outline(c)
 const host=el('projectPage')
 document.querySelectorAll('[data-stage11]').forEach(b=>b.onclick=()=>go(c.ci,+b.dataset.stage11))
 function page(html){
  dispose()
  host.innerHTML=html
  el('projectCount').textContent=projectScore(c,v)+' / 5 delivered'
  const buttons=host.querySelectorAll('[data-back11]')
  buttons.forEach(b=>b.onclick=home)
  if(el('carry11'))el('carry11').onclick=()=>loadCode(previous)
  window.scrollTo(0,0)
 }
 async function loadCode(value){
  if(!el('own11'))deliver()
  const own=el('own11')
  if(own.value.trim()&&own.value!==value&&!await askQuest('Replace your current draft with this code?','Replace draft'))return
  own.value=value;own.oninput();own.focus()
 }
 function past(){
  return earlier.map((s,i)=>s?'<details><summary>Build '+(i+1)+' · '+stageNames[i]+'</summary><pre>'+esc(s)+'</pre></details>':'').join('')
 }
 const ready=()=>gates.slice(0,n).every((_,i)=>v.wins[projectKey(c,i)])
 const incomplete=()=>gates.slice(0,n).findIndex((_,i)=>!v.wins[projectKey(c,i)])
 function home(){
  const step=next()
  page('<div class="projectSplit"><section><h2>'+stageNames[n]+'</h2>'+requirements()+
   '<p>'+support[n]+'</p><details><summary>What is a capstone?</summary><p>A project where you decide how to use what you learned. First prove a few skills with short practical checks. Then make your own version of the project. You review the open-ended work yourself and keep it in your portfolio.</p></details>'+
   past()+'</section><section><h2>👾 Bug Boss · clear the glitches</h2><p class="muted11">Skills from '+esc(c.units[n*2].title)+' and '+esc(c.units[n*2+1].title)+'</p>'+
   tasks.map((t,i)=>'<button class="task11" data-task11="'+i+'"><b>'+(verified(i)?'✓':i+1)+'</b> '+esc(t.title)+' <span>›</span></button>').join('')+
   '<button class="task11" id="write11"><b>'+(won()?'✓':tasks.length+1)+'</b> Your project &amp; test record <span>›</span></button>'+
   (won()?'<p class="passed11">Delivered · '+(v.notes[field('guided')]?'With coaching':'No project hints used')+'</p>':'')+
   (!ready()?'<button id="prior11" class="link">Finish build '+(incomplete()+1)+' to deliver this one →</button>':'')+
   '<div class="commands11"><button class="primary" id="startBuild11">'+(won()?'Continue course':step===tasks.length?'Finish project':step||get(0)?'Resume checks':'Start checks')+' →</button>'+
   (won()?'<button class="subtle" id="zip11">Export portfolio</button>':'<button class="subtle" id="skip11">Continue course</button>')+'</div></section></div>')
  const primary=el('startBuild11').parentElement
  if(matchMedia('(max-width:820px)').matches)host.querySelector('.requirements11').after(primary)
  host.querySelectorAll('[data-task11]').forEach(b=>b.onclick=()=>check(+b.dataset.task11))
  el('write11').onclick=deliver
  el('startBuild11').onclick=won()?resume:()=>check(step)
  if(el('prior11'))el('prior11').onclick=()=>go(c.ci,incomplete())
  if(el('skip11'))el('skip11').onclick=resume
  if(el('zip11'))el('zip11').onclick=()=>exportProject(c,v,n,send,open)
 }
 function resume(){
  delete v.notes['building_'+c.ci]
  if(gates[n]+1<c.lessons.length)show(c.ci,gates[n]+1)
  else outline(c)
 }
 function check(i){
  if(i===tasks.length)return deliver()
  const t=tasks[i],isPlan=t.type==='plan',isPatch=t.type==='patch'
  const code=t.l,optional=t.spec?.inputs?.[0]?.[0]||t.source||code?.fixture||''
  const beginner=t.l?.why||t.why
  const help=words((t.l?.read?.split('|')[0]||t.why))
  const example=t.l?.example
  page('<button class="link" data-back11>‹ Project brief</button><div class="projectSplit"><section><h2>Check '+(i+1)+' / '+tasks.length+' · '+esc(t.title)+'</h2>'+
   (t.spec?.workshopId||t.spec?.fieldLab||t.spec?.ops||t.spec?.git||t.spec?.shell?'<p class="fieldInstructions">'+esc(t.caption)+'</p>':'<p>'+words(t.caption)+'</p>')+
   (optional?'<pre>'+esc(optional)+'</pre>':'')+
   (code?.lang==='SQL'?sqlTables(t.spec):'')+
   (isPatch?'<p>Review the highlighted alternatives below. Change only the faulty parts of the file. The preview follows each edit. This checks the supplied patches offline.</p><ul>'+t.details.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><details '+(n<2?'open':'')+'><summary>File preview</summary><pre id="patch11"></pre></details>':'')+
   (isPlan?'<details><summary>Simulation rules</summary><p>Select one action per row. Each option changes your plan. All controls must satisfy the scenarios from the chapters you have covered. No commands run on your computer.</p></details>':'')+
   '<details id="coach11" '+(n===0?'open':'')+'><summary>'+(n?'Open project coaching':'How to approach this')+'</summary><p>'+words(beginner)+'</p>'+
   (example?'<pre>'+esc(example)+'</pre><p>'+help+'</p>':'')+'</details></section>'+
   '<section><div id="projectInputs"></div><div id="runPreview11"></div><div id="report11" role="status"></div>'+
   '<div class="commands11"><button class="primary" id="verify11">'+(isPlan?'Simulate plan':isPatch?'Check changes':code?'Run checks':'Check file')+'</button><button id="pass11" class="subtle" '+(verified(i)?'':'hidden')+'>Continue →</button></div></section></div>')
  el('coach11').ontoggle=()=>{if(n>0&&el('coach11')?.open){v.notes[field('used')]=1;refresh()}}
  const inputs=el('projectInputs'),output=el('report11')
  if(t.spec?.css)job=executeLesson(el('runPreview11'),code,'',{...t.spec,preview:true})
  const change=value=>{
   practice?.changed?.()
   if(busy){token++;job?.cancel();busy=false;el('verify11').disabled=false}
   if(value.length>16000){output.textContent='Draft too long to save. Use at most 16,000 characters.';el('pass11').hidden=true;return}
   store(i,value)
   output.textContent=''
   el('pass11').hidden=!verified(i)
  }
  if(t.rows){
   const render=()=>{
    const current=src(i)
    inputs.innerHTML=t.rows.map(([a,b,,label],j)=>{
     const options=[['1',a],['0',b]]
     if(((c.ci+13*n+5*j+j*j*3)%7)<3)options.reverse()
     return '<fieldset><legend>'+esc(label)+'</legend>'+options.map(([x,y])=>'<button class="subtle" data-setting="'+j+'" data-option="'+x+'" aria-pressed="'+(current[j]===x)+'">'+esc(y)+'</button>').join('')+'</fieldset>'
    }).join('')
    if(isPatch)el('patch11').textContent=t.script(current)
    inputs.querySelectorAll('button').forEach(b=>b.onclick=()=>{
     const j=+b.dataset.setting
     change(current.slice(0,j)+b.dataset.option+current.slice(j+1))
     render()
     inputs.querySelector('[data-setting="'+j+'"][aria-pressed=true]').focus({preventScroll:true})
    })
   }
   render()
  }else{
   inputs.innerHTML='<div class="fileBar11"><b>'+esc(code?.lang||t.file)+'</b><span id="where11"></span></div><div id="projectEditor"></div>'
   edit=editor(code?.lang||'Text',src(i),change,run,el('projectEditor'),el('where11'))
   if(hasInputs(t)||t.spec?.fieldLab||t.spec?.ops){
    practice=(hasInputs(t)?inputPanel:t.spec.fieldLab?fieldPanel:operationsPanel)(t,()=>edit.state.doc.toString(),()=>busy)
    inputs.before(practice.box)
   }
   if(t.spec?.git||t.spec?.shell){
    practice=(t.spec.git?gitTerminal:terminal)(t.spec.git||t.spec.shell,text=>edit.dispatch({changes:{from:0,to:edit.state.doc.length,insert:text}}),()=>busy)
    inputs.before(practice.box)
   }
  }
  async function run(){
   if(busy)return
   logEvent('run','Capstone check '+(i+1))
   const value=edit?.state.doc.toString()??src(i)
   if(value.length>16000)return
   const my=++token
   busy=true
   el('verify11').disabled=true
   output.className=''
   output.textContent='Checking…'
   let err='',result=''
   try{
    if(code){
     job?.cancel()
     job=executeLesson(el('runPreview11'),code,value,t.spec)
     const res=await job.result
     if(my!==token||res.canceled)return
     if(t.spec?.fieldLab)fieldResult(el('runPreview11'),res,t.spec.fieldLab)
     if(t.spec?.ops)operationsResult(el('runPreview11'),res)
     if(t.spec?.git)gitResult(el('runPreview11'),res)
     if(t.spec?.shell)shellResult(el('runPreview11'),res,t.spec.shell)
     if(code.lang==='SQL')el('runPreview11').innerHTML=sqlResult(res)
     err=res.error||''
     result=res.output|| (res.grid?JSON.stringify(res.grid):'')
    }else err=trialResult(t,value)
   }catch(e){err=String(e)}
   if(my!==token)return
   busy=false
   el('verify11').disabled=false
   if(!err){
    v.deployed[field('pass'+i)]=value
    refresh();tone(705,0.1)
   }else{ delete v.deployed[field('pass'+i)];saveDraft() }
   logEvent(err?'error':'complete','Capstone check '+(i+1))
   el('pass11').hidden=!!err
   output.className=err?'failed11':'passed11'
   output.textContent=(err||'✓ '+(isPatch?'Patch set verified':isPlan?'Plan meets all '+t.rows.length+' conditions':code?'Glitch squashed!':'File checklist passed'))+(result?'\n'+String(result).slice(0,550):'')
   el('verify11').scrollIntoView({block:'nearest'})
  }
  el('verify11').onclick=run
  el('pass11').onclick=()=>check(next())
 }

 function deliver(){
  const language=tasks.at(-1).l
  const ownProgram=language&&c.base&&!language.model&&!language.science&&!language.poly&&c.ci<16
  const all=evidence.slice(0,n+1)
  page('<button class="link" data-back11>‹ Project brief</button>'+
   '<div class="projectSplit"><section><h2>Make it your own</h2>'+requirements()+
   (n===0?'<details><summary>How to record a test</summary><p>Write down what you expect before you try it, then compare. For a ticket counter you might write “I expected 0 seats after selling the last ticket. It showed −1. I changed the stopping rule and tried again. Now it shows 0.”</p></details>':'')+
   tasks.map((t,i)=>t.l&&verified(i)?'<details class="previous11"><summary>Your passed check · '+esc(t.title)+'</summary><pre>'+esc(src(i))+'</pre><button class="subtle" data-load-check="'+i+'">Use this code</button></details>':'').join('')+
   past()+'</section><section><h2>Your deliverable</h2>'+
   '<label for="own11">Your solution, code or detailed design</label>'+
   '<textarea class="projectText" id="own11" maxlength="16000" rows="8" spellcheck="false" placeholder="Build your solution here. For work done outside the game, describe the steps and include the relevant excerpt."></textarea>'+
   (ownProgram?'<button class="subtle" id="runOwn11">Try in '+words(language.lang)+' lab</button><div id="outputOwn11" aria-live="polite"></div><div id="ownPreview11"></div>':'')+
   all.map(([name,question],j)=>'<label for="proof'+j+'">'+name+'</label><textarea id="proof'+j+'" class="projectText" maxlength="2000" rows="3" placeholder="'+esc(question)+'"></textarea>').join('')+
   '<label class="review11"><input type="checkbox" id="self11"> I tried the case and compared my result with the brief.</label>'+
   '<div id="notice11" role="status"></div><div class="commands11"><button class="primary" id="deliver11">'+(won()?'Update portfolio':'Deliver · +'+reward(n)+' XP')+'</button>'+
   (todo()>=0?'<button class="subtle" id="remaining11">Finish checks</button>':'')+'</div></section></div>')
  const own=el('own11'), notice=el('notice11')
  function bind(input,key){
   input.value=replay&&key==='work'?v.deployed[field('work')]??get(key):get(key)
   input.oninput=()=>{
    store(key,input.value)
    el('self11').checked=false
    notice.textContent=''
    if(key==='work'&&el('runOwn11')){
     token++;job?.cancel();job=null
     el('outputOwn11').textContent='';el('ownPreview11').replaceChildren()
     el('runOwn11').disabled=false
    }
   }
  }
  bind(own,'work')
  own.dataset.language=language?.lang||''
  host.querySelectorAll('[data-load-check]').forEach(button=>button.onclick=()=>loadCode(src(+button.dataset.loadCheck)))
  all.forEach((_,j)=>bind(el('proof'+j),'proof'+j))
  if(el('remaining11'))el('remaining11').onclick=()=>check(next())
  if(ownProgram)el('runOwn11').onclick=async()=>{
   const my=++token,btn=el('runOwn11'),out=el('outputOwn11')
   btn.disabled=true;out.textContent='Running in the course sandbox…'
   try{
    job?.cancel()
    job=executeLesson(el('ownPreview11'),language,own.value,undefined)
    const res=await job.result
    if(token===my)out.textContent=res.error||res.output||(res.grid?JSON.stringify(res.grid):'Run finished. Check your result against the brief.')
   }catch(e){if(token===my)out.textContent=String(e)}
   if(token===my)btn.disabled=false
  }
  el('deliver11').onclick=()=>{
   if(!ready())return notice.textContent='Deliver build '+(incomplete()+1)+' first. Your draft here is saved.'
   if(todo()!==-1)return notice.textContent='Finish the remaining skill checks before delivery.'
   const work=own.value.trim(),records=all.map((_,j)=>el('proof'+j).value.trim())
   if(!work||work===previous?.trim())return notice.textContent='Add your own changes for this build before delivering.'
   const empty=records.findIndex((x,i)=>!x||x===work||records.indexOf(x)!==i)
   if(empty!==-1)return notice.textContent='Add a separate note for '+all[empty][0].toLowerCase()+'. '+all[empty][1]
   if(!el('self11').checked)return notice.textContent='Try the case, then confirm your self-review.'
   const first=!won()
   v.deployed[field('review')]=all.map(([name],i)=>name+'\n'+records[i]).join('\n\n')
   v.deployed[field('work')]=work
   tasks.forEach((_,j)=>v.deployed[field(j)]=src(j))
   if(n===0||v.notes[field('used')])v.notes[field('guided')]=1
   if(first){v.rewards.sparks+=5;v.rewards.badges.boss=true}
   logEvent('complete','Capstone stage '+(n+1))
   v.wins[id]=true
   refresh();tone(855,0.2)
   document.querySelector('[data-stage11="'+n+'"] b').textContent='✓'
   page('<section class="finish11"><div class="overline">'+(first?'+'+reward(n)+' XP':'Portfolio updated')+' · '+(n+1)+' of 5</div>'+
    '<h2>'+(n===4?'All five builds delivered':'Bay rescued! Build delivered')+'</h2><p>'+(tasks.length===1?'Skill check passed.':tasks.length+' skill checks passed.')+' Project evidence recorded as self-reviewed.</p>'+
    (n<4?'<div class="trial11"><b>Next project · Lesson '+(gates[n+1]+1)+'</b><p>'+esc(p.sprints[n+1][0])+'</p></div>':'')+
    '<div class="commands11"><button class="primary" id="resume11">Continue course →</button><button class="subtle" id="zip11">Export portfolio</button></div></section>')
   el('resume11').onclick=resume
   el('zip11').onclick=()=>exportProject(c,v,n,send,open)
  }
 }
 if(replay&&won())deliver();else home()
 return dispose
}

