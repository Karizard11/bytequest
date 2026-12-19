
import {editor} from './editor'
import {executeLesson} from './runner'
import {chars,step} from './tides'
const $=id=>document.getElementById(id)
export function autopilot({v,id,open,refresh,map,current,load}){
 let ed,job,lang,serial=0
 const modal=$('modal')
 const clean=()=>{
  serial++;job?.cancel();job=null;ed?.destroy();ed=null
  modal.removeEventListener('close',clean)
 }
 function start(){
  clean()
  open(`<div id="pilot20"><div class="overline">Reef Rally · Autopilot</div><h2>Write a sailing program</h2>
  <p>Print a route using N for north, E for east, S for south, W for west and a dot to wait. Spaces and line breaks are ignored. You can use loops to repeat a pattern.</p>
  <div class="wTools"><button class="subtle" id="py20">Python</button><button class="subtle" id="js20">JavaScript</button><span class="stretch"></span><span id="pilotPos20"></span></div>
  <div id="pilotCode20"></div>
  <div class="wTools"><button class="primary" id="compile20">Test output</button><button class="subtle" id="apply20" disabled>Load route</button><button class="subtle" id="cancel20">Back</button></div>
  <p id="pilotResult20" role="status"></p><p>Test up to 64 commands from your current position. Loading replaces the queue. Press Step to debug or Run to sail.</p></div>`)
  modal.addEventListener('close',clean,{once:true})
  let queue=''
  const out=$('pilotResult20'),apply=$('apply20'),run=$('compile20')
  const reset=()=>{job?.cancel();job=null;serial++;apply.disabled=true;run.disabled=false;out.textContent=''}
  async function test(){
   reset()
   const seq=serial
   run.disabled=true;out.textContent='Testing…'
   job=executeLesson(document.createElement('div'),{lang},ed.state.doc.toString(),{})
   const result=await job.result
   if(seq!==serial||!out.isConnected||!modal.open)return
   job=null;run.disabled=false
   if(result.error){out.textContent=result.error;return}
   const text=result.output.replace(/\s/g,'').toUpperCase()
   if(!/^[NESW.]{1,64}$/.test(text)){out.textContent='Print 1–64 directions using only N E S W or a dot. Received '+(text.slice(0,75)||'no output')+'.';return}
   let state=current()
   queue=Array.from(text,ch=>'NESW.'.indexOf(ch)).join('')
   const label=text+' · '+Array.from(queue,d=>chars[d]).join(' ')
   for(let j=0;j<queue.length;j++){
    const next=step(map,state,+queue[j])
    if(next.error){out.textContent=label+'\nBlocked at command '+(j+1)+'. '+next.error;return}
    state=next
    if(next.win){
     if(j+1!==queue.length){out.textContent=label+'\nYou dock at command '+(j+1)+'. Remove the remaining moves.';return}
     break
    }
   }
   out.textContent=label+'\n'+(state.win?'This course reaches the dock with all three crystals.':'Clear passage for '+text.length+' moves. Load the route to sail.')
   apply.disabled=false
  }
  function switchTo(py){
   reset();ed?.destroy()
   lang=py?'Python':'JavaScript'
   const k='pilot20_'+id+(py?'py':'js')
   const initial=py?'# Print one letter for each move\nfor turn in range(2):\n    print("E")':'// Print one letter for each move\nfor (let turn = 0; turn < 2; turn++) {\n  console.log("E");\n}'
   $('py20').classList.toggle('primary',py);$('js20').classList.toggle('primary',!py)
   $('pilotPos20').textContent='Ln 1'
   ed=editor(lang,v.drafts[k]??initial,src=>{reset();if(src.length<=16000){v.drafts[k]=src;refresh()}},test,$('pilotCode20'),$('pilotPos20'))
   ed.focus()
  }
  $('py20').onclick=()=>switchTo(true);$('js20').onclick=()=>switchTo(false)
  run.onclick=test
  $('cancel20').onclick=()=>modal.close()
  apply.onclick=()=>{load(queue);modal.close()}
  switchTo(!v.drafts['pilot20_'+id+'js']||!!v.drafts['pilot20_'+id+'py'])
 }
 return {start,clean}
}

