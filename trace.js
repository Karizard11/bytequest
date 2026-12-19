const $=k=>document.getElementById(k)
const urls=[]
const messages=[
 [/^def\b|^function\b/,'Save these instructions under a function name. The scanner supplies the arguments when it calls the function.'],
 [/^return\b/,'Evaluate the expression after return. Its value goes back to the scanner and this call ends.'],
 [/^(if|elif)\b/,'Check the condition. If it is true, enter this branch. Otherwise, skip it and follow the next path.'],
 [/^for\b/,'This loop visits items or counts through positions. Follow the loop variable to see which item is being processed.'],
 [/^while\b/,'Check the condition before each pass. Something in the loop needs to move it toward false.'],
 [/^break\b/,'Leave the current loop now. The next instruction comes after the loop.'],
 [/^continue\b/,'Skip the rest of this pass and move to the next one.'],
 [/\.(push|append)\(/,'Add an item to the end. Watch the collection grow when you advance.'],
 [/\+=/,'Combine the current value with the expression on the right. Store the result under the same name.'],
 [/-=/,'Subtract the expression on the right from the current value. Store the new value.'],
 [/^(print\(|console\.log\()/,'Show a message in the output. A printed value does not automatically go back to the caller.'],
 [/^[\w$ ]+\s*=(?!=)/,'Evaluate the expression on the right, then store the result under the name on the left.']
]
function describe(code,frame,prev,next){
 const now=new Map(frame.vars),after=new Map(next?.vars||[])
 const read=k=>now.get(k)??(/^\d+$/.test(k)?k:undefined)
 const update=code.trim().match(/^([\w$]+)\s*([+-])=\s*([\w$]+)\s*;?$/)
 if(update){
  const [,k,op,right]=update
  const a=read(k),b=read(right),sum=after.get(k)
  if([a,b,sum].every(s=>/^-?\d+(\.\d+)?$/.test(s))&&(+a+(op==='+'?+b:-b))===+sum)
   return k+' currently holds '+a+'. Calculate '+a+' '+op+' '+b+' = '+sum+', then store '+sum+' back in '+k+'.'
 }
 const change=code.trim().match(/^(?:let |const |var )?([\w$]+)\s*=(?!=)/)
 if(change&&after.has(change[1])&&after.get(change[1]).length<55)
  return 'Work out the right side first. This stores '+after.get(change[1])+' in '+change[1]+' for use later in the call.'
 const returned=code.trim().match(/^return\s+([\w$]+)\s*;?$/)
 if(returned&&now.has(returned[1]))return returned[1]+' holds '+now.get(returned[1])+'. Return that value to the caller and end this function.'
 const item=code.trim().match(/^for\s+([\w$]+)\s+in\s+/)
 if(item&&now.has(item[1])&&prev)return 'The next item is '+now.get(item[1])+'. Inside this pass through the loop, '+item[1]+' refers to that item.'

 return messages.find(([re])=>re.test(code.trim()))?.[1]||'Follow the highlighted statement. Advance once to see what changes.'
}
export function trace({source,l,x,esc,icon,open,repr,caption}){
 const modal=$('modal')
 let worker,deadline,playing,keys,closed=false
 const finish=()=>{worker?.terminate();clearTimeout(deadline)}
 const dispose=()=>{closed=true;clearInterval(playing);finish();modal.removeEventListener('close',dispose);modal.classList.remove('traceWide');if(keys)modal.removeEventListener('keydown',keys)}
 open(`<div class="traceWait"><h2>Recording the call…</h2><p>The scanner is running just this crate.</p></div>`)
 modal.classList.add('traceWide')
 modal.addEventListener('close',dispose,{once:true})
 const program=source.split('\n')
 function draw({frames=[],error='',answer,printed,clipped}){
  finish()
  if(closed||!modal.open)return
  const target=repr(x.want,l)
  const lines=frames.filter(f=>Number.isInteger(f.line)&&f.line>0&&f.line<=program.length&&Array.isArray(f.vars))
  const end=lines.length
  const ok=!error&&target===answer
  const call='sortCargo('+x.args.map(a=>repr(a,l)).join(', ')+')'
  const visited=new Set(lines.map(a=>a.line))
  open(`<section class="tracePanel">
   <div class="overline">${icon('scan-search')} Code steps · ${l?'JavaScript':'Python'} · ${esc(caption)}</div>
   <h2>Inside the scanner</h2>
   <div class="traceCall"><code>${esc(call)}</code><span>Target &nbsp; <b>${esc(target)}</b></span></div>
   <div class="traceLayout">
    <div class="traceSource"><div class="traceLabel">${icon('code-2')} Your program</div><div class="traceRows">${program.map((s,i)=>`<button data-at="${i+1}" ${visited.has(i+1)?'':'disabled'} title="Jump to the next visit"><small>${i+1}</small><code>${esc(s)||' '}</code></button>`).join('')}</div></div>
    <div class="traceWatch"><div class="traceLabel">${icon('eye')} Live values</div><div id="tVars"></div></div>
   </div>
   <div class="traceNote" aria-live="polite" id="tNote"></div>
   <div class="traceTrack"><span id="tCounter"></span><input aria-label="Execution step" id="tRange" type="range" min="0" max="${end}" step="1" value="0" ${end?'':'disabled'}></div>
   <div class="tButtons"><button class="subtle" id="tPrev">${icon('chevron-left')} Back</button><button class="link" id="tPlay">${icon('play-circle')} Play</button><div class="stretch"></div><button class="primary" id="tNext"></button></div>
   <p class="tHelp">Use ← and → to move through the recording. Select a line to jump to its next visit. Changes are highlighted in green. This separate run does not award XP.${clipped?' Only the first 160 steps are shown.':''}</p>
   ${printed?'<details><summary>Printed output</summary><pre>'+esc(printed)+'</pre></details>':''}
   </section>`)
  let current=0
  function pause(){clearInterval(playing);playing=null;$('tPlay').innerHTML=icon('play-circle')+' Play'}
  function view(k){
   current=k
   const f=lines[k],prev=lines[k-1],previous=new Map(prev?.vars||[])
   const last=k===end
   const vars=(f||prev)?.vars||[]
   const hit=document.querySelector('.traceRows .hit')
   hit?.classList.remove('hit')
   if(f){
    const row=document.querySelector('[data-at="'+f.line+'"]')
    row.classList.add('hit')
    const list=row.parentElement
    if(row.offsetTop<list.scrollTop||row.offsetTop+row.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=row.offsetTop-list.clientHeight/3
   }
   $('tVars').innerHTML=vars.map(([name,v])=>{
    const changed=!last&&previous.get(name)!==v
    const old=changed&&previous.has(name)?'<del>'+esc(previous.get(name))+'</del><span> → </span>':''
    return '<div class="'+(changed?'tNew':'')+'"><code>'+esc(name)+'</code><b>'+old+esc(v)+'</b></div>'
   }).join('')||'<p>No local values yet.</p>'
   $('tNote').className='traceNote '+(last?ok?'tOK':'tBad':'')
   $('tNote').innerHTML=last?'<strong>'+(error?'Stopped':ok?'Target reached':'Check the return')+'</strong> '+(error?esc(error):'Your function returned <code>'+esc(answer)+'</code>. '+esc(x.why))+(clipped?' The middle of this run was skipped.':''):'<strong>Line '+f.line+'</strong> '+esc(describe(program[f.line-1],f,prev,lines[k+1]))
   $('tCounter').textContent='Step '+(k+1)+' / '+(end+1)
   $('tRange').value=k
   $('tPrev').disabled=k===0
   $('tPlay').disabled=!end
   $('tNext').innerHTML=last?'Back to editor '+icon('check'):(k===end-1?'See result':'Next step')+' '+icon('step-forward')
   if(last)pause()
  }
  $('tPrev').onclick=()=>{pause();view(Math.max(0,current-1))}
  $('tNext').onclick=()=>{pause();if(current===end)modal.close();else view(current+1)}
  $('tRange').oninput=e=>{pause();view(+e.target.value)}
  $('tPlay').onclick=()=>{
   if(playing)return pause()
   if(current===end)view(0)
   $('tPlay').innerHTML=icon('square')+' Pause'
   playing=setInterval(()=>{if(closed||!modal.open)return dispose();view(current+1)},1300)
  }
  document.querySelectorAll('[data-at]:enabled').forEach(b=>b.onclick=()=>{
   pause()
   const pos=lines.findIndex((a,j)=>a.line===+b.dataset.at&&j>current)
   view(pos<0?lines.findIndex(a=>a.line===+b.dataset.at):pos)
  })
  keys=e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return
   e.preventDefault();pause()
   view(Math.max(0,Math.min(end,current+(e.key==='ArrowLeft'?-1:1))))
  }
  modal.addEventListener('keydown',keys)
  view(0)
 }
 try{
  if(!source.trim()||source.length>16000){draw({error:'Use between 1 and 16,000 characters.'});return dispose}
  urls[l]??=URL.createObjectURL(new Blob([l?'':PACK.sk,'\n;',PACK.stepper],{type:'text/javascript'}))
  worker=new Worker(urls[l])
  worker.onmessage=e=>draw(e.data)
  worker.onerror=e=>draw({error:e.message||'This program could not be traced.'})
  deadline=setTimeout(()=>draw({error:'Tracing took too long. Check that each loop can end.'}),5500)
  worker.postMessage({source,l,args:x.args})
 }catch(e){draw({error:String(e)})}
 return dispose
}
