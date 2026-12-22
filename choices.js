import {termsFor} from './field-terms'
import {profiles,keys,profileID} from './field-guide'
import {briefs} from './briefs'
const $=id=>document.getElementById(id)
const titles={solar:'pvlib',blender:'Blender Python'}
const stages=[0,1]
const key=(id,s)=>'fit14_'+id+'_'+s
// Describe the proposed action so a player knows which use of a tool is being judged.
const proposals={
 py:['Clean the files with pandas','Load them into tables first','Compile a new file importer','Group inside the database','Download the full table','Group rows in each browser'],
 js:['Add a browser event handler','Request a server calculation','Add a component library','Verify the price on the server','Trust the browser total','Style the price field'],
 html:['Use native form elements','Render only on the client','Draw a button with styles','Wrap the controls with styles','Duplicate the form for phones','Move controls on resize'],
 css:['Let cards wrap automatically','Measure the cards in a script','Insert line breaks by hand','Filter text on the device','Rely on style selectors','Send keys to a server'],
 sql:['Fix the grouping in the query','Hide repeated cards','Clean up after transfer','Use the notebook libraries','Use a database query alone','Publish a static table'],
 ts:['Check a shared record type','Leave field access unchecked','Split screens into components','Check the incoming value at runtime','Hide the field on the page','Wait for a database write'],
 cs:['Call the .NET library','Add a JVM integration layer','Rewrite the library in native code','Group counts in storage','Read all rows on the desktop','Download rows into a script'],
 cpp:['Use the native module','Write an engine script','Add an integration layer','Change the reward script','Recompile the component','Add a web scene'],
 java:['Extend the pricing service','Start a separate service','Calculate only in the browser','Use the existing binary pipeline','Bundle a JVM with the tool','Install a command interpreter'],
 rust:['Borrow the buffer','Use a non-owning view','Use a scripting runtime','Use the analysis notebook','Compile the analysis tool','Query stored metadata only'],
 go:['Limit concurrent collectors','Introduce another runtime','Query previously stored rows','Import the partner package','Build another service','Bridge to a JVM'],
 lua:['Update the reward table','Rebuild the game engine','Load a different interpreter','Add an engine capability','Edit only the script','Add a style rule'],
 ruby:['Add a method to the app','Build a native extension','Keep the rule in the browser','Sum the purchases in storage','Load every purchase object','Aggregate in the UI'],
 php:['Use the existing host','Start another web server','Submit without a handler','Calculate locally in the page','Send each edit to the server','Query storage on every key'],
 react:['Share one selection','Update each control manually','Just change the color','Serve a static document','Add a component build step','Generate every page on request'],
 node:['Start independent async calls','Wait inside a UI component','Migrate the whole service','Queue the existing worker','Compute inside the handler','Compute on visitors’ phones'],
 three:['Render the model on the page','Run an editor script on the page','Rotate a product photo','Generate editable assets','Build browser-only variants','List the product names'],
 blender:['Generate native scene objects','Place objects in a browser scene','Compile a custom extension','Publish a lightweight web viewer','Share the source project','Describe the model in markup'],
 solar:['Model both orientations','Summarize existing readings','Draw the two layouts','Sum measured energy by day','Simulate the output','Render the installation']
}
export function choices({courses,v,icon,open,study,refresh,tone}){
 const course=Object.fromEntries(courses.map(c=>[c.id,c]))
 const name=id=>titles[id]||course[id].name
 const logo=id=>icon(course[id].icon,course[id].color)
 const done=(id,s)=>!!v.wins[key(id,s)]
 const count=id=>stages.filter(s=>done(id,s)).length
 const progress=()=>keys.reduce((n,k)=>n+count(k),0)
 const total=keys.length*2
 const next=()=>keys.find(k=>count(k)<2)||keys[0]
 const head=tab=>`<div class="fitTop"><button class="fitTab" id="profiles14" aria-pressed="${tab==='guide'}">${icon('compass')} Field guide</button><button class="fitTab" id="briefs14" aria-pressed="${tab==='play'}">${icon('gamepad-2')} Challenges</button><span>${progress()} / ${total}</span></div>`
 function render(tab,body){
  open('<section class="fit14">'+head(tab)+body+'</section>')
  $('profiles14').onclick=()=>library()
  $('briefs14').onclick=()=>library(true)
  const h=$('content').querySelector('h2')
  h.tabIndex=-1;h.focus({preventScroll:true})
 }
 const links=(selector,fn)=>$('content').querySelectorAll(selector).forEach(b=>b.onclick=()=>fn(b))
 function library(play=false,group='All'){
  const tabs=play?['All','Web','Data','Systems','Services','Games','3D']:['All','Languages','Libraries & tools']
  const visible=keys.filter(id=>group==='All'||(play?briefs[id][1]===group:(group==='Languages')===/language$/i.test(profiles[id][0])))
  const list=visible.map(id=>{
   const [title,area]=briefs[id]
   return `<button class="fitTile" data-fit="${id}" style="--tint:${course[id].color}">
   <i>${play?icon(({Web:'panel-top',Data:'database',Systems:'cog',Games:'gamepad-2','3D':'box',Services:'server'})[area],course[id].color):logo(id)}</i>
   <span><b>${play?title:name(id)}</b><small>${play?area+' · '+count(id)+' of 2 decisions':profiles[id][1]}</small></span>${icon(play&&count(id)===2?'circle-check':'chevron-right')}</button>`
  }).join('')
  render(play?'play':'guide',`<h2>${play?'Choose the right tool':'Which language fits?'}</h2>
   <p>${play?'Two jobs per project. Choose an approach and see what it costs. Each decision earns 10 XP once.':'Start with a task. Compare strengths and limitations, then put your choice to the test.'}</p>
   <div class="fitFilters">${tabs.map(k=>'<button data-group14="'+k+'" aria-pressed="'+(group===k)+'">'+k+'</button>').join('')}</div>
   <div class="fitList">${list}</div>`)
  links('[data-fit]',b=>play?challenge(b.dataset.fit):profile(b.dataset.fit))
  links('[data-group14]',b=>library(play,b.dataset.group14))
 }
 function selection(id,which){
  return `<label class="fitPick" style="--tint:${course[id].color}">${logo(id)}
   <bq-picker aria-label="${which?'Compare with':'Technology'}" id="pick14${which}">${keys.map(k=>'<option value="'+k+'" '+(k===id?'selected':'')+'>'+name(k)+'</option>').join('')}</bq-picker></label>`
 }
 function panel(id,which){
  const [kind,role,good,limit,story,practice,i,question]=profiles[id],c=course[practice]
  return `<article class="fitProfile" style="--tint:${course[id].color}">${selection(id,which)}
   <div class="fitRole">${kind} · ${role}</div>
   <h3>${icon('circle-check','#62eac2')} Where it helps</h3><p>${good}</p>
   <h3>${icon('gauge','#ffc575')} What to watch</h3><p>${limit}</p>
   <div class="fitStory"><strong>In practice</strong><p>${story}</p></div>${termsFor(good+" "+limit+" "+story)}
   <details class="fitTask"><summary>Try a related coding lesson</summary><p>${question}</p>
   <button class="link" data-code14="${id}">${c.name} · ${c.lessons[i].title} ${icon('arrow-right')}</button></details></article>`
 }
 function coding(){
  links('[data-code14]',b=>{
   const [cid,i]=profiles[b.dataset.code14].slice(5)
   study(course[cid],i)
  })
 }
 function profile(a,b){
  const other=briefs[a][2][1][1]===a?'js':briefs[a][2][1][1]
  render('guide',`<div class="fitTitle"><h2>${b?'Compare tools':'Real-world uses'}</h2>
   <button class="subtle" id="compare14">${icon('git-branch')} ${b?'Single view':'Compare'}</button></div>
   <div class="fitPanels ${b?'pair':''}">${panel(a,0)}${b?panel(b,1):''}</div>
   <div class="fitBottom"><button class="link" id="all14">${icon('arrow-left')} All tools</button><button id="play14" class="primary">${icon('gamepad-2')} ${briefs[a][0]} ${icon('arrow-right')}</button></div>`)
  $('all14').onclick=()=>library()
  $('play14').onclick=()=>challenge(a)
  $('compare14').onclick=()=>profile(a,b?null:other)
  for(const i of b?[0,1]:[0]){
   const select=$('pick14'+i)
   if(b)select.querySelector('[value="'+(i?a:b)+'"]').disabled=true
   select.onchange=()=>{profile(i?a:select.value,i?select.value:b);$('pick14'+i).focus({preventScroll:true})}
  }
  coding()
 }
 function challenge(id,round=done(id,0)&&!done(id,1)?1:0){
  const [title,area,stages]=briefs[id],data=stages[round]
  const pos=(keys.indexOf(id)*7+round*2+1)%3
  const choices=[0,1,2].map(i=>(i+pos)%3)
  const cards=choices.map(j=>{
   const cid=data[1+2*j]
   return `<button class="fitOption" data-answer14="${j}" style="--tint:${course[cid].color}"><i>${logo(cid)}</i><b>${name(cid)}</b><span>${proposals[id][round*3+j]}</span></button>`
  }).join('')
  render('play',`<div class="fitTitle"><h2>${title}</h2><small>${area} · ${round+1} of 2</small></div>
  <div class="fitBrief"><strong>${round?'The requirements changed':'Project brief'}</strong><p>${data[0]}</p>${termsFor(data[0]+" "+proposals[id].slice(round*3,round*3+3).join(" "))}</div>
  <h3>Which approach fits this job?</h3><div class="fitOptions">${cards}</div>
  <div id="result14" role="status"></div><div class="fitBottom">
   <button class="link" id="all14">${icon('arrow-left')} All challenges</button>
   <button class="subtle" id="hint14">${icon('book-open')} Compare options</button>
   <button hidden class="primary" id="next14">${round?progress()===total?'See results':'Next project':'Change the brief'}${icon('arrow-right')}</button></div>`)
  $('all14').onclick=()=>library(true)
  $('hint14').onclick=()=>{
   const div=$('result14')
   div.innerHTML=choices.map(j=>{const cid=data[1+2*j];return '<p><strong>'+name(cid)+'</strong> · '+profiles[cid][1]+'</p>'}).join('')
   div.scrollIntoView({block:'nearest'})
  }
  links('[data-answer14]',b=>{
   const j=+b.dataset.answer14,hit=j===0,fresh=hit&&!done(id,round),cid=data[1+2*j]
   if(fresh){v.wins[key(id,round)]=true;refresh();$('content').querySelector('.fitTop span').textContent=progress()+' / '+total}
   tone(hit?760:235,.12)
   const div=$('result14')
   div.className=hit?'solved14':'miss14'
   div.innerHTML=`<strong>${hit?fresh?'Good fit · +10 XP':'Good fit · Already earned':'Try another approach'}</strong><p>${data[2+2*j]}</p>`
   b.classList.add(hit?'hit':'miss')
   if(hit){
    const [cid2,i]=profiles[cid].slice(5)
    div.insertAdjacentHTML('beforeend','<button class="link" data-code14="'+cid+'">Practice '+name(cid)+' · '+course[cid2].lessons[i].title+icon('arrow-right')+'</button>')
    div.insertAdjacentHTML('beforeend','<details class="fitTerms"><summary>Why not the other approaches?</summary>'+[1,2].map(n=>'<p><b>'+name(data[1+2*n])+'</b> · '+data[2+2*n]+'</p>').join('')+'</details>')
    coding()
    $('content').querySelectorAll('[data-answer14]').forEach(x=>{x.disabled=true})
    $('hint14').hidden=true
    $('next14').hidden=false
    if(round&&progress()===total)$('next14').innerHTML='All decisions complete '+icon('trophy')
    $('next14').focus({preventScroll:true})
    $('next14').onclick=()=>round?(progress()===total?library(true):challenge(next())):challenge(id,1)
   }
   $('content').querySelector('.fitBottom').scrollIntoView({block:'nearest'})
  })
 }
 function register(add){
  add('choices','Which language fits?','Field guide · strengths and weaknesses','compass','Places','tradeoffs compare tools real world applications pros cons',1,()=>library())
  add('decide','Project challenges','Choose the right tool · '+total+' decisions','gamepad-2','Games','tradeoffs real world strengths weaknesses',1,()=>library(true))
  for(const id of keys){
   add('profile/'+id,name(id)+' in practice',profiles[id][1],course[id].icon,'Places','strengths weaknesses applications use cases '+id,0,()=>profile(id))
   add('choice/'+id,briefs[id][0],'Project challenge · '+briefs[id][1],'gamepad-2','Games','decision real world '+name(id),0,()=>challenge(id))
  }
 }
 return {profile,profileID,library,register,progress,total}
}
