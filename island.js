import {visibleFrames} from './src/feedback/frames'
// Coordinates use X to the right, Y toward the harbor and Z above sea level.
// Both renderers consume the same list of solid blocks.
const plots=[[-315,112],[-105,133],[105,108],[315,126],[315,-115],[105,-132],[-105,-110],[-315,-130]]
export const palette=['#48ecc8','#ffac78','#a7a1ff','#ffdb75','#ff8dc2','#75d8ff','#d2a5ff','#91efa3']
const ink=0x21335a,cream=0xffe7b4,teal=0x5ffadd,red=0xfa6654,white=0xe4edff,gold=0xffbf56
export function blocks(levels,selected,night,gear,flags=false){
 const all=[]
 let x=0,y=0,seed=4279
 const rnd=()=>((seed=16807*seed%2147483647)/2147483647)
 function add(a,b,z,w,d,h,tint){all.push([x+a,y+b,z+h/2,w,d,h,tint])}
 for(let i=0;i<380;i++){
  const a=rnd()*1600-800,b=rnd()*1550-775
  add(a,b,-1.9,3+30*rnd(),1+3*rnd(),.55,[0x27789c,0x185989,0x368eae,0x145280][i%4])
 }
 for(const [i,[tx,ty]] of plots.entries()){
  x=tx;y=ty
  let on=levels[i]>0,accent=parseInt(palette[i].slice(1),16),lamp=on?0xffe781:0x47678b
  const foliage=i%2?0x45cd92:0x46bea1
  function tree(a,b,k=1){
   add(a,b,26,6,6,13*k,0x784657)
   for(let j=0;j<3;j++)add(a,b,26+(10+j*9)*k,(23-6*j)*k,(23-6*j)*k,12*k,[0x167566,foliage,0x90e88e][j])
  }
  function home(a,b,w,d,h,col,roof){
   add(a,b,26,w+5,d+5,6,ink);add(a,b,32,w,d,h,col)
   add(a,b,32+h,w+5,d+5,5,roof)
   for(let j=0;j<Math.floor(h/16);j++){
    add(a,b+d/2,38+j*16,w-8,2,7,ink)
    for(let k=0;k<Math.floor((w-7)/12);k++)add(a-w/2+10+12*k,b+d/2+1.4,39+j*16,6,1,5,lamp)
    add(a-w/2,b,38+j*16,2,d-7,6,lamp)
   }
   add(a,b+d/2+1,32,10,3,15,ink)
  }
  for(let j=0;j<4;j++)add(0,0,-1+7*j,181-j*4,169-j*4,7,[0x268da2,0x283f67,0x956570,foliage][j])
  add(0,0,26,152,14,1,0xf9c792);add(0,0,26,16,143,1,0xf9c792)
  if(i<3||i>=4&&i<7){
   const a=i<3?1:-1
   add(105*a,0,18,53,28,7,ink);add(105*a,0,25,52,23,3,0xeaac76)
   for(let j=0;j<5;j++)add(105*a-20+j*10,0,28,8,22,1,0xffce8b)
  }
  if(i<4){add(0,-ty,18,26,111,8,ink);add(0,-ty,26,22,111,2,0xc19075)}
  for(const [a,b] of [[65,-56],[-64,-49],[-70,44],[52,59]])tree(a,b,.66+rnd()*.45)
  if(i===0){
   if(levels[6]){add(0,101,65,76,49,4,0x37d7ba);for(let side of [-1,1])add(side*23,101,19,5,5,46,ink)}
   home(-21,-25,69,38,30,cream,red)
   for(let k=0;k<3;k++)add(42,-14,27+k*19,28-k*3,28-k*3,19,k===1?red:white)
   add(42,-14,84,29,29,6,ink);add(42,-14,90,20,20,15,lamp);add(42,-14,105,27,27,6,red)
   add(0,98,11,61,104,7,0xb97150)
   for(let j=0;j<10;j++)add(0,51+j*10,18,64,8,2,0xffbd7e)
   for(let a of [-27,27])for(let b of [62,137])add(a,b,0,7,7,29,ink)
  }else if(i===1){
   for(let j=-1;j<=1;j++){
    home(j*43,-19,37,42,30,cream,[0xff6081,teal,orange()][j+1])
    for(let k=0;k<5;k++)add(j*43-16+k*8,9,51,8,16,6,k%2?white:[red,0x32beb7,0xf19143][j+1])
   }
   for(let k=0;k<4;k++)add(-35+k*21,39,27,16,14,11,k%2?red:gold)
  }else if(i===2){
   for(let j=0;j<3;j++){
    const h=[56,94,70][j];home(j*43-43,-25,34,40,h,0x63739f,ink)
    add(j*43-43,-25,h+38,23,32,3,on?teal:accent)
   }
  }else if(i===3){
   for(let a of [-42,0,42])for(let b of [-34,15,53]){
    add(a,b,27,6,8,14,ink)
    for(let j=0;j<3;j++){
     add(a,b+j*8,42-3*j,36,8,3,0x98caf0)
     for(let k of [-8,8])add(a+k,b+j*8,45-3*j,14,7,1,on?0x5f91ff:0x334fa5)
    }
   }
  }else if(i===4){
   home(-10,4,87,61,34,white,ink)
   for(let j=0;j<5;j++)add(-10,4,66+j*9,68-j*10,56-j*8,9,j%2?0x7f92ca:0xa4cefc)
   add(-10,4,106,9,10,26,ink);add(-10,4,131,12,12,8,on?gold:red)
  }else if(i===5){
   home(-12,14,100,55,33,0xdb8261,ink)
   for(let a of [-37,2,36]){for(let j=0;j<5;j++)add(a,-26,26+16*j,20,19,16,j%2?cream:0xb45267);add(a,-26,106,23,22,5,ink)}
  }else if(i===6){
   home(3,-9,80,51,44,0x8d68cc,accent)
   for(let k=0;k<4;k++)add(3,-10,81+k*7,68-k*14,50-k*9,7,k%2?0xff86b9:0xec6194)
   add(3,-9,109,6,6,22,ink);add(15,-9,120,24,4,13,gold)
  }else{
   home(10,6,41,39,73,white,ink)
   add(10,6,105,64,61,14,on?teal:0x6eb4e0);add(10,6,119,68,65,5,ink)
   add(10,6,124,5,5,28,ink);add(10,6,152,8,8,7,red)
  }
  if(on){
   for(let j=0;j<Math.min(4,levels[i]);j++)add(-55+j*12,62,26,8,8,8+j*4,gold)
   for(const k of [-1,1]){add(k*75,13,27,4,4,30,ink);add(k*75,13,57,8,8,8,teal)}
  }
  if(flags){
   add(74,38,26,3,3,52,ink)
   add(74,38,78,5,5,5,gold)
   add(63,38,66,20,3,10,accent)
   add(63,38,62,20,3,4,white)
  }
  if(i===selected){
   for(let k of [-1,1])for(let v of [-1,1]){add(k*69,v*77,28,31,4,3,teal);add(k*82,v*63,28,4,31,3,teal)}
   add(-38,45,27,19,14,18,white);add(-38,45,44,28,17,19,gear===1?gold:gear===2?0xc3a5ff:white)
   add(-38,54,47,22,2,12,ink);for(let k of [-1,1])add(-38+5*k,56,50,4,2,6,teal)
   if(gear===3){add(-18,45,54,9,9,10,red);add(-18,45,63,20,5,2,white)}
  }
 }
 if(night)for(let b of all)if(![gold,teal,0xffe781,red].includes(b[6])){
  const col=b[6];b[6]=(Math.floor((col>>16)*.46)<<16)+(Math.floor((col>>8&255)*.54)<<8)+Math.floor((col&255)*.83)
 }
 return all
 function orange(){return 0xf39044}
}
export function mapView(host,settings,send,select,labels){
 const {save,levels,selected,night,gear}=settings,canvas=host.querySelector('canvas')
 const town=blocks(levels,selected,night,gear,settings.flags),native=!!window.QUEST_NATIVE&&!settings.flat
 const c=canvas.getContext('2d'),deg=Math.PI/180
 let baseKey,baseImage,baseDepth,boatImage,boatDepth
 let yaw=settings.angle||0,frames,drag,last=0,active=true,width=1000
 host.classList.toggle('nativeTown',native)
 const pins=plots.map((_,i)=>{
  const p=document.createElement('button');p.className='pin8'+(i===selected?' chosen':'')+(levels[i]?' restored':'');p.title=labels[i];p.setAttribute('aria-label',labels[i]);p.textContent=(i+1);p.onclick=()=>select(i);host.append(p);return p
 })
 function layout(){
  const rect=host.getBoundingClientRect(),ratio=rect.width/Math.max(rect.height,1)
  width=Math.max(980,ratio*580)+Math.abs(Math.sin(yaw*deg))*250
  if(native){send('cityangle',{angle:yaw,width});return}
  canvas.width=1160;canvas.height=Math.round(1160/ratio)
 }
 function panel(){
  const {x,y,width:w,height:h}=host.getBoundingClientRect()
  if(native)send('panel',{x:(x+w/2)/innerWidth,y:(y+h/2)/innerHeight,w:w/innerWidth,h:h/innerHeight})
 }
 const pitch=38*deg,sp=Math.sin(pitch),cp=Math.cos(pitch)
 function render(ms=0){
  const sa=Math.sin(yaw*deg),ca=Math.cos(yaw*deg),scale=host.clientWidth/width,H=host.clientHeight
  const px=(x,y)=>x*ca-y*sa,py=(x,y,z)=>(x*sa+y*ca)*sp-(z-30)*cp
  plots.forEach(([x,y],i)=>{pins[i].style.left=host.clientWidth/2+px(x,y+69)*scale+'px';pins[i].style.top=H/2+py(x,y+69,26)*scale+'px'})
  if(native)return
  const w=canvas.width,h=canvas.height
  c.setTransform(1,0,0,1,0,0);c.fillStyle=night?'#0b2449':'#12547c';c.fillRect(0,0,w,h)
  const u=w/width,cacheKey=yaw+':'+h+':'+w+':'+width
  let im,depth
  function face(points,hex,light){
   const pts=points.map(([x,y,z])=>[px(x,y)*u+w/2,py(x,y,z)*u+h/2,(x*sa+y*ca)*cp+z*sp])
   const [x0,y0,z0]=pts[0],[x1,y1,z1]=pts[1],[x2,y2,z2]=pts[3]
   const left=Math.max(0,Math.floor(Math.min(...pts.map(p=>p[0])))),right=Math.min(w-1,Math.ceil(Math.max(...pts.map(p=>p[0]))))
   const top=Math.max(0,Math.floor(Math.min(...pts.map(p=>p[1])))),bottom=Math.min(h-1,Math.ceil(Math.max(...pts.map(p=>p[1]))))
   const det=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
   if(Math.abs(det)<.001)return
   const rr=(hex>>16)*light,gg=((hex>>8)&255)*light,bb=(hex&255)*light
   for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
    const a=((x+.5-x0)*(y2-y0)-(y+.5-y0)*(x2-x0))/det
    const b=((y+.5-y0)*(x1-x0)-(x+.5-x0)*(y1-y0))/det
    if(a<0||b<0||a>1||b>1)continue
    const z=z0+(z1-z0)*a+(z2-z0)*b,i=y*w+x
    if(depth[i]>z)continue
    depth[i]=z;im.data[i*4]=rr;im.data[i*4+1]=gg;im.data[i*4+2]=bb
   }
  }
  function box([x,y,z,b,d,e,col]){
   const l=x-b/2,r=x+b/2,n=y-d/2,f=y+d/2,k=z-e/2,t=z+e/2,j=sa>=0?r:l,g=ca>=0?f:n
   face([[l,g,k],[r,g,k],[r,g,t],[l,g,t]],col,.86)
   face([[j,f,k],[j,n,k],[j,n,t],[j,f,t]],col,.64)
   face([[l,n,t],[r,n,t],[r,f,t],[l,f,t]],col,1.08)
  }
  if(baseKey!==cacheKey){
   im=c.getImageData(0,0,w,h);depth=new Float32Array(w*h).fill(-Infinity)
   town.forEach(box);baseImage=im;baseDepth=depth;baseKey=cacheKey
   if(!boatImage||boatImage.height!==h||boatImage.width!==w){boatImage=c.createImageData(w,h);boatDepth=new Float32Array(w*h)}
  }
  im=baseImage
  if(levels[0]){
   im=boatImage;im.data.set(baseImage.data);depth=boatDepth;depth.set(baseDepth)
   const p=300*Math.sin(ms*.00029)
   for(const [z,w1,d1,h1,col] of [[5,59,24,10,0xff6952],[11,48,21,5,0xffdbb0],[18,35,17,10,0x142b44],[24,39,21,3,0xe4f8ff]])box([p,282,z,w1,d1,h1,col])
   for(let j=-1;j<=1;j++)box([p+11*j,291,18,7,2,6,0x55ffcc])
  }
  c.putImageData(im,0,0)

 }
 function resize(){layout();render(last);panel()}
 layout()
 if(native)send('city',{boxes:town,width,angle:yaw,sail:+!!levels[0],quiet:+!!(save.reduce||settings.docked)})
 resize()
 function tick(ms){
  if(!active)return
  if(ms-last>85&&!document.hidden){render(ms);last=ms}
 }
 if(!native&&!save.reduce&&!settings.docked&&levels[0])frames=visibleFrames(canvas,tick)
 const obs=new ResizeObserver(resize);obs.observe(host)
 window.addEventListener('scroll',panel)
 window.addEventListener('resize',resize)
 canvas.onpointerdown=e=>{drag=[e.clientX,yaw];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){yaw=Math.max(-34,Math.min(34,drag[1]+(e.clientX-drag[0])*.19));settings.angle=yaw;resize()}}
 canvas.onlostpointercapture=()=>drag=null
 return ()=>{active=false;frames?.stop();obs.disconnect();window.removeEventListener('scroll',panel);window.removeEventListener('resize',resize)}
}

