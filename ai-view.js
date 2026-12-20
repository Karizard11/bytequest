const $=id=>document.getElementById(id)
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
export function showLive(t,src){
 const target=$('live27')
 if(!target)return
 // A prediction is a committed answer. Live feedback would reveal the
 // correct value while typing and bypass first-attempt scoring.
 if(t.file==="Prediction.txt"){target.replaceChildren();return}
 const data=t.evaluate(src)
 const rows=data.bars.map(([name,fraction,value])=>`<div class="stat27"><span>${esc(name)}</span><i><i style="width:${Math.min(100,Math.max(0,fraction*100))}%"></i></i><b>${esc(value)}</b></div>`).join('')
 const [route,time,status,button]=data.kiosk||[]
 const display=data.kiosk?`<div class="screen27"><small>FERRY · MOCKUP</small><h3>${esc(route)}</h3><strong>${esc(time)}</strong><div>${esc(status)}</div><b>${esc(button)}</b></div>`:`<div class="label27 ${data.sign?'sign27':''}">${esc(data.preview)}</div>`
 target.innerHTML=`<div class="badge27">${data.kiosk?'Kiosk preview':data.model?'Model predictions':'Live preview'} <span>${data.ok?'✓ Ready to check':'Work in progress'}</span></div>${display}${rows}`
}
export function labControls(t,get,write,locked){
 const bar=$('tune27')
 if(!bar)return
 const btn=(text,change)=>{
  const b=document.createElement('button');b.type='button';b.className='subtle';b.textContent=text
  b.onclick=()=>{if(!locked())write(change(get()))}
  bar.append(b)
 }
 if(t.buttons)t.buttons.forEach(x=>btn('Candidate '+x,()=>x))
 if(t.order)for(let i=1;i<=3;i++)btn('↑ Line '+(i+1),s=>{
  const lines=s.split('\n')
  if(lines.length<=i)return s
  ;[lines[i-1],lines[i]]=[lines[i],lines[i-1]]
  return lines.join('\n')
 })
 if(t.adjust)for(const label of t.adjust)for(const delta of [-1,1])btn(label+(delta>0?' +':' −'),s=>{
  const rx=new RegExp('^'+label+':.*$','im')
  return s.replace(rx,x=>label+': '+((Number(x.split(':')[1])||0)+delta))
 })
 showLive(t,get())
}
