import {firstStep,firstDemo} from './first-steps'
import {StateEffect,StateField} from '@codemirror/state'
import {EditorView,Decoration} from '@codemirror/view'
import {visualResult,editableInput} from '../../visual-result'
import {walkthrough} from '../../walkthrough'
import {executeLesson} from '../../runner'

const el=id=>document.getElementById(id)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const glow=StateEffect.define()
export const lessonFocus=StateField.define({
 create:()=>Decoration.none,
 update(decorations,tr){
  if(tr.docChanged)return Decoration.none
  for(const fx of tr.effects)if(fx.is(glow)){
   const {from,to,bad}=fx.value||{}
   return to>from?Decoration.set([Decoration.mark({class:bad?'error13':'focus13'}).range(from,to)]):Decoration.none
  }
  return decorations
 },
 provide:f=>EditorView.decorations.from(f)
})
function selectFragment(ed,from,to,bad=false){
 const effects=[glow.of({from,to,bad})]
 if(to>from&&matchMedia('(min-width:901px)').matches)effects.push(EditorView.scrollIntoView(from,{y:'nearest'}))
 ed.dispatch({effects})
}
const token=s=>s.trim()?esc(s):s.length+' spaces'
function marked(line,from,part){
 return esc(line.slice(0,from))+'<mark>'+token(part)+'</mark>'+esc(line.slice(from+part.length))
}
function snippet(src,from,text){
 if(src.length<=230&&src.split('\n').length<=6)return marked(src,from,text)
 const start=src.lastIndexOf('\n',from-1)+1
 const end=src.indexOf('\n',from+text.length)
 return marked(src.slice(start,end<0?src.length:end),from-start,text)
}
export function coachStops(course,index){
 try{return walkthrough(course,index)}
 catch(error){
  console.warn("Skipped invalid walkthrough",course.lessons[index].key,error)
  return []
 }
}
export function lessonCoach({course,index,ed,fmt,icon,gridHTML,play}){
 const l=course.lessons[index],root=el('coach13')
 const first=index===0?firstStep(course.id):null
 const basics=l.read.split(/(?<!\|)\|(?!\|)/)
 // A stale annotation must never prevent the example or controls from mounting.
 const stops=coachStops(course,index)
 const labels=[first?'First steps':'The idea','Read the code',...stops.map(t=>'Line '+t.line),'See the change']
 let page=0,live=[],runID=0
 const cancel=()=>{runID++;for(const job of live)job.cancel();live=[]}
 function paint(n){
  cancel();page=n
  const stop=stops[n-2],edit=n===labels.length-1
  const source=l.example.split('\n'),line=stop?source[stop.line-1]:'',col=stop?line.indexOf(stop.fragment):0
  const offset=stop?source.slice(0,stop.line-1).reduce((s,x)=>s+x.length+1,0)+col:edit?l.offset:-1
  if(offset>=0&&ed.state.doc.toString()===l.example)selectFragment(ed,offset,offset+(stop?.fragment||l.old).length)
  else selectFragment(ed)
  const caption=stop?'<pre class="fragment13">'+marked(line,col,stop.fragment)+'</pre><p>'+esc(stop.note)+'</p>':edit?
    '<p>Try the same program with one edit. Your code stays in the editor.</p><div class="experiment13">'+[l.old,l.change].map((x,i)=>'<button data-try13="'+i+'" aria-pressed="false"><small>'+(i?'Changed':'Original')+'</small><code>'+token(x)+'</code></button>').join('<span>→</span>')+'</div>'+editableInput(l)+'<div id="effect13" aria-live="polite"></div>':!n?'<p>'+fmt(first?.intro||l.why)+'</p>'+(first?'':'<pre class="fragment13">'+esc(l.example)+'</pre>'):'<pre class="fragment13">'+esc(l.example)+'</pre>'+(first?'<p>'+esc(first.explain)+'</p>':'')+basics.map(x=>'<p class="reason11">'+fmt(x)+'</p>').join('')+
    (course.id==='cs'&&index===7?'<pre class="fragment13">int[] readings = {7, 0, 5};\nConsole.WriteLine(readings[0]);\nConsole.WriteLine(readings.Length);</pre><p>Position 0 holds 7. Length counts all three entries, including zero. The screen shows 7 and then 3.</p>':'')
  root.innerHTML=`<div class="guideHead13"><span>${labels[n]}</span><div class="track13" aria-label="Step ${n+1} of ${labels.length}">${labels.map((text,i)=>'<i class="'+(i===n?'now':i<n?'seen':'')+'"></i>').join('')}</div>${n+1} / ${labels.length}</div>
  <h1>${esc(l.title)}</h1><div id="page13" aria-live="polite">${caption}</div>
  <div class="guideNav13">${n?'<button id="back13" class="subtle" aria-label="Previous explanation">'+icon('chevron-left')+'</button>':''}
  <button class="primary" id="next13">${!n?'Explore the code':edit?'Make a prediction':n===labels.length-2?'See the change':'Next step'} ${icon('arrow-right')}</button>
  ${n<labels.length-2?'<button class="link" id="jump13">'+icon('play-circle')+' Try a change</button>':''}</div>`
  if(!n&&first)firstDemo(el('page13'),first,play)
  if(n)el('back13').onclick=()=>go(n-1,'back13')
  el('next13').onclick=()=>{
   if(!edit)return go(n+1,'next13')
   if(el('predict').closest('.pAway'))document.querySelector('[data-jump11="1"]')?.click()
   const target=el('predict').hidden?el('execute'):el('predict').querySelector('button')
   target.focus({preventScroll:true});target.scrollIntoView({block:'center'})
   if(target===el('execute'))target.click()
  }
  if(el('jump13'))el('jump13').onclick=()=>go(labels.length-1,'next13')
  if(edit){
   root.querySelectorAll('[data-try13]').forEach(b=>b.onclick=()=>tryIt(+b.dataset.try13))
   if(el('input13')){
    const field=el('custom13')
    if(field.type==='range')field.oninput=()=>{el('input13').querySelector('output').value=field.value}
    el('input13').onsubmit=e=>{e.preventDefault();if(/^[a-zA-Z0-9 ]{1,15}$/.test(field.value))tryIt(2,field.value)}
   }
   tryIt(first && !el('predict').hidden ? 1 : 0)
   if(el('predict').hidden)el('next13').textContent='Run your version'
  }
 }
 function go(n,id){
  paint(n)
  ;(el(id)||el('next13')).focus({preventScroll:true})
  if(root.getBoundingClientRect().top<75||n===labels.length-1)root.scrollIntoView({block:'start'})
 }
 async function tryIt(which,input){
  cancel()
  const ticket=runID,term=which===2?input:which?l.change:l.old
  const src=which===2?l.example.slice(0,l.offset)+term+l.example.slice(l.offset+l.old.length):which?l.trial:l.example
  if(which!==2&&el('custom13')){el('custom13').value=term;el('custom13').oninput?.()}
  root.querySelectorAll('[data-try13]').forEach((b,i)=>b.setAttribute('aria-pressed',i===which))
  const section=el('effect13')
  section.innerHTML='<pre class="fragment13">'+snippet(src,l.offset,term)+'</pre><div class="flow13"><span>↓</span> Running example…</div><div id="demoView13"></div><div id="demoOut13"></div>'
  const host=el('demoView13')
  try{
   const job=executeLesson(host,l,src,which===1?l.practice:undefined)
   live.push(job)
   const result=await job.result
   if(ticket!==runID||result.canceled)return
   section.querySelector('.flow13').innerHTML='<span>↓</span> '+(l.view?'Live preview':'Output')
   const target=el('demoOut13')
   const existing=result.grid?gridHTML(result.grid):l.view?'':'<div class="display13"><pre>'+esc(result.output||'No printed output')+'</pre>'+visualResult(result.output)+'</div>'
   target.innerHTML=existing+'<p>'+esc(result.error||(which===2?'Only the highlighted input changed. Try predicting what happens with a different value.':which?l.changed||l.practice.hint||'Compare this result with the original. What did changing '+l.old+' to '+l.change+' affect?':l.because).replaceAll('~',''))+'</p>'
  }catch(e){if(ticket===runID)section.textContent='Open the editor to run this example. '+e.message}
 }
 paint(0)
 return {cancel,edited(){
  if(page>0&&page<labels.length-1)paint(0)
  if(page===labels.length-1)el('next13').textContent=ed.state.doc.toString()===l.example?'Make a prediction':'Run your version'
 },review(){go(1,'next13')},completed(){if(page===labels.length-1)el('next13').textContent='Run your version'}}
}

