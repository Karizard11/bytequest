import {samples,phase,sites,enabled,output,weather} from './bay-state'
// Orthographic triangle rasterizer. Static scenery and depth are cached between camera moves.
const tau=Math.PI*2, colors=['#ff7754','#4b8df2','#f0a733','#20bdb3','#ed5582','#497bea','#9472ef','#23bcd3','#f7a544','#be66d7']
const coats=['#ff5c34','#26c1fa','#fee055','#da64ff'],clay='#ba7250',white='#fff1cf',dark='#274061',wood='#9a5a3e',water='#30b8cb',grass='#8acb5c'
const shade=(c,k)=>Math.max(0,Math.min(255,c*k))|0
export function drawBay({root,s,masts=[],save,onSelect,onPlace,changed,active,night,build,cam}){
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),pins=[...root.querySelectorAll('[data-pin]')]
 const keys=new Set(),events=[],on=(e,k,h)=>{e.addEventListener(k,h);events.push(()=>e.removeEventListener(k,h))}
 let W,H,image,pixels,zbuf,back,depth,scale,cx,cy,co,si,tilt,up,light,dirty=true,last=0,frame,target,drag,clock=0,walking=false,age=0
 const paint=new Map()
 function rgb(c,k){
  let key=c+':'+k
  if(!paint.has(key)){
   let n=parseInt(c.slice(1),16),m=c==='#ffea78'?1:k
   paint.set(key,(255<<24)|(shade(n&255,m*(night?1.04:1))<<16)|(shade(n>>8&255,m*(night?.61:1))<<8)|shade(n>>16,m*(night?.45:1)))
  }
  return paint.get(key)
 }
 const at=(x,y,z)=>[cx+(x*co-y*si)*scale,cy+((x*si+y*co)*tilt-z*up)*scale,(x*si+y*co)*up+z*tilt]
 function tri(a,b,c,color){
  const dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1],det=dx*ey-ex*dy
  if(Math.abs(det)<.035)return
  const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0]))),x1=Math.min(W-1,Math.floor(Math.max(a[0],b[0],c[0]))),y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1]))),y1=Math.min(H-1,Math.floor(Math.max(a[1],b[1],c[1])))
  if(x1<x0||y1<y0)return
  const du=ey/det,dv=-dy/det,dz=du*(b[2]-a[2])+dv*(c[2]-a[2])
  for(let y=y0;y<=y1;y++){
   let u=((x0-a[0])*ey-(y-a[1])*ex)/det,v=((y-a[1])*dx-(x0-a[0])*dy)/det,z=a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]),p=y*W+x0
   for(let x=x0;x<=x1;x++,p++,u+=du,v+=dv,z+=dz)if(u>=-.0001&&v>=-.0001&&u+v<=1.0001&&z>=zbuf[p]){
    pixels[p]=color;zbuf[p]=z
   }
  }
 }
 function quad(a,b,c,d,color){tri(a,b,c,color);tri(c,d,a,color)}
 function box(x,y,z,w,d,h,c){
  let a=at(x-w/2,y-d/2,z+h),b=at(x+w/2,y-d/2,z+h),e=at(x+w/2,y+d/2,z+h),f=at(x-w/2,y+d/2,z+h)
  quad(a,b,e,f,rgb(c,1.04))
  if(h<=0)return
  const wall=(p,q,k)=>quad(p,q,[q[0],q[1]+h*scale*up,q[2]-h*tilt],[p[0],p[1]+h*scale*up,p[2]-h*tilt],rgb(c,k))
  if(co>0)wall(e,f,.86);else wall(a,b,.67)
  if(si>0)wall(b,e,.69);else wall(f,a,.96)
 }
 function cone(x,y,z,r,h,c,n=7,r2=0){
  let center=at(x,y,z+h),a=at(x+r,y,z),u=at(x+r2,y,z+h)
  for(let i=1;i<=n;i++){
   const f=i*tau/n,dx=Math.cos(f),dy=Math.sin(f),b=at(x+dx*r,y+dy*r,z),v=at(x+dx*r2,y+dy*r2,z+h)
   quad(a,b,v,u,rgb(c,Math.round((.91-.17*dx+.08*dy)*20)/20))
   if(r2)tri(center,u,v,rgb(c,1.07))
   u=v;a=b
  }
 }
 function tree(x,y,z,h,c){
  cone(x+.12,y+.04,z+.015,h*.27,.01,'#579c56',7,h*.27)
  box(x,y,z,.15,.15,h*.56,wood)
  cone(x,y,z+h*.22,h*.32,h*.68,c);cone(x,y,z+h*.52,h*.24,h*.54,c)
 }
 function cottage(x,y,z,c){
  box(x,y,z,1.7,1.32,.81,white)
  for(let i=0;i<5;i++)box(x,y,z+.81+i*.14,1.98,1.66-i*.32,.15,c)
  box(x+.47,y-.12,z+1.22,.27,.27,.61,clay)
  box(x,y+.68,z,.4,.06,.66,wood)
  for(let d of [-.5,.5])box(x+d,y+.67,z+.29,.3,.04,.27,light)
 }
 function site(x,y,i,factor=1){
  const lvl=s.levels[i],c=colors[i],z=.13
  box(x+.14,y+.09,0,2.49,2,.03,'#649f59')
  box(x,y,.025,2.42,1.99,.1,lvl?'#c9c8ad':'#e7bf85')
  if(masts[i]){
   const height=1.25+masts[i]*.32
   box(x-.95,y+.76,z,.12,.12,height,dark)
   for(let b=0;b<masts[i];b++)box(x-.95,y+.76,z+1.06+b*.32,.27,.27,.2,b===2?"#ffea78":"#52fdeb")
   box(x-.69,y+.76,z+height-.23,.45,.08,.2,masts[i]===3?"#ffea78":c)
  }
  if(!lvl){
   for(let j of [-1,1])for(let k of [-1,1]){
    box(x+j*1.04,y+k*.83,z,.13,.13,.36,wood);box(x+j*1.04,y+k*.83,z+.3,.16,.16,.11,white)
   }
   box(x,y-.83,z+.17,2.06,.08,.12,wood)
   for(let a=0;a<3;a++)box(x-.79+a*.36,y+.39,z,.29,.29,.28,clay)
  }
  // Unbuilt sites show a small architectural model on the surveyor's table.
  let k=factor*(lvl?1:.62),h=.88+(lvl>1?.42:0)
  const part=(a,b,t,w,d,l,col)=>box(x+a*k,y+b*k,z+t*k,w*k,d*k,l*k,col)
  const dome=(a,b,t,r,l,col,n=9,r2=0)=>cone(x+a*k,y+b*k,z+t*k,r*k,l*k,col,n,r2*k)
  if(i===0){
   part(-.42,0,0,1.14,1.45,.89,white);part(-.42,0,.89,1.28,1.57,.19,c)
   for(let j=0;j<4;j++)dome(.53,0,j*.39,.48-j*.04,.4,j%2?c:white,9,.44-j*.04)
   dome(.53,0,1.56,.45,.1,dark,9,.45);dome(.53,0,1.66,.29,.38,light,9,.29);dome(.53,0,2.04,.47,.4,c)
  }else if(i===5){
   for(let j=-1;j<=1;j++)for(let a=0;a<4;a++){
    part(j*.75,.6-a*.39,0,.12,.1,.32+.18*a,dark)
    part(j*.75,.6-a*.39,.32+.18*a,.72,.39,.08,'#beedf6')
    part(j*.75,.6-a*.39,.4+.18*a,.64,.32,.04,c)
   }
  }else{
   part(0,0,0,2,1.45,h,white);part(0,0,h,2.17,1.59,.17,c)
   part(0,.735,.11,1.84,.06,h-.24,dark)
   for(let a=-2;a<=2;a++)part(a*.35,.78,.25,.23,.04,h-.46,light)
   part(-1,0,.33,.05,1,.3,light)
   if(i===6){dome(0,0,h+.16,.73,.51,'#a7d9fb',12,.55);dome(0,0,h+.67,.55,.26,c,12,.22);part(-.5,0,h+.79,1,.32,.28,dark)}
   if(i===3||i===2){
    for(let a of [-.5,.5]){part(a,0,h,.14,.15,1.23,dark);part(a,0,h+1.16,.22,.22,.22,'#ffea78')}
    for(let j=0;j<3;j++)part(0,0,h+.41+j*.24,1.61-j*.19,.12,.1,c)
   }
   if(i===1||i===7||i===8){
    for(let a of [-.6,0,.6]){
     if(i===1){dome(a,0,h,.24,1,c,8,.18);dome(a,0,h+.77,.22,.14,white,8,.22)}
     else{part(a,0,h+.16,.44,.94,.72,c);for(let j=0;j<3;j++)part(a,.48,h+.27+j*.22,.35,.04,.1,light)}
    }
   }
   if(i===4)for(let a=-3;a<=3;a++)part(a*.299,.61,h+.04,.31,.96,.22,a%2?white:c)
   if(i===9){part(0,0,h+.22,1.35,.37,.81,dark);for(let a of [-.36,.36])part(a,.2,h+.53,.18,.1,.21,'#ffea78')}
  }
  if(s.solved[i]===3){
   part(-1,.88,0,.055,.055,2.18,wood);part(-.75,.88,1.82,.52,.08,.35,'#ffea78')
  }
  if(lvl>=3)for(let a of [-1,1])part(a,.82,0,.14,.15,1.51,'#ffea78')
  if(enabled(s,i))for(let a=0;a<Math.min(output(s,i),8);a++)part(-.95+a*.24,.94,.125,.2,.12,.18,'#26ffc4')
 }
 function scenery(){
  let seed=813
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let y=0;y<H;y++){let c=rgb(water,.74+.39*Math.floor(y*12/H)/12);pixels.fill(c,y*W,(y+1)*W)}
  zbuf.fill(-1e4)
  for(let j=0;j<480;j++)box(rand()*36-18,rand()*30-15,-.64,.12+rand()*.54,.043,0,rand()>.5?'#85ebed':'#32cada')
  for(let i=0;i<28;i++){
   let x=rand()*28-14,y=-8-rand()*4
   const h=1+rand()*3.6
   cone(x,y,-.79,h*.9,h,'#479696',6)
   if(h>3.2)cone(x,y,h*.65-.83,h*.33,h*.37,white,6)
  }
  for(let x=-9;x<=9;x++)for(let y=-7;y<=7;y++){
   let d=Math.hypot(x/9.8,y/7.9)
   if(d>1.13+rand()*.05)continue
   let edge=Math.abs(x)>8||Math.abs(y)>6
   let z=edge?-.54+rand()*.36:0
   box(x,y,-.75,1.01,1.01,.73+z,edge?'#e3a467':'#a76547')
   box(x,y,z-.19,1.011,1.011,.19,edge?'#ffdf96':y<-2?'#65bc7a':x>4?'#dac469':rand()>.5?grass:'#83c659')
   if(edge||Math.abs(y)===6||Math.abs(x)===8){
    if(y>5&&x<0)continue
    if(rand()>.37)tree(x,y,z,rand()*1.48+.94,y<-1?'#218664':x>4?'#ff9843':'#31934f')
    else cone(x,y,z,.58,.18+rand()*.57,'#85979a',6,.34)
   }
  }
  for(let y of [-2,2]){
   box(0,y,0,14.5,.72,.019,'#f6d99c')
   for(let j=-12;j<=12;j++)box(j*.56,y,.023,.28,.052,.01,white)
   for(let a of [-4.45,0,4.45]){
    for(let j=-1;j<=1;j++)box(a+.18*j,y,.028,.09,.6,.012,white)
    box(a-.58,y-.54,0,.08,.08,.71,dark)
    box(a-.58,y-.54,.71,.18,.18,.25,night?'#ffed88':white)
    box(a-.58,y-.54,.96,.23,.23,.06,dark)
   }
  }
  for(let x of [-4.45,0,4.45])box(x,0,.001,.72,9,.021,'#f6d99c')
  for(let j=0;j<13;j++)box(-6,5.27+j*.27,-.21,1.33,.25,.25,wood)
  for(let j=0;j<5;j++)for(let d of [-1,1])box(-6+d*.65,5.4+j*.75,-.81,.11,.11,1,white)
  for(let i=0;i<52;i++){
   let x=rand()*14-7,y=(rand()>.5?1:-1)*(rand()*.42+2.58)
   if(i%4===0)cone(x,y,.013,.16,.32,'#4caa55')
   else box(x,y,.02,.09,.09,.11,i%2?white:'#f77252')
  }
  for(let x of [-3,3]){
   for(let y of [-4.38,4.5]){
    if(x===-3&&y>0)continue
    tree(x-.57,y,0,1.91,'#267958');tree(x+.54,y-.23,0,1.32,'#43a756')
    tree(x+.37,y+.45,0,1.13,'#309552')
   }
  }
  cottage(0,0,.03,coats[s.roof])
  const lit=Math.min(10,save.voyage.rewards.collection.chapters.length)
  for(let i=0;i<lit;i++){
   const x=(i%5-2)*.39,y=i<5?-1.12:1.12
   box(x,y,0,.08,.08,.42,dark)
   box(x,y,.42,.22,.22,.2,i%2?"#ffdb55":"#4dffcc")
  }
  for(let [x,y,t] of s.plots){
   if(t===4){tree(x,y,.02,1.3,'#fb8676');continue}
   box(x,y,.023,.9,.88,.66,white);box(x,y,.68,1,.97,.21,colors[t])
   for(let j=0;j<t%3;j++)box(x+j*.28-.18,y,.9,.21,.3,.46,dark)
  }
  sites.forEach(({pos:[x,y]},i)=>{if(build!==i||age>=.85)site(x,y,i)})
  back.set(pixels);depth.set(zbuf);dirty=false
 }

 function person(x,y,c,h,step=0){
  cone(x,y,.024,h*.34,.008,'#5c8257',8,h*.34)
  for(let d of [-1,1])box(x+d*.13*h,y+step*d*h,.03,h*.18,h*.19,h*.31,dark)
  box(x,y,.25*h,.52*h,.31*h,.43*h,c)
  box(x,y,.67*h,.51*h,.46*h,.41*h,'#ffb57d')
  for(let d of [-1,1])box(x+d*.11*h,y+h*.24,.81*h,h*.062,h*.04,h*.091,dark)
  box(x,y,.98*h,.55*h,.51*h,.2*h,c);box(x,y+h*.18,.97*h,.55*h,.36*h,.07*h,c)
 }
 const modal=document.getElementById('modal')
 const locations=[...sites.map(site=>site.pos),[0,0]]
 let stopped=false,visible=false
 const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()})
 visibility.observe(canvas)
 function schedule(){
  if(visible&&!stopped&&frame==null&&!document.hidden&&!modal.open)frame=requestAnimationFrame(loop)
 }
 function invalidate(){dirty=true;schedule()}
 function wake(){
  if(!visible||document.hidden||modal.open){
   if(keys.size){keys.clear();changed()}
   drag=null
   cancelAnimationFrame(frame);frame=null
  }else schedule()
 }
 function loop(t){
  frame=null
  if(stopped||document.hidden||modal.open)return
  const reduced=save.reduce
  if(reduced&&!dirty&&!keys.size&&!target&&!walking&&(build<0||age>=.85))return
  schedule()
  if(t-last<32&&!dirty)return
  const dt=Math.min((t-last)/1000,.08);last=t
  if(!reduced)clock+=dt
  if(age<.85&&age+dt>=.85&&build>=0)dirty=true
  age+=dt
  co=Math.cos(cam.angle);si=Math.sin(cam.angle);tilt=cam.mode===2?.4:cam.mode===1?.75:.624;up=Math.sqrt(1-tilt*tilt);light=night?'#ffea78':'#47bcd7'
  let [x,y]=s.hero,dx=Number(keys.has('d'))-Number(keys.has('a')),dy=Number(keys.has('s'))-Number(keys.has('w')),mx=dx*co+dy*si,my=dy*co-dx*si
  if(target){mx=target[0]-x;my=target[1]-y}
  const length=Math.hypot(mx,my)
  walking=length>.09
  if(walking){
   let k=Math.min(1,dt*4/length)
   let nx=Math.min(8,Math.max(-8,x+mx*k)),ny=Math.min(5.8,Math.max(-5.8,y+my*k))
   const clear=(u,w)=>!sites.some(({pos:[a,b]})=>Math.abs(u-a)<1.22&&Math.abs(w-b)<1.03)&&!(Math.abs(u)<1&&Math.abs(w)<.9)&&!s.plots.some(([a,b])=>Math.abs(u-a)<.57&&Math.abs(w-b)<.57)
   if(!clear(nx,ny)){
    if(clear(nx,y)&&Math.abs(nx-x)>.001)ny=y
    else if(clear(x,ny)&&Math.abs(ny-y)>.001)nx=x
    else{nx=x;ny=y;if(target){target=null;changed()}}
   }
   s.hero=[nx,ny]
   if(cam.mode===2)dirty=true
   ;[x,y]=s.hero
  }else if(target){target=null;changed()}
  const rebuild=dirty
  if(rebuild){
   const ratio=Math.min(1.45,devicePixelRatio,1360/root.clientWidth)
   const width=Math.max(2,Math.floor(root.clientWidth*ratio)),height=Math.max(2,Math.floor(root.clientHeight*ratio))
   // Orbit, zoom and follow change projection, not buffer dimensions.
   if(width!==W||height!==H){
    W=canvas.width=width;H=canvas.height=height
    image=ctx.createImageData(W,H);pixels=new Uint32Array(image.data.buffer)
    zbuf=new Float32Array(W*H);depth=new Float32Array(W*H);back=new Uint32Array(W*H)
   }
   scale=Math.min(W/21.7,H/13.1)*cam.zoom*(cam.mode===2?2.55:1)
   cx=W*.5;cy=H*.54
   if(cam.mode===2){cx-=(x*co-y*si)*scale;cy+=H*.11-(x*si+y*co)*scale*tilt}
   scenery()
   pins.forEach((b,i)=>{
    const [x,y]=sites[i]?.pos||[0,0],p=at(x,y,i===10?1.82:s.levels[i]?2.15:1.68)
    b.style.left=p[0]*100/W+'%';b.style.top=p[1]*100/H+'%'
   })
  }
  if(!rebuild){pixels.set(back);zbuf.set(depth)}
  if(build>=0&&age<.85)site(...sites[build].pos,build,.08+age*1.1)
  if(target)cone(...target,.03,.29,.09,'#ffea78',9,.17)
  // The same two groups seen in the code lesson ride alongside the pier.
  const tide=-.55+Math.sin(clock*1.8)*.046
  const fx=-4.08,fy=7.82
  box(fx,fy,tide,2.96,.84,.28,dark)
  box(fx,fy,tide+.28,3.16,.92,.14,colors[0])
  box(fx,fy,tide+.42,.54,.76,.63,white)
  box(fx,fy+.39,tide+.67,.44,.05,.23,dark)
  box(fx,fy,tide+1.05,.7,.85,.12,colors[0])
  box(fx,fy,tide+1.17,.057,.057,.72,wood)
  box(fx+.19,fy,tide+1.62,.4,.07,.23,enabled(s,0)?'#65ffcf':white)
  samples[phase(s,0)].forEach((n,j)=>{
   for(let t=0;t<n;t++)box(fx+(j?1:-1)*(.49+t%4*.28),fy+.12,tide+.43+Math.floor(t/4)*.31,.25,.53,.28,j?'#65ffcf':'#ffce55')
  })
  person(x,y,coats[s.coat],1.03,walking?.13*Math.sin(t*.019):0)
  let h=.59+Math.sin(clock*3)*.1
  box(x+.53,y+.26,h,.33,.34,.26,['#ffc64b','#e671fe','#4afedc'][s.pet]);box(x+.53,y+.44,h+.07,.22,.04,.1,dark)
  for(let [a,b] of [[.28,-.12],[-.28,.12]])box(x+.53+a,y+.26+b,h+.21,.26,.17,.08,white)
  for(let i=0;i<10;i++){
   const [a,b]=sites[i].pos
   person(a+.91*Math.sin(clock*.53+i),b+(b===4?-1:1)*1.29,colors[i],.68,.08*Math.sin(clock*8))
  }
  for(let i of [-1,1]){
   let a=(clock*(.82+(output(s,2)>0?.72:0))%14-7)*i
   box(a,i*2,.073,.99,.48,.32,colors[i+1]);box(a+.18*i,i*2,.4,.53,.46,.24,white)
   for(let d of [-1,1])box(a+d*.28,i*2+.23,.045,.19,.1,.19,dark)
   a=Math.sin(clock*.19)*4*i+2
   box(a,i*8.57,-.59,1.68,.7,.32,wood);box(a,i*8.57,-.28,.07,.08,1.5,white)
   tri(at(a,i*8.57,1.17),at(a,i*8.57,-.09),at(a+.8,i*8.57,-.09),rgb(white,1))
  }
  // Flow indicators carry the current shift's output through each active workshop.
  for(let i=0;i<10;i++){
   if(!enabled(s,i))continue
   const [a,b]=sites[i].pos,t=(clock*.48+i*.137)%1
   for(let j=0;j<Math.min(output(s,i),4);j++){
    const u=(t+j*.25)%1
    box(a-.98+u*1.96,b+1.08,.18+.09*Math.sin(u*Math.PI),.18,.19,.18,'#ffea78')
   }
  }
  ctx.putImageData(image,0,0)
  if(weather(s)===1||weather(s)===3){
   ctx.fillStyle=weather(s)===3?'#daeafd40':'#42659831';ctx.fillRect(0,0,W,H)
   if(weather(s)===1){
    ctx.strokeStyle='#d1f5ff9c';ctx.beginPath()
    for(let j=0;j<150;j++){let u=(j*719-clock*79%W+W)%W,w=(j*221+clock*580)%H;ctx.moveTo(u,w);ctx.lineTo(u-3,w+14)}
    ctx.stroke()
   }
  }
  const [px,py]=at(x,y,1.56)
  ctx.fillStyle='#fff17d';ctx.beginPath();ctx.moveTo(px-8,py-10);ctx.lineTo(px+8,py-10);ctx.lineTo(px,py);ctx.fill()
  let best=1.94**2,id=-1
  for(let i=0;i<locations.length;i++){
   const [a,b]=locations[i],d=(a-x)**2+(b-y)**2
   if(d<best){best=d;id=i}
  }
  active(id)
 }
 const observer=new ResizeObserver(invalidate);observer.observe(root)
 const dialogObserver=new MutationObserver(wake)
 dialogObserver.observe(modal,{attributes:true,attributeFilter:['open']})
 on(document,'visibilitychange',wake)
 on(canvas,'pointerdown',e=>{drag=[e.clientX,e.clientY,cam.angle];canvas.setPointerCapture(e.pointerId)})
 on(canvas,'pointermove',e=>{if(drag&&Math.abs(e.clientX-drag[0])>5){cam.angle=drag[2]+(e.clientX-drag[0])*.009;invalidate()}})
 on(canvas,'pointercancel',()=>drag=null)
 on(canvas,'pointerup',e=>{
  if(!drag)return
  const moved=Math.hypot(e.clientX-drag[0],e.clientY-drag[1]);drag=null
  if(moved>6)return
  const r=canvas.getBoundingClientRect(),u=((e.clientX-r.left)*W/r.width-cx)/scale,w=((e.clientY-r.top)*H/r.height-cy)/scale/tilt
  let p=[u*co+w*si,w*co-u*si]
  if(onPlace(p))return
  target=[Math.max(-8,Math.min(8,p[0])),Math.max(-5.8,Math.min(5.8,p[1]))];schedule()
 })
 const code=e=>({ArrowLeft:'a',ArrowRight:'d',ArrowDown:'s',ArrowUp:'w'})[e.key]||e.key.toLowerCase()
 on(window,'keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||document.querySelector('dialog[open],input:focus,textarea:focus'))return
  const k=code(e)
  if(['a','d','w','s'].includes(k)){target=null;keys.add(k);schedule();e.preventDefault()}
  if(k==='e'&&!e.repeat)onSelect()
 })
 on(window,'keyup',e=>{if(keys.delete(code(e)))changed()})
 on(window,'blur',()=>keys.clear())
 schedule()
 return {update:invalidate,stop(){stopped=true;visibility.disconnect();cancelAnimationFrame(frame);observer.disconnect();dialogObserver.disconnect();events.forEach(f=>f())}}
}

