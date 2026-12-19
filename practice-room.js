import {cases16} from './practice-cases'
import {profileID} from './field-guide'
const $=id=>document.getElementById(id)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const ids=Object.keys(cases16)
const key=(id,n)=>'style16_'+id+'_'+n
const letters=['A','B']
export function practiceRoom({courses,v,icon,open,study,refresh,tone}){
 const index=Object.fromEntries(courses.map(c=>[c.id,c]))
 const title=id=>id==='solar'?'pvlib':index[id].name
 const count=id=>cases16[id].filter((_,n)=>v.wins[key(id,n)]).length
 const progress=()=>ids.reduce((sum,id)=>sum+count(id),0)
 const total=ids.reduce((sum,id)=>sum+cases16[id].length,0)
 const badge=()=>`<span class="score16">${progress()} / ${total} solved</span>`
 function library(){
  open(`<section class="room16"><div class="overline">${icon('git-branch')} Code practice ${badge()}</div>
   <h2>Choose the better fix</h2><p>Two snippets can pass the same first test. See which one still works when the input changes. Solve each review once for 10 XP.</p>
   <div class="library16">${ids.map(id=>`<button data-language16="${id}" style="--tint:${index[id].color}">${icon(index[id].icon,index[id].color)}<b>${title(id)}</b><small>${count(id)} / 2</small></button>`).join('')}</div>
   <details class="review"><summary>What should I look for in my own code?</summary>
   <ol><li>Can I tell what a value represents from its name? For example, use durationMs when the unit matters.</li>
   <li>Does each function have one clear responsibility? Keep a calculation separate from displaying its result.</li>
   <li>Who can change the data? Check what happens if the operation runs twice or two objects share a list.</li>
   <li>Try the usual input, the exact boundary and a value outside it. After a rejected request, check the stored state too.</li>
   <li>Explain why an unusual rule exists in a comment. Once the tests pass, simplify and rerun them.</li></ol></details></section>`)
  document.querySelectorAll('[data-language16]').forEach(b=>b.onclick=()=>begin(b.dataset.language16))
 }
 const pending=id=>Math.max(0,cases16[id].findIndex((_,n)=>!v.wins[key(id,n)]))
 function related(course,j){
  const id=profileID(course),found=cases16[id].findIndex(a=>a[7]===course.id&&a[8]===j+1)
  return [id,found>=0?found:course.id.startsWith('obj')&&['java','cs'].includes(id)?0:pending(id)]
 }
 function begin(id,n=pending(id)){
  const [heading,prompt,good,bad,explain,ordinary,edge,target,i]=cases16[id][n]
  const course=index[target],which=(ids.indexOf(id)+n+1)%2,earned=key(id,n)
  const cards=letters.map((label,k)=>`<button data-choice16="${k}" aria-label="Choose ${label}"><span>${label} <small>Choose this version</small></span><code>${esc(k===which?good:bad)}</code></button>`)
  const java=id==='java'&&!n
  open(`<section class="room16">
   <div class="overline">${icon(index[id].icon,index[id].color)} ${title(id)} · Code practice <span id="earned16">${badge()}</span></div>
   <div class="tabs16"><button class="link" id="all16">${icon('arrow-left')} All topics</button>${cases16[id].map((c,j)=>`<button data-case16="${j}" aria-pressed="${n===j}" title="${esc(c[0])}">Review ${j+1}${v.wins[key(id,j)]?' ✓':''}</button>`).join('')}</div>
   <h2>${esc(heading)}</h2><p>${esc(prompt)}</p>
   <div class="cards16">${cards.join('')}</div>
   <div id="result16" role="status">${v.wins[earned]?'Solved · Replay for practice.':'Select A or B to compare the outcomes.'}</div>
   <div id="trace16" hidden>
    <div class="tabs16"><b>Worked examples</b><button data-input16="0">Typical case</button><button data-input16="1">Edge case</button></div>
    <div id="sample16" aria-live="polite"></div>
    <p id="explain16">${esc(explain)}</p>
    ${java?`<section class="wallet16"><b>Wallet simulation</b><p>Try to break the rule. Both wallets start with four credits.</p>
     <div class="tabs16"><button data-wallet16="write">Set balance to −3</button><button data-wallet16="2">Spend 2</button><button data-wallet16="4">Spend 4</button><button data-wallet16="-1">Spend −1</button><button data-wallet16="reset">Reset</button></div>
     <div id="balances16" aria-live="polite"></div></section>`:''}
   </div>
   <div class="foot16"><button class="subtle" id="exercise16">${icon('code-2')} Related lesson · ${esc(course.lessons[i-1].title)}</button><button class="primary" id="next16" hidden>Next review ${icon('arrow-right')}</button></div></section>`)
  $('all16').onclick=library
  $('exercise16').onclick=()=>study(course,i-1)
  document.querySelectorAll('[data-case16]').forEach(b=>b.onclick=()=>begin(id,+b.dataset.case16))
  function example(e){
   const [test,right,wrong]=[ordinary,edge][e]
   document.querySelectorAll('[data-input16]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.input16===e))
   $('sample16').innerHTML=`<b>${esc(test)}</b><div>${letters.map((l,k)=>`<span><strong>${l}</strong> ${esc(k===which?right:wrong)}</span>`).join('')}</div>`
  }
  document.querySelectorAll('[data-input16]').forEach(b=>b.onclick=()=>example(+b.dataset.input16))
  if(java){
   let hidden=4,exposed=4
   function simulate(action){
    let why='Compare a direct write with a request to spend.'
    if(action==='reset')hidden=exposed=4
    else if(action==='write'){
     exposed=-3
     why='The public field bypasses spend. The same assignment to the private field would fail to compile in a separate class.'
    }else{
     const x=Number(action)
     const debit=value=>x>=0&&x<=value?value-x:value
     hidden=debit(hidden);exposed=debit(exposed)
     why=x<0?'A negative cost would add credits. Both methods reject it.':'The method checks the cost against each wallet before changing it.'
    }
    $('balances16').innerHTML=`<div><b>Private · ${hidden} credits</b><b class="${exposed<0?'bad16':''}">Public · ${exposed} credits</b></div><p>${why}</p>`
   }
   document.querySelectorAll('[data-wallet16]').forEach(b=>b.onclick=()=>simulate(b.dataset.wallet16))
   simulate('reset')
  }
  const buttons=[...document.querySelectorAll('[data-choice16]')]
  buttons.forEach((btn,k)=>btn.onclick=()=>{
   const ok=k===which,gain=ok&&!v.wins[earned]
   if(gain){v.wins[earned]=true;refresh();$('earned16').innerHTML=badge();document.querySelector('[data-case16][aria-pressed=true]').textContent='Review '+(n+1)+' ✓'}
   tone(ok?740:260,.09)
   buttons.forEach((b,j)=>{b.classList.toggle('chosen16',k===j);b.classList.toggle('miss16',!ok&&k===j);b.disabled=ok})
   if(ok)buttons.forEach((b,j)=>b.querySelector('small').textContent=j===which?'Meets the requirement':'Fails the edge case')
   const status=$('result16')
   status.textContent=ok?'Correct · '+letters[k]+(gain?' · +10 XP':' · Already earned'):'Try again. '+letters[k]+' leads to “'+edge[2]+'” in the edge case.'
   status.className=ok?'ok16':'bad16'
   $('trace16').hidden=false;example(1)
   $('next16').hidden=!ok
   if(ok&&progress()===total)$('next16').textContent='All topics'
   if(status.getBoundingClientRect().bottom>innerHeight-30)status.scrollIntoView({block:'center'})
  })
  $('next16').onclick=()=>{
   if(progress()===total)return library()
   const rest=ids.slice(ids.indexOf(id)).concat(ids.slice(0,ids.indexOf(id)))
   begin(rest.find(k=>count(k)<cases16[k].length))
  }
 }
 function register(add){
  add('practice16','Code practice','Compare two solutions · '+total+' reviews','git-branch','Courses','good coding practices quality clean code language idioms',0,library)
  for(const id of ids)cases16[id].forEach(([label],j)=>add('review16/'+id+'/'+j,label,title(id)+' · Code practice',index[id].icon,'Courses','best practice '+title(id),1,()=>begin(id,j)))
 }
 return {register,library,begin,related,progress,total}
}
