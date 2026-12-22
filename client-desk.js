
import {reviewFor} from './client-review'
import {clients,draft,reward,delivered,ext,examples,previewSpec,clientPortfolio} from './client-files'
const $=id=>document.getElementById(id)
const original=(v,p)=>delivered(v,p)&&v.deployed[draft(p)]===v.drafts[draft(p)]
const prompt=p=>p.view?'What action or screen size would you try, and what should the visitor see?':p.model?'Which dimensions or viewing angle would reveal an assembly error? Describe the expected result.':p.id==='db'||p.id==='sql'?'Describe an extra data row and how it should affect this database.':'Describe a new input and the exact result you expect.'
export function clientDesk({v,enter,esc,icon,menu,show,actions,edit,desk,runJob,exportFiles,award,refresh,outline,courses}){
 const total=()=>clients.filter(p=>delivered(v,p)).length
 if(v.view==='clients'){
  enter(menu('Project studio','studio')+`<section class="capHead"><div class="overline">${total()} / ${clients.length} delivered · ${courses.length} courses</div>
  <h1>Course capstones</h1><p>Three client projects per course. Choose any brief, test your implementation, then submit a handover for your portfolio.</p>
  <div class="leaf8 browse19"><bq-picker aria-label="Choose a course" id="filter19"><option value="49">All courses</option>${courses.map(c=>`<option value="${c.ci}">${esc(c.name)}</option>`).join('')}</bq-picker>
  <input type="search" id="query19" aria-label="Search client projects" placeholder="Find a project or technology">
  <button class="subtle" id="resume19" aria-pressed="false">In progress</button><button class="subtle" id="sent19" aria-pressed="false">Delivered</button></div>
  <div id="count19" role="status"></div><div id="tiles19"></div>
  <div class="capBanner"><button class="subtle" data-act="caps">Field capstones ${icon('arrow-right')}</button><span>Also available · 10 multi-component projects with CSV reporting and incident reviews.</span></div></section>`)
  actions()
  let filter=''
  $('filter19').value=v.course19
  function draw(){
   const term=$('query19').value.toLowerCase().trim().replaceAll('²','2')
   const pool=clients.filter(p=>(v.course19===49||p.ci===v.course19)&&(!term||[p.title,p.course,p.brief,p.lang,p.id].join(' ').toLowerCase().replaceAll('²','2').includes(term))&&(!filter||(filter==='sent19'?delivered(v,p):v.drafts[draft(p)]!=null&&!original(v,p))))
   $('count19').textContent=pool.length?pool.length+' project'+(pool.length===1?'':'s')+' · '+pool.filter(p=>delivered(v,p)).length+' delivered':'No matching projects. Change a filter or clear the search.'
   $('tiles19').innerHTML=pool.map(p=>{
    const c=courses[p.ci],status=original(v,p)?'Delivered':delivered(v,p)?'Revision':v.drafts[draft(p)]!=null?'Resume':'Start project'
    return `<button class="capTile" data-client19="${clients.indexOf(p)}" style="--project:${c.color}"><span class="overline">${icon(c.icon)} ${esc(c.name)}</span>
    <h3>${esc(p.title)}</h3><small>Brief 0${p.number+1} · ${p.lang}</small><p>${esc(p.brief)}</p><b>${status} ${icon('arrow-right')}</b></button>`
   }).join('')
   document.querySelectorAll('[data-client19]').forEach(b=>b.onclick=()=>{v.client19=+b.dataset.client19;show('client')})
  }
  $('filter19').onchange=()=>{v.course19=+$('filter19').value;$('query19').value='';refresh();draw()}
  $('query19').oninput=()=>{if($('query19').value.trim()){v.course19=49;$('filter19').value=49}draw()}
  for(const id of ['sent19','resume19'])$(id).onclick=()=>{
   filter=filter===id?'':id
   for(const a of ['sent19','resume19']){$(a).classList.toggle('on',filter===a);$(a).setAttribute('aria-pressed',filter===a)}
   draw()
  }
  draw();return
 }
 const p=clients[v.client19],c=courses[p.ci],key=draft(p),won=reward(p),list=examples(p)
 const example=p.view?'Use the preview to try the customer flow. Test with the keyboard as well as the mouse.':p.model?'Run a preview and drag to inspect the scene. The trial checks every part.':list.slice(0,2).join('\n')
 const button=`<button class="primary" id="file19">${icon('download')} Export delivery</button>`
 const notes='test19_'+p.key,reason='decision19_'+p.key
 enter(menu('Course capstones','clients')+`<div class="cityHead"><div><div class="overline" style="color:${c.color}">${esc(p.course)} · Project ${p.number+1} / 3</div><h1>${esc(p.title)}</h1></div>
 <div class="leaf8"><button id="review19" class="subtle">${icon(c.icon)} Course outline</button><span id="export19">${delivered(v,p)?button:''}</span></div></div>
 <div class="steps8 capSteps" id="steps19"><button class="subtle on" id="build19">01 Build</button><button class="subtle" id="trial19">02 Client trial</button><button class="subtle" id="deliver19">03 Handover · 100 XP</button></div>
 <div class="wWorkbench capWork" id="work19"><section class="card wBrief"><div class="overline">Client brief</div><h2>${esc(p.brief)}</h2><p>${esc(p.task)}</p>
 ${p.fixture?'<details open><summary>Supplied markup</summary><pre>'+esc(p.fixture)+'</pre></details>':''}
 <details open><summary>Development checks</summary><pre>${esc(example)}</pre></details>
 <details><summary>Engineering hint</summary><p>${esc(p.hint)}</p></details>
 <details><summary>Worked solution</summary><p>Try your design first. Use this to compare decisions after testing.</p><pre>${esc(p.answer)}</pre></details>
 <details id="notes19"><summary>Handover notes</summary><label>${prompt(p)}<textarea rows="3" maxlength="1200" id="scenario19"></textarea></label>
 <label>Client follow-up · ${esc(reviewFor(p))}<textarea rows="3" maxlength="1200" id="decision19"></textarea></label>
 <p>These notes are self-assessed. Each needs at least 20 characters. Delivery reruns the complete suite on your current draft.</p><button class="primary" id="ship19">${icon('check')} Submit delivery</button></details>
 </section>${desk((p.lang==='React'?'App':'project')+'.'+ext(p),'Run checks')}</div>`)
 actions()
 $('review19').onclick=()=>outline(c)
 const wire=()=>{if($('file19'))$('file19').onclick=()=>exportFiles(clientPortfolio(v,p))}
 wire()
 const root=$('work19'),feedback=$('feedback8'),run=$('exec8'),demo=$('demo8')
 const steps=['build19','trial19','deliver19']
 let revision=0,stage=0
 const progress=n=>{stage=n;steps.forEach((id,k)=>{$(id).classList.toggle('on',n===k);$(id).setAttribute('aria-current',n===k?'step':'false')})}
 const lead=()=>{progress(2);$('notes19').open=true;$('notes19').scrollIntoView({block:'nearest'});$('scenario19').focus({preventScroll:true})}
 function unlock(){for(const id of [...steps,'exec8','ship19'])$(id).disabled=false}
 function change(){
  revision++;unlock();progress(0);demo.replaceChildren()
 }
 for(const [id,k] of [['scenario19',notes],['decision19',reason]]){
  $(id).value=v.drafts[k]||''
  $(id).oninput=()=>{v.drafts[k]=$(id).value;refresh()}
 }
 const offset=Math.max(0,p.start.indexOf('TODO'))
 const ed=edit(p.lang,key,p.start,()=>check(stage===1?1:0),offset,0,change)
 const status=(txt,bad=false)=>{feedback.textContent=txt;feedback.className=bad?'bad8':''}
 async function check(n){
  if(run.disabled)return
  const src=ed.state.doc.toString()
  if(src.length>16000)return status('Keep the draft within 16,000 characters.',true)
  if(n===2){
   for(const id of ['scenario19','decision19']){
    if($(id).value.trim().length<20){
     $('notes19').open=true;$(id).focus();return status('Complete both handover notes before delivery.',true)
    }
   }
  }
  const seq=++revision
  progress(n)
  for(const id of [...steps,'exec8','ship19'])$(id).disabled=true
  status(p.science?'Loading the local Python lab and checking your project…':'Running checks…')
  const spec=n?p.test:previewSpec(p)
  let r
  try{r=await runJob(p,src,spec,demo)}catch(e){r={error:e.message}}
  if(!root.isConnected||seq!==revision)return
  unlock()
  const report=[r.output,r.grid?[r.grid.columns,...r.grid.values].map(a=>a.join('  |  ')).join('\n'):''].filter(Boolean).join('\n')
  if(r.error){
   status((r.error||'Run failed')+'\n'+p.hint,true)
   if(p.view)feedback.insertAdjacentHTML('beforeend','<details><summary>Browser checks</summary><pre>'+esc((n?p.checks:p.checks.slice(0,2)).join('\n'))+'</pre></details>')
   if(report)feedback.insertAdjacentHTML('beforeend','<pre>'+esc(report)+'</pre>')
  }else{
   feedback.className='ok8'
   v.drafts[key]=src
   if(n===2){
    v.deployed[key]=src
    v.deployed[won]=[p.title,p.course,'Client trial passed','',report.slice(0,6500),'','Additional scenario (self-assessed)',v.drafts[notes],'','Client follow-up (self-assessed)',reviewFor(p),v.drafts[reason]].join('\n')
    award(won)
    $('export19').innerHTML=button;wire()
    feedback.innerHTML='<b>Delivered · Saved in Portfolio</b><p>Export the accepted version above. Draft changes keep that copy intact.</p><button class="primary" id="done19">More projects</button>'
    $('done19').onclick=()=>{v.course19=p.ci;show('clients')}
   }else{
    refresh()
    feedback.innerHTML='<b>'+(n?'Client trial passed':spec?'Development checks passed':'Preview ready')+'</b> <button class="primary" id="next19">'+(n?'Prepare handover':'Run client trial')+'</button>'
    $('next19').onclick=()=>n?lead():check(1)
   }
   if(report)feedback.insertAdjacentHTML('beforeend','<pre>'+esc(report)+'</pre>')
   if(n)feedback.insertAdjacentHTML('beforeend','<details><summary>Acceptance evidence</summary><pre>'+esc(list.join('\n'))+'</pre></details>')
  }
  if(n===2||innerWidth<=850)feedback.scrollIntoView({block:'nearest'})
 }
 $('build19').onclick=()=>{progress(0);ed.focus()}
 $('trial19').onclick=()=>check(1)
 $('deliver19').onclick=lead
 $('ship19').onclick=()=>check(2)
 if(original(v,p))status('Delivered. Export the accepted version above or revise this draft.')
}

