import {archive} from '../../voyage'
import {cleared} from '../curriculum/catalogue'
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const el=id=>document.getElementById(id)
const phases=[
 ['Scope','Write one user story and a small example. Name the starting state, the action and the observable result.','What would a user see on the first successful run?'],
 ['First working version','Build the smallest working version. Include your code, markup, query or operating steps. Use the earlier example as a check.','Show the input and actual result of your first test.'],
 ['Failure investigation','Reproduce the incident below. Explain its cause, supply your change and give a case where the original behaviour must survive.','Show the failing case before and after the change.'],
 ['Integration','Combine the earlier parts into a single deliverable. Specify the interface between two parts and what happens when one is unavailable.','Record an integration check and a regression check.'],
 ['Handoff','Deliver your final implementation. Add setup instructions, known limitations and a rollback or recovery procedure. Another person should be able to repeat your checks.','Document evidence for a normal case, a boundary and a failure.']
]
export const branchKey=(c,b,i)=>'track13_'+c.ci+'_'+b+'_'+i
export function branchStatus(c,v,b){
 const ids=c.design.branches[b].milestones.map((_,i)=>branchKey(c,b,i))
 return ids.filter(k=>v.deployed[k]&&v.deployed[k+'_proof']).length
}
export function branchFiles(c,v,b){
 const track=c.design.branches[b], files={'Brief.txt':[c.name,track.name,track.brief,track.incident,'Practical checkpoints are game-checked. Portfolio contents and observations are learner-reviewed.'].join('\n')}
 for(const [i,ms] of track.milestones.entries()){
  const id=branchKey(c,b,i),work=v.deployed[id]
  if(!work)continue
  const path='0'+(i+1)+'-'+phases[i][0]+'/'
  files[path+'Work.txt']=work
  files[path+'Review.txt']=[ms.title,phases[i][1],v.deployed[id+'_proof'],v.deployed[id+'_evidence']].join('\n\n')
 }
 return files
}
export function tree({c,state,v,open,outline,show,refresh,saveDraft,send}){
 const tracks=c.design.branches,active='path13_'+c.ci
 const selected=()=>v.notes[active]-1
 function list(){
  open('<button id="return13" class="link">‹ '+esc(c.name)+'</button><h2>Choose a specialisation</h2><p>'+esc(c.design.goal)+'</p><section class="fork13"><b>Foundations · '+esc(c.name)+'</b>'+
   tracks.map((b,i)=>'<button class="subtle" data-track13="'+i+'"><b>'+esc(b.name)+' · '+branchStatus(c,v,i)+'/5</b><span>'+esc(b.brief)+'</span><small>'+(selected()===i?'Resume project':'Explore project')+' →</small></button>').join('')+
   '</section><p>Begin with the course chapters. These projects use skills from the first 100 lessons. Each path has five stages. You can switch without losing work.</p>')
  el('return13').onclick=()=>outline(c)
  document.querySelectorAll('[data-track13]').forEach(btn=>btn.onclick=()=>route(+btn.dataset.track13))
 }
 function route(b){
  const track=tracks[b],completed=branchStatus(c,v,b)
  v.notes[active]=b+1;refresh()
  open('<button id="return13" class="link">‹ All paths</button><div class="overline">'+esc(c.name)+' · '+completed+'/5 submitted</div><h2>'+esc(track.name)+'</h2><p>'+esc(track.brief)+'</p>'+
    '<div class="ladder13">'+track.milestones.map((m,i)=>'<button class="subtle" data-stage13="'+i+'"><b>'+(i<completed?'✓':i+1)+'</b><span>'+phases[i][0]+'<small>'+esc(m.title)+'</small></span><em>'+(i===completed?'Continue':i<completed?'Review':'Preview')+' ›</em></button>').join('')+'</div>'+
    (completed?'<button id="portfolio13" class="primary">Export '+completed+(completed===1?' stage':' stages')+'</button>':'')+
    '<p>Complete each practical checkpoint and submit your own evidence. The game checks the exercises. You review the project itself.</p>')
  el('return13').onclick=list
  document.querySelectorAll('[data-stage13]').forEach(btn=>btn.onclick=()=>stage(b,+btn.dataset.stage13))
  if(el('portfolio13'))el('portfolio13').onclick=()=>archive(branchFiles(c,v,b),send,(t,s)=>open('<h2>'+esc(t)+'</h2><p>'+esc(s)+'</p>'))
 }
 function stage(b,i){
  const track=tracks[b],m=track.milestones[i],key=branchKey(c,b,i),prior=i?branchKey(c,b,i-1):null
  const prev=prior&&v.deployed[prior],frozen=branchStatus(c,v,b)>i+1
  const [name,brief,prompt]=phases[i]
  const revisions=c.lessons.filter(r=>r.track===b&&r.studio.chapter===i)
  const study=c.lessons.filter(r=>r.track===b&&r.studio.chapter===i&&r.k===0&&!r.studio.practical)
  const guides=study.map(r=>'<button class="task11" data-proof13="'+r.p+'">'+esc(r.group)+' · Begin at '+(r.p+1)+'</button>').join('')
  const required=[c.lessons[m.at],...revisions.filter(x=>x.studio.practical)]
  const passed=r=>cleared(state,v,r)
  const skill=required.every(passed)
  const checkRows=required.map(r=>'<button class="task11" data-proof13="'+r.p+'"><b>'+(passed(r)?'✓':'›')+'</b> '+esc(r.title)+' <small>Lesson '+(r.p+1)+'</small></button>').join('')
  open('<section class="stage13"><button class="link" id="return13">‹ '+esc(track.name)+'</button><h2>'+(i+1)+' · '+name+'</h2><p>'+esc(track.brief)+'</p>'+
    (i>=2?'<div class="incident13"><b>Change request</b><p>'+esc(track.incident)+'</p></div>':'')+
    '<p>'+esc(m.concept)+'</p>'+(guides?'<details class="review"><summary>Practise before the checkpoint</summary>'+guides+'</details>':'')+
    '<h3>Practical checkpoint</h3>'+checkRows+
    '<p>'+brief+'</p>'+(prev?'<details class="review"><summary>Previous delivery</summary><pre>'+esc(prev)+'</pre><p>'+esc(v.deployed[prior+'_proof'])+'</p></details>':'')+
    '<label>Project work<textarea id="own13" rows="7" maxlength="16000" spellcheck="false"></textarea></label>'+
    (prev&&!frozen?'<button class="subtle" id="reuse13">Start from previous version</button>':'')+
    '<label>'+prompt+'<textarea rows="4" id="notes13" maxlength="8000"></textarea></label>'+
    '<p id="notice13" role="status"></p>'+
    (frozen?'<p>Archived version · the next stage already builds on it.</p>':i&&!prev?'<button id="earlier13" class="subtle">Complete the preceding stage</button>':!skill?'<p>Draft saved locally. Pass the practical checkpoint to submit.</p>':'<button id="submit13" class="primary">Submit self-reviewed work</button>')+'</section>')
  el('return13').onclick=()=>route(b)
  if(el('earlier13'))el('earlier13').onclick=()=>stage(b,i-1)
  for(const [field,suffix] of [['own13',''],['notes13','_proof']]){
   const t=el(field)
   t.value=v.drafts[key+suffix]??v.deployed[key+suffix]??''
   t.readOnly=frozen
   t.oninput=()=>{v.drafts[key+suffix]=t.value;saveDraft();el('notice13').textContent='Draft updated'}
  }
  if(el('reuse13')){
   const btn=el('reuse13')
   btn.onclick=()=>{
    if(el('own13').value.trim()){el('notice13').textContent='This draft contains work. Clear the field first to start over.';return}
    el('own13').value=prev;el('own13').oninput()
   }
  }
  document.querySelectorAll('[data-proof13]').forEach(btn=>btn.onclick=()=>{
   v.notes['back13_'+c.ci]=1+b*5+i
   show(c.ci,+btn.dataset.proof13)
  })
  if(el('submit13'))el('submit13').onclick=()=>{
   const body=el('own13').value.trim(),proof=el('notes13').value.trim()
   if(!body||!proof||body===proof||body===prev||prior&&proof===v.deployed[prior+'_proof']){
    el('notice13').textContent='Add your own change and a separate, new observation before submitting.';return
   }
   v.deployed[key]=body;v.deployed[key+'_proof']=proof
   v.deployed[key+'_evidence']=required.map(r=>'Passed · '+r.title+(v.notes['guided_'+r.key]?' (guided)':'')).join('\n')
   delete v.notes['back13_'+c.ci];refresh();route(b)
  }
 }
 return {list,route,stage,resume(){
  const n=v.notes['back13_'+c.ci]-1
  if(n>=0&&n<10)return stage(Math.floor(n/5),n%5)
  if(tracks[selected()])return route(selected())
  list()
 }}
}

