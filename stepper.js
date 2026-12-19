import {runC} from './clab'

// Only authored snippets use this local trace. Learner submissions run in a worker.
export function addStepper(box,code) {
  box.querySelector('.stepper')?.remove()
  const result=runC(code,'C#'), rows=result.trace
  if(!rows?.length)return
  const lines=code.split('\n')
  const pre=box.querySelector('pre')
  const nav=document.createElement('section')
  nav.className='stepper'
  nav.innerHTML='<div><button class="subtle" aria-label="Previous change">‹</button><output aria-live="polite"></output><button class="subtle">Step ›</button></div><div class="values11"></div><small></small>'
  pre.after(nav)
  const [back,next]=nav.querySelectorAll('button')
  let step=-1
  function paint(n){
    step=n
    const [line,k,val]=rows[n]||[]
    pre.replaceChildren()
    lines.forEach((s,i)=>{
      const part=document.createElement(i===line-1?'mark':'span')
      part.textContent=s
      pre.append(part,i+1===lines.length?'':'\n')
    })
    back.disabled=n<0
    const last=n===rows.length-1
    next.textContent=last?'Replay':'Step ›'
    const label=k==='output'?'Print':k==='condition'?'Test':k==='parsed'?'Conversion':k
    nav.querySelector('output').textContent=n<0?'Follow the values':(n+1)+' / '+rows.length+' · '+label+' → '+val
    const cells=nav.querySelector('.values11')
    cells.replaceChildren()
    const data=rows.find(r=>r[1]==='data')
    if(data){
      const values=JSON.parse(data[2])
      const index=rows.slice(0,n+1).reverse().find(r=>r[1]==='i'||r[1]==='last')
      for(const [i,x] of values.entries()){
        const cell=document.createElement('span')
        cell.textContent='['+i+']  '+x
        if(index&&Number(index[2])===i)cell.className='active'
        cells.append(cell)
      }
      cells.append('Length = '+values.length)
    }
    const printed=rows.slice(0,n+1).filter(r=>r[1]==='output').map(r=>JSON.parse(r[2]))
    nav.querySelector('small').textContent=n<0?'Step through the highlighted lines.':last&&result.error?result.error:'Screen  ·  '+(printed.join(' → ')||'No output')+(last?'  ·  End':'')
  }
  back.onclick=()=>paint(step-1)
  next.onclick=()=>paint(step===rows.length-1?-1:step+1)
  paint(-1)
}