export function difference(actual,expected){
 const a=Array.from(String(actual)),b=Array.from(String(expected))
 let at=0
 while(at<a.length&&at<b.length&&a[at]===b[at])at++
 const describe=x=>x==null?'end of output':x===' '?'space':x==='\n'?'new line':x==='\t'?'tab':x
 const row=(all,k)=>'<div><span>'+k+'</span><code>'+esc((at>24?'…':'')+all.slice(Math.max(at-24,0),at).join(''))+'<mark>'+esc(describe(all[at]))+'</mark>'+esc(all.slice(at+1,at+25).join('')+(all.length>at+25?'…':''))+'</code></div>'
 const caseOnly=a[at]&&b[at]&&a[at].toLowerCase()===b[at].toLowerCase()
 return '<div class="diff13"><strong>'+(caseOnly?'Check the capital letter':'First difference at character '+(at+1))+'</strong>'+row(a,'Yours')+row(b,'Goal')+'</div>'
}
export function feedbackCoach({l,step,ed,res,code,spec,fallback,target}){
 const node=target||el('feedback'),error=String(res.error),expected=spec?.output
 const hello={Python:'print("Hello")',JavaScript:'console.log("Hello")',Ruby:'puts "Hello"',PHP:'echo "Hello";',Go:'fmt.Println("Hello")',Lua:'print("Hello")',Rust:'println!("Hello");'}
 let n=Number(error.match(/(?:\bline\s+|eval:|mission\.(?:php|lua):)(\d+)/i)?.[1])
 const name=error.match(/(?:name ['"\x60]|Unknown name |Undefined (?:constant|variable) ["$]?|undefined local variable or method \x60)(\w+)/i)?.[1]||error.match(/(?:ReferenceError:\s*)?(\w+) is not defined/)?.[1]
 const lines=code.split('\n')
 let tip=fallback,detail=''
 if(!code.trim())tip=hello[l.lang]&&l.start===''&&expected!=null?'Start with the output instruction. A different example is '+hello[l.lang]+'. Change the message to match your goal.':'Start with one instruction. Open the hint if you need a starting point.'
 else if(l.lang==='HTML' && error!=='The page did not pass the check yet.')tip=error
 else if(/offline (?:teaching subset|lab|simulation)/i.test(error)){
  tip=error
 }else if(step===1&&code===l.example){
  tip='The example is unchanged. Replace '+l.old+' with '+l.change+' on line '+(l.example.slice(0,l.offset).split('\n').length)+'.'
  n=l.example.slice(0,l.offset).split('\n').length
 }else if(error.startsWith('Encapsulation:')){
  tip=error.slice(15).trim()
  n=lines.findIndex(line=>line.includes(l.poly?.privateField)&&line.includes('int '))+1
 }else if(l.poly&&/\(-[0-9]+\)/.test(error)){
  tip=['deposit','refill'].includes(l.poly.method)?'Try a negative request. Adding it would lower the stored amount. Check the sign before changing anything.':'Try a negative request. Subtracting a negative amount adds credits. Check the sign before changing the field and return the unchanged value when rejecting the request.'
  n=lines.findIndex(line=>line.trim().startsWith('if '))+1
 }else if(name){
  const names=code.match(/\b[A-Za-z_]\w*/g)||[]
  if(spec?.fieldLab?.kind==="script")names.push("x")
  const candidate=names.find(k=>k!==name&&k.toLowerCase()===name.toLowerCase())
  tip=candidate?'Compare '+name+' with '+candidate+'. Capitalization changes the name.':'Is '+name+' a message or a variable? Put text inside quotes. Give a variable a value before you read it.'
  if(!n)n=lines.findIndex(line=>line.includes(name))+1
 }else if((spec?.rows||spec?.fieldLab||spec?.webTest)&&/\b(?:print|console\.log)\s*\(/.test(code)&&!/\breturn\b/.test(code)&&['Python','JavaScript','TypeScript'].includes(l.lang)){
  tip='Printing puts text on screen. This check calls your function and uses the value it sends back. Use return inside the function.'
  n=lines.findIndex(line=>/\b(?:print|console\.log)\s*\(/.test(line))+1
 }else if(/unterminated|EOL while scanning|bad token|unexpected end|unexpected EOF|unclosed|was never closed|incomplete input|invalid string/i.test(error)){
  tip='Check the end of the line. Close each quote, then each open bracket.'
  n=n||lines.length
 }else if(/moved/.test(error)&&l.lang==='Rust'){
  tip='Find where ownership changed. If both names need to read the same text, try borrowing with &.'
 }else if(/(out of range|IndexError|outside the collection)/i.test(error)){
  tip=l.lang==='Lua'?'Check the sequence length. The first entry is at position 1.':'Count from zero. For three entries the last valid position is 2.'
 }else if(/zero division|division by zero|divide by zero/i.test(error)){
  tip='Check the value after the division sign. Decide what should happen when it is zero before dividing.'
 }else if(spec?.rows&&res.output?.includes('× ')){
  const failed=res.output.split('\n').find(x=>x.startsWith('× '))
  if(failed)detail='<div class="case13">Start with this failing call<pre>'+esc(failed.slice(2))+'</pre></div>'
 }else if(expected!=null&&res.output!=null&&res.output!==String(expected)&&/expected|got |display|output/i.test(error)){
  detail=difference(res.output,expected)
  if(String(res.output).toLowerCase()===String(expected).toLowerCase())tip='The letters match. Change the highlighted letter to the same case as the goal.'
  else if(String(res.output).replace(/\s/g,'')===String(expected).replace(/\s/g,''))tip='Check spaces and line breaks. The highlighted position is where the spacing first changes.'
  else if(!res.output&&hello[l.lang])tip='The program finished without displaying anything. Use an output instruction such as '+hello[l.lang]+'.'
  else if(res.output===l.old&&step===1)tip='You are still displaying the original value. Look for '+l.old+' in the line that supplies the output.'
 }
 if(!n&&lines.length===1&&code&&!detail)n=1
 node.innerHTML=detail+'<div class="tip13">'+esc(String(tip||'Compare the instruction with the example.').replaceAll('~',''))+'</div>'
 if(n>0&&n<=lines.length){
  const line=ed.state.doc.line(n),start=name?line.text.indexOf(name):-1
  const from=line.from+Math.max(0,start),to=start<0?line.to:from+name.length
  selectFragment(ed,from,to,true)
  const btn=document.createElement('button')
  btn.className='link';btn.id='fix13';btn.textContent='Go to line '+n
  btn.onclick=()=>{ed.dispatch({selection:{anchor:from},scrollIntoView:true});ed.focus();ed.dom.scrollIntoView({block:'nearest'})}
  node.append(btn)
 }
 const extra=document.createElement('details')
 extra.className='engine13';extra.innerHTML='<summary>Runner message</summary><pre>'+esc(error)+'</pre>'
 if(target){
  if(error!==tip)node.append(extra)
  return
 }
 if(error.startsWith('Encapsulation:')||error===tip)return
 if(!detail&&error.length<135&&!/bad input/i.test(error))node.insertAdjacentHTML('afterbegin','<strong>'+esc(error)+'</strong>')
 else node.append(extra)
}
