// Replays run in disposable workers. A trace failure never changes a grade.
const urls=[]
const el=id=>document.getElementById(id)
function capture(source,lang,target,args){
 const l=lang==='JavaScript'?1:0
 urls[l]??=URL.createObjectURL(new Blob([l?'':PACK.sk,'\n;',PACK.stepper],{type:'text/javascript'}))
 return new Promise(resolve=>{
  const w=new Worker(urls[l])
  const timer=setTimeout(()=>finish({error:'The trace ran out of time. Try a smaller example.'}),4500)
  function finish(result){clearTimeout(timer);w.terminate();resolve(result)}
  w.onerror=e=>{e.preventDefault();finish({error:'This program cannot be replayed in the trace worker.'})}
  w.onmessage=e=>finish(e.data)
  w.postMessage({source,args,l,lesson:true,target})
 })
}
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function offerReplay(button,open,l,source,spec,res){
 const recorded=res.trace?.length
 const language=['Python','JavaScript'].includes(l.lang)&&!l.science&&!l.model&&!l.poly&&!l.view&&!l.toolbox
 const target=spec?.rows&&spec.expr||''
 const usable=!res.error&&language&&!spec?.probes&&!spec?.stdin&&!spec?.inputPrint&&!spec?.crewInput&&!spec?.flags&&!spec?.logCases&&!spec?.scoreChange&&(!target||/^[a-zA-Z_]\w*$/.test(target))
 const observations=res.grid?.values||res.output?.split('\n').filter(x=>/^[✓×]/.test(x))
 button.hidden=!(recorded||usable||observations?.length)
 button.textContent=recorded||usable?'▷ Replay execution':res.grid?'Inspect rows':'Inspect test runs'
 if(button.hidden){button.onclick=null;return}
 button.onclick=()=>{
  const inputs=target?spec.rows.slice(0,8).map(x=>x[0]):[[]]
  open('<section class="replay13"><div class="overline">'+esc(l.lang)+' · '+(recorded||usable?'Execution replay':'Result explorer')+'</div><h2>Follow the values</h2><div id="inputs13"></div><div id="frames13" aria-live="polite"></div></section>')
  const host=el('frames13'),switcher=el('inputs13')
  let serial=0
  async function view(n){
   const token=++serial
   host.textContent='Recording a fresh run…'
   let result
   if(recorded){
    const vars=new Map()
    result={frames:res.trace.map(([line,k,v])=>{vars.set(k,v);return {line,vars:[...vars],label:'After '+k+' changes'}}),printed:res.output}
   }else if(usable)result=await capture(source,l.lang,target,inputs[n])
   else result={frames:observations.slice(0,50).map((row,i)=>({label:(res.grid?'Row ':'Test ')+(i+1),vars:res.grid?row.map((v,k)=>[res.grid.columns[k],v===null?'NULL':v]):[['Observed',row]]}))}
   if(!host.isConnected||token!==serial)return
   const {frames=[],answer,error,printed,clipped}=result
   if(printed||answer!==undefined)frames.push({label:'End of run',vars:[...(answer!==undefined?[['Returned',answer]]:[]),...(printed?[['Printed',printed]]:[])]})
   if(!frames.length){host.textContent=error||'No variable changes were recorded. Try a function call or display a result.';return}
   let i=0
   const lines=source.split('\n')
   function paint(){
    const f=frames[i],before=new Map(frames[i-1]?.vars||[])
    const snippet=f.line?lines.map((x,j)=>Math.abs(j+1-f.line)>2?'':'<span class="'+(f.line===j+1?'now13':'')+'">'+(j+1)+'  '+esc(x)+'</span>').join(''):''
    host.innerHTML='<div class="move13"><button class="subtle" id="prev13r" '+(i?'':'disabled')+'>Back</button><b>'+(i+1)+' / '+frames.length+'</b><button id="next13r" class="primary">'+(i===frames.length-1?'Replay':'Next')+'</button></div><input type="range" aria-label="Replay step" min="0" max="'+(frames.length-1)+'" value="'+i+'"><p>'+esc(f.label||'Before line '+f.line)+'</p>'+
    (snippet?'<pre>'+snippet+'</pre>':'')+
    (f.vars.length?'<dl>'+f.vars.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd class="'+(before.get(k)!==v?'changed13':'')+'">'+esc(v)+'</dd>').join('')+'</dl>':'<p>No local values yet.</p>')+
    (f.printed?'<pre>'+esc(f.printed)+'</pre>':'')+
    (error?'<p>Replay stopped · '+esc(error)+'</p>':'')+
    (clipped?'<p>Showing the first 160 steps and the final result.</p>':'')
    el('prev13r').onclick=()=>{i=Math.max(i-1,0);paint()}
    el('next13r').onclick=()=>{i=(i+1)%frames.length;paint()}
    host.querySelector('input').onchange=e=>{i=Number(e.target.value);paint()}
   }
   paint()
  }
  if(usable&&target){
   switcher.innerHTML='<select aria-label="Choose a test input">'+inputs.map((args,i)=>'<option value="'+i+'">'+esc(target+'('+args.map(x=>JSON.stringify(x)).join(', ')+')')+'</option>').join('')+'</select>'
   switcher.firstChild.onchange=e=>view(Number(e.target.value))
  }
  view(0)
 }
}

