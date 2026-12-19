import * as T from 'three'
import {scienceJob} from './science/controller'
const geometry=([kind,r,h,n,m])=>{
 switch(kind){
 case 'tile':return new T.PlaneGeometry(r,r).rotateX(-Math.PI/2)
 case 'box':return new T.BoxGeometry(r,r,r)
 case 'ball':return new T.SphereGeometry(r,n,12)
 case 'tube':return new T.CylinderGeometry(r,r,h,n)
 case 'cone':return new T.ConeGeometry(r,h,n)
 case 'ring':return new T.TorusGeometry(r,m,10,n).rotateX(-Math.PI/2)
 }
}
const E=id=>document.createElement(id)
function display(host,items){
 let yaw=.53,pitch=.39,zoom=1,wire=false
 const shell=E('div'),canvas=E('canvas'),tools=E('div')
 shell.className='modelScene'
 canvas.setAttribute('aria-label','3D model. Drag to orbit or use arrow keys. Use plus and minus to zoom.')
 canvas.tabIndex=0
 tools.className='sceneTools'
 shell.append(canvas,tools);host.replaceChildren(shell)
 const triangles=[],bounds=new T.Box3().expandByPoint(new T.Vector3())
 for(const obj of items){
  const [,,,,,x,y,z,sx,sy,sz,rx,ry,color]=obj
  const geo=geometry(obj)
  geo.scale(sx,sy,sz).rotateX(rx*Math.PI/180).rotateY(ry*Math.PI/180).translate(x,y,z)
  const coords=geo.getAttribute('position'),indices=geo.getIndex()
  const vertex=i=>new T.Vector3().fromBufferAttribute(coords,indices.getX(i))
  const tint=new T.Color(color).convertLinearToSRGB()
  for(let j=0;j<indices.count;j+=3){
   const a=vertex(j),b=vertex(j+1),c=vertex(j+2)
   bounds.expandByPoint(a).expandByPoint(b).expandByPoint(c)
   const normal=T.Triangle.getNormal(a,b,c,new T.Vector3())
   const light=.47+.47*Math.abs(normal.dot(new T.Vector3(-.3,.88,.36)))
   const rgb=tint.clone().multiplyScalar(light)
   triangles.push({points:[a,b,c],rgb:rgb.toArray().map(x=>Math.round(255*x))})
  }
  geo.dispose()
 }
 const radius=Math.max(1.1,bounds.getSize(new T.Vector3()).length()*.5)
 const mid=bounds.getCenter(new T.Vector3())
 const ctx=canvas.getContext('2d')
 function draw(){
  if(!shell.isConnected)return
  const d=Math.min(2,window.devicePixelRatio||1,Math.sqrt(2100000/Math.max(1,canvas.clientWidth*canvas.clientHeight))),w=canvas.width=Math.max(1,Math.round(canvas.clientWidth*d)),h=canvas.height=Math.max(1,Math.round(canvas.clientHeight*d))
  const scale=Math.min(w,h)*.455*zoom/radius
  function project(q){
   const x=q.x-mid.x,y=q.y-mid.y,z=q.z-mid.z
   const a=x*Math.cos(yaw)-z*Math.sin(yaw),b=x*Math.sin(yaw)+z*Math.cos(yaw)
   return [w/2+a*scale,h*.48+(b*Math.sin(pitch)-y*Math.cos(pitch))*scale,b*Math.cos(pitch)+y*Math.sin(pitch)]
  }
  const line=(a,b,col)=>{
   ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(...project(a));ctx.lineTo(...project(b));ctx.stroke()
  }
  const floor=bounds.min.y-.03
  for(let i=-10;i<=10;i++){
   const k=radius/3
   line(new T.Vector3(i*k,floor,-10*k),new T.Vector3(i*k,floor,10*k),i===0?'#5085b4':'#283453')
   line(new T.Vector3(-10*k,floor,i*k),new T.Vector3(10*k,floor,i*k),i===0?'#c36478':'#283453')
  }
  line(new T.Vector3(0,floor,0),new T.Vector3(0,floor+radius,0),'#5eb590')
  // Orthographic software depth buffer for intersecting faces, even without WebGL.
  const image=ctx.getImageData(0,0,w,h),pixels=image.data
  const depths=new Float32Array(w*h).fill(-Infinity)
  for(const tri of triangles){
   const [[x0,y0,z0],[x1,y1,z1],[x2,y2,z2]]=tri.points.map(project)
   const det=(x1-x0)*(y2-y0)-(y1-y0)*(x2-x0)
   if(Math.abs(det)<.0001)continue
   const ax=Math.max(0,Math.floor(Math.min(x0,x1,x2))),bx=Math.min(w-1,Math.ceil(Math.max(x0,x1,x2)))
   const ay=Math.max(0,Math.floor(Math.min(y0,y1,y2))),by=Math.min(h-1,Math.ceil(Math.max(y0,y1,y2)))
   const edge=.65*d/Math.abs(det)
   const ea=edge*Math.hypot(x2-x0,y2-y0),eb=edge*Math.hypot(x1-x0,y1-y0),ec=edge*Math.hypot(x1-x2,y1-y2)
   for(let y=ay;y<=by;y++)for(let x=ax;x<=bx;x++){
    const u=((x+.5-x0)*(y2-y0)-(y+.5-y0)*(x2-x0))/det
    const v=((y+.5-y0)*(x1-x0)-(x+.5-x0)*(y1-y0))/det
    if(u<0||v<0||u+v>1)continue
    const z=z0+(z1-z0)*u+(z2-z0)*v,k=y*w+x
    if(z<=depths[k])continue
    depths[k]=z
    const dark=wire&&(u<ea||v<eb||1-u-v<ec)
    pixels[k*4]=dark?11:tri.rgb[0];pixels[k*4+1]=dark?17:tri.rgb[1]
    pixels[k*4+2]=dark?38:tri.rgb[2];pixels[k*4+3]=255
   }
  }
  ctx.putImageData(image,0,0)
  ctx.font='bold '+Math.round(12*d)+'px monospace';ctx.fillStyle='#e8edff'
  ctx.fillText(items.length+' mesh'+(items.length===1?'':'es')+' · '+triangles.length+' triangles',12*d,22*d)
 }
 function button(label,doit){
  const b=E('button');b.textContent=label;tools.append(b);b.onclick=()=>{doit(b);draw()}
 }
 button('Wireframe',b=>{wire=!wire;b.setAttribute('aria-pressed',wire)})
 button('Reset view',()=>{yaw=.53;pitch=.39;zoom=1})
 button('Expand',b=>{b.textContent=shell.classList.toggle('modelLarge')?'Close':'Expand'})
 let drag
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*.012;pitch=Math.max(-1.5,Math.min(1.5,drag[3]+(e.clientY-drag[1])*.01));draw()}}
 canvas.onlostpointercapture=()=>drag=null
 const magnify=n=>zoom=Math.min(3,Math.max(.35,zoom*n))
 canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.001));draw()}
 canvas.onkeydown=e=>{const action={ArrowLeft:()=>yaw-=.15,ArrowRight:()=>yaw+=.15,ArrowUp:()=>pitch+=.15,ArrowDown:()=>pitch-=.15,'+':()=>magnify(1.15),'-':()=>magnify(.86)}[e.key];if(action){e.preventDefault();action();draw()}}
 const obs=new ResizeObserver(draw);obs.observe(canvas);draw()
 return ()=>obs.disconnect()
}
let uri
function threeJob(code,frames){
 uri??=URL.createObjectURL(new Blob([PACK.three],{type:'text/javascript'}))
 const worker=new Worker(uri)
 let finish
 const result=new Promise(r=>{
  const timer=setTimeout(()=>finish({error:'Preview timed out. Check your loops.'}),5500)
  finish=data=>{clearTimeout(timer);worker.terminate();r(data)}
  worker.onmessage=e=>finish(e.data);worker.onerror=e=>finish({error:e.message})
  worker.postMessage({code,frames})
 })
 return {result,cancel:()=>finish({canceled:true})}
}
const fields=['shape','radius or size','height','segments','tube radius','horizontal position','vertical position','depth position','width scale','height scale','depth scale','tilt','heading','color']
export function modelJob(host,l,code,spec){
 host.replaceChildren()
 const job=l.science?scienceJob(l,code,spec):threeJob(code,spec?.frames)
 let clear,cancelled=false
 const result=job.result.then(data=>{
  if(data.error||data.canceled||cancelled)return data
  const scenes=spec?.frames?data.frames:[data.scene]
  if(!Array.isArray(scenes)||scenes.length!==(spec?.frames?.length||1))return {error:"Build a complete scene for each frame."}
  for(const shapes of scenes){
   if(!Array.isArray(shapes)||!shapes.length||shapes.length>50)return {error:'Add at least one mesh, up to 50 per scene.'}
   for(const obj of shapes)if(!Array.isArray(obj)||obj.length!==14||!obj.slice(1).every(Number.isFinite)||obj[3]<3||obj[3]>64||!Number.isInteger(obj[3]))return {error:'Check the dimensions and use 3 to 64 segments.'}
  }
  if(spec?.frames){
   const label=E('label'),slider=E('input'),caption=E('span'),pane=E('div')
   slider.type='range';slider.min=1;slider.max=scenes.length;slider.value=1
   slider.setAttribute('aria-label','Inspect frame')
   label.className='fieldStep'
   label.append(caption,slider);host.append(label,pane)
   slider.oninput=()=>{
    clear?.()
    const n=slider.valueAsNumber-1
    caption.textContent='Frame '+(n+1)+' · '+JSON.stringify(spec.frames[n])
    clear=display(pane,scenes[n])
   }
   slider.oninput()
  }else clear=display(host,scenes[0])
  if(!spec)return {}
  for(const [n,shapes] of scenes.entries()){
  const prefix=spec.frames?'Frame '+(n+1)+' · ':''
  const target=(spec.models?.[n]||spec.model).slice()
  if(shapes.length!==target.length)return {error:prefix+'Expected '+target.length+' meshes and found '+shapes.length+'.'}
  for(const s of shapes){
   const test=t=>s.findIndex((x,i)=>i?Math.abs(x-t[i])>0.0001:x!==t[i])
   const j=target.findIndex(t=>test(t)===-1)
   if(j===-1){const t=target.find(t=>t[0]===s[0])||target[0],k=test(t);return {error:prefix+'Check '+fields[k]+'. Expected '+t[k]+', got '+s[k]+'.'}}
   target.splice(j,1)
  }
  }
  return {}
 })
 return {result,cancel(){cancelled=true;clear?.();job.cancel()}}
}
